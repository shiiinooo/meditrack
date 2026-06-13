import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAdmissions, createAdmission, dischargeAdmission } from "@/api/admissions";
import { getBeds } from "@/api/beds";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Pagination } from "@/components/ui/pagination";
import { Plus, LogOut } from "lucide-react";

export default function Admissions() {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ patientName: "", bedCode: "", checkInDate: "", checkOutDate: "" });
  const [formError, setFormError] = useState("");
  const [page, setPage] = useState(0);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["admissions", page],
    queryFn: () => getAdmissions(page, 10),
    placeholderData: (prev) => prev,
  });
  const admissions = data?.content ?? [];

  const { data: bedData } = useQuery({ queryKey: ["beds", "all", 0], queryFn: () => getBeds({ size: 200 }) });
  const availableBeds = (bedData?.content ?? []).filter((b) => b.status === "AVAILABLE");

  const createMutation = useMutation({
    mutationFn: () => createAdmission(form),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admissions"] });
      qc.invalidateQueries({ queryKey: ["beds"] });
      setOpen(false);
      setForm({ patientName: "", bedCode: "", checkInDate: "", checkOutDate: "" });
    },
  });

  const dischargeMutation = useMutation({
    mutationFn: dischargeAdmission,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admissions"] });
      qc.invalidateQueries({ queryKey: ["beds"] });
    },
  });

  const handleCreate = () => {
    if (!form.patientName || !form.bedCode || !form.checkInDate || !form.checkOutDate) {
      setFormError("All fields are required.");
      return;
    }
    setFormError("");
    createMutation.mutate();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Admissions</h1>
        <Button onClick={() => { setOpen(true); setFormError(""); }} className="gap-1.5">
          <Plus className="w-4 h-4" /> Admit Patient
        </Button>
      </div>

      {isLoading && <p className="text-sm text-gray-500">Loading…</p>}
      {isError && <p className="text-sm text-red-600">Failed to load admissions.</p>}

      {!isLoading && !isError && (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Bed</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Check-in</TableHead>
                <TableHead>Check-out</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {admissions.length === 0 && (
                <TableRow><TableCell colSpan={7} className="text-center text-gray-400 py-8">No admissions found.</TableCell></TableRow>
              )}
              {admissions.map((adm) => (
                <TableRow key={adm.id}>
                  <TableCell className="font-mono text-xs">{adm.code}</TableCell>
                  <TableCell className="font-medium">{adm.patientName}</TableCell>
                  <TableCell className="font-mono text-xs">{adm.bedCode}</TableCell>
                  <TableCell className="text-gray-600">{adm.departmentName}</TableCell>
                  <TableCell className="text-gray-600 text-xs">{adm.checkInDate}</TableCell>
                  <TableCell className="text-gray-600 text-xs">{adm.checkOutDate}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm" onClick={() => dischargeMutation.mutate(adm.code)}
                      disabled={dischargeMutation.isPending} className="gap-1 text-xs">
                      <LogOut className="w-3 h-3" /> Discharge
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
          <DialogHeader><DialogTitle>Admit Patient</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1.5">
              <Label>Patient Name</Label>
              <Input placeholder="Full name" value={form.patientName} onChange={(e) => setForm({ ...form, patientName: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Bed</Label>
              <Select value={form.bedCode} onValueChange={(v) => setForm({ ...form, bedCode: v })}>
                <SelectTrigger><SelectValue placeholder="Select available bed" /></SelectTrigger>
                <SelectContent>
                  {availableBeds.map((b) => (
                    <SelectItem key={b.id} value={b.code}>{b.code} — {b.departmentName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Check-in Date</Label>
              <Input type="date" value={form.checkInDate} onChange={(e) => setForm({ ...form, checkInDate: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Check-out Date</Label>
              <Input type="date" value={form.checkOutDate} onChange={(e) => setForm({ ...form, checkOutDate: e.target.value })} />
            </div>
            {formError && <p className="text-sm text-red-600">{formError}</p>}
            {createMutation.isError && <p className="text-sm text-red-600">Failed to create admission.</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleCreate} disabled={createMutation.isPending}>
              {createMutation.isPending ? "Admitting…" : "Admit"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
