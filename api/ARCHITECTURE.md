# MediTrack — Architecture & Code Explained

> This document explains how the backend works, written simply.
> Read this before touching any code.

---

## Table of Contents

1. [The Big Picture](#1-the-big-picture)
2. [The Layered Architecture](#2-the-layered-architecture)
3. [Database — Flyway Migrations](#3-database--flyway-migrations)
4. [The Entity](#4-the-entity)
5. [The Repository](#5-the-repository)
6. [Spring Security & UserDetailsService](#6-spring-security--userdetailsservice)
7. [JWT — What Is It?](#7-jwt--what-is-it)
8. [JwtUtil](#8-jwtutil)
9. [JwtFilter](#9-jwtfilter)
10. [SecurityConfig](#10-securityconfig)
11. [The Auth Controller](#11-the-auth-controller)
12. [The Full Request Flow](#12-the-full-request-flow)
13. [Interview Cheat Sheet](#13-interview-cheat-sheet)

---

## 1. The Big Picture

The backend is a **REST API**. It receives HTTP requests, does some work, and returns JSON.
It never returns HTML. The React frontend is a completely separate app that talks to this API.

```
React App (port 5173)
        │
        │  HTTP + JSON
        ▼
Spring Boot API (port 8080)
        │
        │  SQL
        ▼
PostgreSQL Database
```

Think of the API as a waiter at a restaurant.
React is the customer. PostgreSQL is the kitchen.
The waiter never cooks — it just takes orders and brings food back.

---

## 2. The Layered Architecture

Every feature in this project follows the same 4-layer structure.
**This is the most important thing to understand.**

```
HTTP Request
     │
     ▼
┌─────────────┐
│ Controller  │  ← Takes the HTTP request. Calls the service. Returns the response.
└──────┬──────┘    Never contains business logic.
       │
       ▼
┌─────────────┐
│   Service   │  ← Does the actual work. Validates things. Throws errors.
└──────┬──────┘    The "brain" of each feature.
       │
       ▼
┌─────────────┐
│ Repository  │  ← Talks to the database. Nothing else.
└──────┬──────┘    No logic here.
       │
       ▼
┌─────────────┐
│   Entity    │  ← Represents a table in the database.
└─────────────┘    Just data, no logic.
```

**Real world analogy:**

| Layer | Restaurant analogy |
|-------|--------------------|
| Controller | Waiter — takes your order |
| Service | Chef — prepares the food |
| Repository | Fridge — stores and retrieves ingredients |
| Entity | The ingredient itself |

**Golden rule:** a layer only talks to the layer directly below it.
The Controller never calls the Repository directly. Ever.

### Folder structure per feature

```
bed/
├── Bed.java                  ← Entity
├── BedRepository.java        ← Repository
├── BedService.java           ← Service
├── BedController.java        ← Controller
└── dto/
    ├── BedResponse.java      ← What we send OUT to the client
    └── CreateBedRequest.java ← What we receive FROM the client
```

> **Why DTOs?** Never expose your Entity directly from a Controller.
> Entities have database internals (lazy-loaded relations, Hibernate metadata) that cause
> bugs and security leaks. DTOs are plain, clean objects made just for the API.

---

## 3. Database — Flyway Migrations

Flyway runs SQL files automatically when the app starts.
Think of it like **Git for your database** — it tracks which scripts have already run and never runs the same one twice.

```
src/main/resources/db/migration/
├── V1__init_schema.sql   ← runs first, creates tables
├── V2__seed_data.sql     ← runs second, inserts test data
└── V3__add_beds.sql      ← runs third (when you create it)
```

**Naming rules — critical:**
- Must start with `V` followed by a number
- Two underscores before the description
- Never rename or edit a file after it has run

```sql
-- V1__init_schema.sql
CREATE TABLE app_user (
    id BIGSERIAL PRIMARY KEY,   -- auto-increment ID, PostgreSQL syntax
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);
```

`BIGSERIAL` = PostgreSQL's way of saying "give this column an auto-incrementing number."
`NOT NULL` = this column must always have a value.
`UNIQUE` = no two rows can have the same value in this column.

This replaces `ddl-auto: create` which destroys your data every restart.
In production you **never** use `ddl-auto: create` or `update`.

---

## 4. The Entity

An Entity is a Java class that maps directly to a database table.
Each field = one column. Each instance = one row.

```java
@Entity                        // "Hey Hibernate, this class is a table"
@Table(name = "app_user")     // "The table is called app_user"
public class AppUser {

    @Id                                                    // This is the primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY)    // DB generates the ID
    private Long id;

    private String email;      // Maps to a column called "email"

    @ManyToOne(fetch = FetchType.LAZY)  // Many users → one role
    @JoinColumn(name = "role_id")       // Foreign key column name in the DB
    private Role role;
}
```

### Relationship annotations explained

| Annotation | Meaning | Example |
|------------|---------|---------|
| `@ManyToOne` | Many of this → one of that | Many users share one role |
| `@OneToMany` | One of this → many of that | One department has many beds |
| `@OneToOne` | One of this → one of that | One bed has one admission |
| `@ManyToMany` | Many of this ↔ many of that | (not used in this project) |

### FetchType.LAZY vs EAGER

- `LAZY` — "Don't load this relation from DB until I ask for it." **Always use this.** Better performance.
- `EAGER` — "Load this relation immediately every time." Can cause massive accidental queries.

---

## 5. The Repository

The Repository is your database access layer.
You declare an interface — Spring generates all the SQL for you.

```java
public interface AppUserRepository extends JpaRepository<AppUser, Long> {
    // JpaRepository<EntityType, IdType>
    // You get these for FREE without writing anything:
    // findAll(), findById(), save(), deleteById(), count(), existsById()

    // Spring reads this method name and generates:
    // SELECT * FROM app_user WHERE email = ?
    Optional<AppUser> findByEmail(String email);
}
```

### Method naming magic

Spring Data JPA generates SQL from method names automatically:

| Method name | Generated SQL |
|-------------|---------------|
| `findByEmail(String email)` | `WHERE email = ?` |
| `findByDepartmentName(String name)` | `WHERE department.name = ?` |
| `findByStatusAndDepartmentId(...)` | `WHERE status = ? AND department_id = ?` |
| `existsByEmail(String email)` | `SELECT COUNT(*) > 0 WHERE email = ?` |

### What is Optional?

`Optional<AppUser>` means "this might return a user, or might return nothing."

```java
// Without Optional — dangerous, can cause NullPointerException
AppUser user = repo.findByEmail(email); // could be null!
user.getEmail(); // NullPointerException if not found

// With Optional — safe
Optional<AppUser> result = repo.findByEmail(email);
AppUser user = result.orElseThrow(() -> new RuntimeException("Not found"));
```

---

## 6. Spring Security & UserDetailsService

Spring Security is a framework that protects your API endpoints.
Before a request reaches your Controller, Spring Security checks: "is this person allowed?"

`UserDetailsService` is an interface Spring calls when it needs to verify a user.
You implement it to tell Spring "here's how to load a user from our database."

```java
@Service
public class AppUserDetailsService implements UserDetailsService {

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        // 1. Find user in DB
        AppUser user = userRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException("Not found: " + email));

        // 2. Return a Spring Security User object
        return new org.springframework.security.core.userdetails.User(
            user.getEmail(),
            user.getPassword(),                                        // BCrypt hash
            List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole().getName()))
            //                                  ↑ e.g. "ROLE_ADMIN"
        );
    }
}
```

`SimpleGrantedAuthority` is just a label Spring uses internally to check permissions.
The `ROLE_` prefix is a Spring convention — `hasRole("ADMIN")` checks for `ROLE_ADMIN`.

---

## 7. JWT — What Is It?

JWT stands for **JSON Web Token**. It is the "login ticket" your API gives out.

**Think of it like a concert wristband:**

```
1. You show your ID at the door        → POST /auth/login { email, password }
2. Security gives you a wristband      → Server returns a JWT token
3. You show the wristband everywhere   → Client sends "Authorization: Bearer <token>"
4. Staff verify it's real              → JwtFilter validates the token
5. Wristband expires at midnight       → Token expires after 24 hours
```

A JWT looks like this:
```
eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbkBtZWRpdHJhY2suY29tIn0.SflKxwRJSMeKKF2QT4fwpMeJf36P
└─────── header ──────┘└──────────── payload ────────────────────┘└──── signature ────────────┘
```

Three parts, separated by dots:
- **Header** — algorithm used to sign it
- **Payload** — the data inside (email, role, expiry) — **not encrypted, just encoded**
- **Signature** — proves nobody tampered with it

> ⚠️ The payload is only Base64 encoded, not encrypted.
> Never put passwords or sensitive data inside a JWT.

---

## 8. JwtUtil

This class has two responsibilities: **create** tokens and **read** tokens.

```java
@Component
public class JwtUtil {

    // Secret key — used to sign tokens. Change this in production.
    // Anyone with this key can create valid tokens — keep it secret.
    private static final String SECRET = "meditrack-super-secret-key-...";

    public String generateToken(String email, String role) {
        return Jwts.builder()
            .subject(email)               // who this token belongs to
            .claim("role", role)          // extra data we put inside
            .issuedAt(new Date())         // when it was created
            .expiration(new Date(...))    // when it expires
            .signWith(key)                // sign with our secret key
            .compact();                   // build the final string
    }

    public String extractEmail(String token) {
        return getClaims(token).getSubject();   // reads the "subject" field
    }

    public boolean isValid(String token) {
        try {
            getClaims(token);   // throws exception if expired or tampered
            return true;
        } catch (JwtException e) {
            return false;
        }
    }
}
```

---

## 9. JwtFilter

This runs on **every single HTTP request** before it reaches any Controller.
It is the bouncer at every door.

```java
@Component
public class JwtFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {

        // 1. Look for the Authorization header
        String header = request.getHeader("Authorization");
        // header looks like: "Bearer eyJhbGciOiJIUzI1NiJ9..."

        if (header != null && header.startsWith("Bearer ")) {
            String token = header.substring(7); // remove "Bearer " prefix

            if (jwtUtil.isValid(token)) {
                // 2. Extract the email from the token
                String email = jwtUtil.extractEmail(token);

                // 3. Load the full user from DB
                UserDetails userDetails = userDetailsService.loadUserByUsername(email);

                // 4. Tell Spring Security "this person is authenticated"
                var auth = new UsernamePasswordAuthenticationToken(
                    userDetails, null, userDetails.getAuthorities()
                );
                SecurityContextHolder.getContext().setAuthentication(auth);
            }
        }

        // 5. Always continue to the next step regardless
        chain.doFilter(request, response);
    }
}
```

`OncePerRequestFilter` guarantees this runs exactly once per request (not multiple times due to redirects).

`SecurityContextHolder` is Spring's way of storing "who is currently logged in" for the duration of this request. Think of it as a small notepad Spring carries around.

---

## 10. SecurityConfig

This is the **rulebook** for the entire API. It decides what is public and what is protected.

```java
@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        return http
            // Disable CSRF — not needed for stateless JWT APIs
            .csrf(csrf -> csrf.disable())

            // Don't use sessions — every request is independent
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

            // Define access rules
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/v1/auth/**").permitAll()      // login is public
                .requestMatchers("/swagger-ui/**").permitAll()        // docs are public
                .requestMatchers("/v3/api-docs/**").permitAll()       // docs are public
                .anyRequest().authenticated()                         // everything else needs a token
            )

            // Register our JWT filter — runs BEFORE Spring's default auth filter
            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)

            .build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
        // BCrypt hashes passwords with a random salt
        // "admin123" → "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC..."
        // The same password produces a different hash every time — that is intentional
    }
}
```

### Why disable CSRF?

CSRF attacks work by tricking a browser into making requests using stored cookies.
JWTs are stored in `localStorage` and sent manually in headers — browsers don't send them automatically, so CSRF is not a threat here.

### Why STATELESS?

Traditional apps store sessions on the server — the server "remembers" who you are.
JWT apps are stateless — every request carries its own proof of identity in the token.
No memory needed on the server. This scales perfectly to multiple servers.

---

## 11. The Auth Controller

This is the login endpoint. The only public endpoint in the whole API (besides Swagger).

```java
@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        // 1. authManager calls UserDetailsService, loads user, checks BCrypt password
        //    throws BadCredentialsException if wrong → automatically returns 401
        Authentication auth = authManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );

        // 2. Load user to get role and name
        AppUser user = userRepository.findByEmail(request.email()).orElseThrow();

        // 3. Generate the JWT
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().getName());

        // 4. Return token + user info to the frontend
        return ResponseEntity.ok(Map.of(
            "token", token,
            "role", user.getRole().getName(),
            "name", user.getFirstName() + " " + user.getLastName()
        ));
    }
}

// A Java record — a clean, immutable class with two fields
// No getters/setters/constructors needed — Java generates them
record LoginRequest(String email, String password) {}
```

`ResponseEntity<?>` lets you control the HTTP status code and response body together.
`ResponseEntity.ok(...)` returns HTTP 200 with the body.
`ResponseEntity.status(401).build()` would return HTTP 401 with no body.

---

## 12. The Full Request Flow

Here is what happens from the moment you click "Login" in React to getting data back.

### Login

```
React sends:
POST /api/v1/auth/login
Body: { "email": "admin@meditrack.com", "password": "admin123" }

1. JwtFilter runs → no Authorization header → skips
2. SecurityConfig → /auth/** is permitAll → passes through
3. AuthController.login() runs
4. authManager.authenticate() calls AppUserDetailsService.loadUserByUsername()
5. Loads user from DB, BCrypt checks the password
6. Password matches → JwtUtil.generateToken() creates the JWT
7. Returns HTTP 200:
   {
     "token": "eyJhbGciOiJIUzI1NiJ9...",
     "role": "ADMIN",
     "name": "Admin User"
   }

React stores the token in localStorage.
```

### Authenticated request

```
React sends:
GET /api/v1/beds
Headers: { Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9..." }

1. JwtFilter runs → finds the token → validates it → extracts email
2. Loads user from DB → sets authentication in SecurityContextHolder
3. SecurityConfig → anyRequest().authenticated() → user IS authenticated → passes
4. BedController.getAll() runs
5. Calls BedService.findAll()
6. Calls BedRepository.findAll()
7. Returns list of beds as JSON → HTTP 200

React receives the data and renders it.
```

### Wrong password

```
React sends:
POST /api/v1/auth/login
Body: { "email": "admin@meditrack.com", "password": "wrongpassword" }

1-3. Same as login above
4. authManager.authenticate() → BCrypt check fails
5. Throws BadCredentialsException
6. Spring Security catches it → returns HTTP 401 automatically

React shows "Invalid credentials" message.
```

---

## 13. Interview Cheat Sheet

Common questions and how to answer them using this project.

**"What is Spring Boot?"**
> A framework that auto-configures a production-ready Java application. Instead of writing hundreds of lines of XML config, annotations like `@SpringBootApplication` set up the whole app automatically.

**"What is JPA / Hibernate?"**
> JPA is a specification for mapping Java objects to database tables. Hibernate is the implementation. Instead of writing SQL manually, you annotate a class with `@Entity` and Hibernate handles the queries.

**"What is a DTO and why use it?"**
> Data Transfer Object. A plain class used to define exactly what the API sends and receives. Never expose entities directly — DTOs decouple your database schema from your API contract.

**"How does JWT authentication work?"**
> User logs in with email and password. Server validates credentials and returns a signed JWT token. Client stores the token and sends it in the `Authorization` header with every subsequent request. The server validates the signature on each request — no session or database lookup needed.

**"What is BCrypt?"**
> A password hashing algorithm. It is slow by design (to resist brute force), uses a random salt (so the same password produces different hashes), and is one-way (you can never reverse a hash back to the original password).

**"What is the difference between `@Component`, `@Service`, `@Repository`, `@Controller`?"**
> All four are Spring-managed beans (Spring creates and manages the instances). The difference is semantic — `@Service` signals business logic, `@Repository` signals data access and adds DB exception translation, `@Controller` signals HTTP handling. They are all `@Component` under the hood.

**"What is `@Transactional`?"**
> It wraps a method in a database transaction. If anything throws an exception, all DB changes in that method are rolled back. Prevents partial writes — either everything succeeds or nothing does.

**"What is Flyway?"**
> A database migration tool. It runs versioned SQL scripts in order when the app starts, tracks which scripts have already run, and never runs the same script twice. This keeps your database schema in version control alongside your code.

---

*MediTrack — built to learn, designed to impress.*