CREATE TABLE role (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(10) NOT NULL UNIQUE,
    name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE department (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(10) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE app_user (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(10) NOT NULL UNIQUE,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(30),
    role_id BIGINT REFERENCES role(id),
    department_id BIGINT REFERENCES department(id),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE room (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(10) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    room_type VARCHAR(30) NOT NULL,
    capacity INT NOT NULL,
    department_id BIGINT NOT NULL REFERENCES department(id),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE bed (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(10) NOT NULL UNIQUE,
    bed_type VARCHAR(30) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'AVAILABLE',
    physical_condition VARCHAR(20) NOT NULL DEFAULT 'GOOD',
    room_id BIGINT REFERENCES room(id),
    department_id BIGINT NOT NULL REFERENCES department(id),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE admission (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(10) NOT NULL UNIQUE,
    patient_name VARCHAR(100) NOT NULL,
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL,
    bed_id BIGINT NOT NULL UNIQUE REFERENCES bed(id),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE device_category (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(10) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE medical_device (
    id BIGSERIAL PRIMARY KEY,
    code VARCHAR(10) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    category_id BIGINT NOT NULL REFERENCES device_category(id),
    department_id BIGINT NOT NULL REFERENCES department(id),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
