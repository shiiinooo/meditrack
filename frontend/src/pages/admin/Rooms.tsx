import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getRooms, createRoom, deleteRoom } from "@/api/rooms";
import { getDepartments } from "@/api/departments";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Pagination } from "@/components/ui/pagination";
import { Plus, Trash2 } from "lucide-react";

const ROOM_TYPES = ["SINGLE", "DOUBLE", "TRIPLE", "PEDIATRICS", "MATERNITY", "OPERATING", "CONSULTATION"];

export default function Rooms() {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [deptFilter, setDeptFilter] = useState<string>("all");
  const [form, setForm] = useState({ name: "", roomType: "", capacity: "", departmentId: "" });
  const [formError, setFormError] = useState("");
  const [page, setPage] = useState(0);

  const { data: deptData } = useQuery({ queryKey: ["departments"], queryFn: () => getDepartments(0, 100) });
  const departments = deptData?.content ?? [];

  const { data, isLoading, isError } = useQuery({
    queryKey: ["rooms", deptFilter, page],
    queryFn: () => getRooms({
      page,
      size: 10,
      ...(deptFilter !== "all" ? { departmentId: Number(deptFilter) } : {}),
    }),
    placeholderData: (prev) => prev,
  });
  const rooms = data?.content ?? [];

  const createMutation = useMutation({
    mutationFn: () => createRoom({ name: form.name, roomType: form.roomType, capacity: Number(form.capacity), departmentId: Number(form.departmentId) }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["rooms"] }); setOpen(false); setForm({ name: "", roomType: "", capacity: "", departmentId: "" }); },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteRoom,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["rooms"] }),
  });

  const handleCreate = () => {
    if (!form.name || !form.roomType || !form.capacity || !form.departmentId) { setFormError("All fields are required."); return; }
    setFormError(""); createMutation.mutate();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Rooms</h1>
        <Button onClick={() => { setOpen(true); setFormError(""); }} className="gap-1.5">
          <Plus className="w-4 h-4" /> Add Room
        </Button>
      </div>

      <div className="mb-4 w-56">
        <Select value={deptFilter} onValueChange={(v) => { setDeptFilter(v); setPage(0); }}>
          <SelectTrigger><SelectValue placeholder="Filter by department" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            {departments.map((d) => <SelectItem key={d.id} value={String(d.id)}>{d.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {isLoading && <p className="text-sm text-gray-500">Loading…</p>}
      {isError && <p className="text-sm text-red-600">Failed to load rooms.</p>}

      {!isLoading && !isError && (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Department</TableHead>
                <TableHead className="w-20">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rooms.length === 0 && (
                <TableRow><TableCell colSpan={6} className="text-center text-gray-400 py-8">No rooms found.</TableCell></TableRow>
              )}
              {rooms.map((room) => (
                <TableRow key={room.id}>
                  <TableCell className="font-mono text-xs">{room.code}</TableCell>
                  <TableCell className="font-medium">{room.name}</TableCell>
                  <TableCell className="text-gray-600">{room.roomType}</TableCell>
                  <TableCell>{room.capacity}</TableCell>
                  <TableCell className="text-gray-600">{room.departmentName}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(room.code)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50" disabled={deleteMutation.isPending}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination page={page} totalPages={data?.totalPages ?? 0} onPageChange={setPage} />
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Add Room</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1.5">
              <Label>Name</Label>
              <Input placeholder="Room name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Select value={form.roomType} onValueChange={(v) => setForm({ ...form, roomType: v })}>
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>{ROOM_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Capacity</Label>
              <Input type="number" min="1" placeholder="e.g. 4" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Department</Label>
              <Select value={form.departmentId} onValueChange={(v) => setForm({ ...form, departmentId: v })}>
                <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                <SelectContent>{departments.map((d) => <SelectItem key={d.id} value={String(d.id)}>{d.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            {formError && <p className="text-sm text-red-600">{formError}</p>}
            {createMutation.isError && <p className="text-sm text-red-600">Failed to create room.</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleCreate} disabled={createMutation.isPending}>
              {createMutation.isPending ? "Creating…" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
