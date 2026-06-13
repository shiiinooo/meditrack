import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { globalSearch } from "@/api/search";
import type { SearchResponse } from "@/types";

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

export const Topbar = () => {
  const { name, role, logout } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResponse | null>(null);
  const [open, setOpen] = useState(false);
  const debouncedQuery = useDebounce(query, 300);
  const containerRef = useRef<HTMLDivElement>(null);

  const fetchResults = useCallback(async (q: string) => {
    if (!q.trim()) { setResults(null); setOpen(false); return; }
    try {
      const data = await globalSearch(q);
      setResults(data);
      setOpen(true);
    } catch {
      setResults(null);
    }
  }, []);

  useEffect(() => { fetchResults(debouncedQuery); }, [debouncedQuery, fetchResults]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const prefix = role === "ADMIN" ? "/admin" : "/staff";

  const handleNavigate = (path: string) => {
    navigate(path);
    setQuery("");
    setOpen(false);
  };

  const totalResults = results
    ? results.departments.length + results.beds.length + results.rooms.length + results.devices.length
    : 0;

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="relative w-72" ref={containerRef}>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search departments, rooms, beds…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => { if (results && totalResults > 0) setOpen(true); }}
            className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 bg-gray-50"
          />
        </div>

        {open && results && (
          <div className="absolute top-full mt-1 w-96 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden max-h-80 overflow-y-auto">
            {totalResults === 0 ? (
              <p className="px-4 py-3 text-sm text-gray-400">No results found.</p>
            ) : (
              <>
                {results.departments.length > 0 && (
                  <section>
                    <p className="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wide bg-gray-50">Departments</p>
                    {results.departments.map((d) => (
                      <button key={d.id} onClick={() => handleNavigate(`${prefix}/departments`)}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-blue-50 flex items-center gap-2">
                        <span className="font-mono text-xs text-gray-400">{d.code}</span>
                        <span>{d.name}</span>
                      </button>
                    ))}
                  </section>
                )}
                {results.rooms.length > 0 && (
                  <section>
                    <p className="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wide bg-gray-50">Rooms</p>
                    {results.rooms.map((r) => (
                      <button key={r.id} onClick={() => handleNavigate(`${prefix}/rooms`)}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-blue-50 flex items-center gap-2">
                        <span className="font-mono text-xs text-gray-400">{r.code}</span>
                        <span>{r.name}</span>
                        <span className="text-gray-400 text-xs ml-auto">{r.departmentName}</span>
                      </button>
                    ))}
                  </section>
                )}
                {results.beds.length > 0 && (
                  <section>
                    <p className="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wide bg-gray-50">Beds</p>
                    {results.beds.map((b) => (
                      <button key={b.id} onClick={() => handleNavigate(`${prefix}/beds`)}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-blue-50 flex items-center gap-2">
                        <span className="font-mono text-xs text-gray-400">{b.code}</span>
                        <span>{b.bedType}</span>
                        <span className="text-gray-400 text-xs ml-auto">{b.departmentName}</span>
                      </button>
                    ))}
                  </section>
                )}
                {results.devices.length > 0 && (
                  <section>
                    <p className="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wide bg-gray-50">Devices</p>
                    {results.devices.map((d) => (
                      <button key={d.id} onClick={() => handleNavigate(`${prefix}/devices`)}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-blue-50 flex items-center gap-2">
                        <span className="font-mono text-xs text-gray-400">{d.code}</span>
                        <span>{d.name}</span>
                        <span className="text-gray-400 text-xs ml-auto">{d.departmentName}</span>
                      </button>
                    ))}
                  </section>
                )}
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-gray-700">{name}</span>
        <Button variant="ghost" size="sm" onClick={logout} className="gap-1.5 text-gray-500">
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>
    </header>
  );
};
