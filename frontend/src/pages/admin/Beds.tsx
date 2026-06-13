import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getBeds, createBed, updateBedStatus, deleteBed } from "@/api/beds";
import { getDepartments } from "@/api/departments";
import { getRooms } from "@/api/rooms";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Pagination } from "@/components/ui/pagination";
import { Plus, Trash2 } from "lucide-react";

const BED_TYPES = ["HOSPITALIZATION", "MECHANICAL", "ELECTRIC", "CARE"];
const BED_STATUSES = ["AVAILABLE", "OCCUPIED"];

function StatusBadge({ status }: { status: string }) {
  if (status === "AVAILABLE") return <Badge variant="success">Available</Badge>;
  if (status === "OCCUPIED") return <Badge variant="destructive">Occupied</Badge>;
  return <Badge variant="secondary">{status}</Badge>;
}

function ConditionBadge({ condition }: { condition: string }) {
  if (condition === "GOOD") return <Badge variant="success">Good</Badge>;
  if (condition === "DEFECTIVE") return <Badge variant="warning">Defective</Badge>;
  return <Badge variant="secondary">{condition}</Badge>;
}

export default function Beds() {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [deptFilter, setDeptFilter] = useState<string>("all");
  const [form, setForm] = useState({ bedType: "", departmentId: "", roomId: "" });
  const [formError, setFormError] = useState("");
  const [page, setPage] = useState(0);

  const { data: deptData } = useQuery({ queryKey: ["departments"], queryFn: () => getDepartments(0, 100) });
  const departments = deptData?.content ?? [];

  const { data: roomData } = useQuery({
    queryKey: ["rooms", form.departmentId],
    queryFn: () => getRooms({ departmentId: form.departmentId ? Number(form.departmentId) : undefined, size: 100 }),
  });
  const rooms = roomData?.content ?? [];

  const { data, isLoading, isError } = useQuery({
    queryKey: ["beds", deptFilter, page],
    queryFn: () => getBeds({ page, size: 10, ...(deptFilter !== "all" ? { departmentId: Number(deptFilter) } : {}) }),
    placeholderData: (prev) => prev,
  });
  const beds = data?.content ?? [];

  const createMutation = useMutation({
    mutationFn: () => createBed({ bedType: form.bedType, departmentId: Number(form.departmentId), ...(form.roomId ? { roomId: Number(form.roomId) } : {}) }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["beds"] }); setOpen(false); setForm({ bedType: "", departmentId: "", roomId: "" }); },
  });

  const statusMutation = useMutation({
    mutationFn: ({ code, status }: { code: string; status: string }) => updateBedStatus(code, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["beds"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteBed,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["beds"] }),
  });

  const handleCreate = () => {
    if (!form.bedType || !form.departmentId) { setFormError("Bed type and department are required."); return; }
    setFormError(""); createMutation.mutate();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Beds</h1>
        <Button onClick={() => { setOpen(true); setFormError(""); }} className="gap-1.5">
          <Plus className="w-4 h-4" /> Add Bed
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
      {isError && <p className="text-sm text-red-600">Failed to load beds.</p>}

      {!isLoading && !isError && (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Condition</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {beds.length === 0 && (
                <TableRow><TableCell colSpan={7} className="text-center text-gray-400 py-8">No beds found.</TableCell></TableRow>
              )}
              {beds.map((bed) => (
                <TableRow key={bed.id}>
                  <TableCell className="font-mono text-xs">{bed.code}</TableCell>
                  <TableCell className="text-gray-600">{bed.bedType}</TableCell>
                  <TableCell><StatusBadge status={bed.status} /></TableCell>
                  <TableCell><ConditionBadge condition={bed.physicalCondition} /></TableCell>
                  <TableCell className="text-gray-600">{bed.roomName ?? "—"}</TableCell>
                  <TableCell className="text-gray-600">{bed.departmentName}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Select value={bed.status} onValueChange={(v) => statusMutation.mutate({ code: bed.code, status: v })}>
                        <SelectTrigger className="h-7 w-28 text-xs"><SelectValue /></SelectTrigger>
                        <SelectContent>{BED_STATUSES.map((s) => <SelectItem key={s} value={s} className="text-xs">{s}</SelectItem>)}</SelectContent>
                      </Select>
                      <Button variant="ghost" size="icon" onClick={() => deleteMutation.mutate(bed.code)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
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
          <DialogHeader><DialogTitle>Add Bed</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1.5">
              <Label>Bed Type</Label>
              <Select value={form.bedType} onValueChange={(v) => setForm({ ...form, bedType: v })}>
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>{BED_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Department</Label>
              <Select value={form.departmentId} onValueChange={(v) => setForm({ ...form, departmentId: v, roomId: "" })}>
                <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                <SelectContent>{departments.map((d) => <SelectItem key={d.id} value={String(d.id)}>{d.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Room (optional)</Label>
              <Select value={form.roomId} onValueChange={(v) => setForm({ ...form, roomId: v })}>
                <SelectTrigger><SelectValue placeholder="Select room" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="">No room</SelectItem>
                  {rooms.map((r) => <SelectItem key={r.id} value={String(r.id)}>{r.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            {formError && <p className="text-sm text-red-600">{formError}</p>}
            {createMutation.isError && <p className="text-sm text-red-600">Failed to create bed.</p>}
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
