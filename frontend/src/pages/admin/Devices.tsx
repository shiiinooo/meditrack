import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getDeviceCategories, createDeviceCategory, deleteDeviceCategory,
  getMedicalDevices, createMedicalDevice, deleteMedicalDevice,
} from "@/api/devices";
import { getDepartments } from "@/api/departments";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Pagination } from "@/components/ui/pagination";
import { Plus, Trash2 } from "lucide-react";

export default function Devices() {
  const qc = useQueryClient();

  const [catOpen, setCatOpen] = useState(false);
  const [catName, setCatName] = useState("");
  const [catError, setCatError] = useState("");

  const [devOpen, setDevOpen] = useState(false);
  const [devForm, setDevForm] = useState({ name: "", stock: "", categoryId: "", departmentId: "" });
  const [devError, setDevError] = useState("");

  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState<string>("all");
  const [catPage, setCatPage] = useState(0);
  const [devPage, setDevPage] = useState(0);

  const { data: catData } = useQuery({
    queryKey: ["device-categories", catPage],
    queryFn: () => getDeviceCategories(catPage, 10),
    placeholderData: (prev) => prev,
  });
  const categories = catData?.content ?? [];

  const { data: deptData } = useQuery({ queryKey: ["departments"], queryFn: () => getDepartments(0, 100) });
  const departments = deptData?.content ?? [];

  const { data: devData, isLoading, isError } = useQuery({
    queryKey: ["medical-devices", search, deptFilter, devPage],
    queryFn: () => getMedicalDevices({
      page: devPage,
      size: 10,
      ...(search ? { search } : {}),
      ...(deptFilter !== "all" ? { departmentId: Number(deptFilter) } : {}),
    }),
    placeholderData: (prev) => prev,
  });
  const devices = devData?.content ?? [];

  const createCatMutation = useMutation({
    mutationFn: () => createDeviceCategory(catName),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["device-categories"] }); setCatOpen(false); setCatName(""); },
  });

  const deleteCatMutation = useMutation({
    mutationFn: deleteDeviceCategory,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["device-categories"] }),
  });

  const createDevMutation = useMutation({
    mutationFn: () => createMedicalDevice({ name: devForm.name, stock: Number(devForm.stock), categoryId: Number(devForm.categoryId), departmentId: Number(devForm.departmentId) }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["medical-devices"] }); setDevOpen(false); setDevForm({ name: "", stock: "", categoryId: "", departmentId: "" }); },
  });

  const deleteDevMutation = useMutation({
    mutationFn: deleteMedicalDevice,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["medical-devices"] }),
  });

  const handleCreateCat = () => {
    if (!catName.trim()) { setCatError("Name is required."); return; }
    setCatError(""); createCatMutation.mutate();
  };

  const handleCreateDev = () => {
    if (!devForm.name || !devForm.stock || !devForm.categoryId || !devForm.departmentId) { setDevError("All fields are required."); return; }
    setDevError(""); createDevMutation.mutate();
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-800">Device Categories</h2>
          <Button size="sm" onClick={() => { setCatOpen(true); setCatError(""); setCatName(""); }} className="gap-1.5">
            <Plus className="w-3.5 h-3.5" /> Add Category
          </Button>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="w-20">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.length === 0 && (
                <TableRow><TableCell colSpan={3} className="text-center text-gray-400 py-6">No categories.</TableCell></TableRow>
              )}
              {categories.map((cat) => (
                <TableRow key={cat.id}>
                  <TableCell className="font-mono text-xs">{cat.code}</TableCell>
                  <TableCell className="font-medium">{cat.name}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" onClick={() => deleteCatMutation.mutate(cat.code)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Pagination page={catPage} totalPages={catData?.totalPages ?? 0} onPageChange={setCatPage} />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-gray-900">Medical Devices</h1>
          <Button onClick={() => { setDevOpen(true); setDevError(""); }} className="gap-1.5">
            <Plus className="w-4 h-4" /> Add Device
          </Button>
        </div>
        <div className="flex gap-3 mb-4">
          <Input placeholder="Search by name…" value={search} onChange={(e) => { setSearch(e.target.value); setDevPage(0); }} className="w-60" />
          <div className="w-56">
            <Select value={deptFilter} onValueChange={(v) => { setDeptFilter(v); setDevPage(0); }}>
              <SelectTrigger><SelectValue placeholder="Filter by department" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map((d) => <SelectItem key={d.id} value={String(d.id)}>{d.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading && <p className="text-sm text-gray-500">Loading…</p>}
        {isError && <p className="text-sm text-red-600">Failed to load devices.</p>}

        {!isLoading && !isError && (
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead className="w-20">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {devices.length === 0 && (
                  <TableRow><TableCell colSpan={6} className="text-center text-gray-400 py-8">No devices found.</TableCell></TableRow>
                )}
                {devices.map((dev) => (
                  <TableRow key={dev.id}>
                    <TableCell className="font-mono text-xs">{dev.code}</TableCell>
                    <TableCell className="font-medium">{dev.name}</TableCell>
                    <TableCell>{dev.stock}</TableCell>
                    <TableCell className="text-gray-600">{dev.categoryName}</TableCell>
                    <TableCell className="text-gray-600">{dev.departmentName}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => deleteDevMutation.mutate(dev.code)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Pagination page={devPage} totalPages={devData?.totalPages ?? 0} onPageChange={setDevPage} />
          </div>
        )}
      </div>

      <Dialog open={catOpen} onOpenChange={setCatOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle>Add Category</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1.5">
              <Label>Name</Label>
              <Input placeholder="e.g. Monitoring" value={catName} onChange={(e) => setCatName(e.target.value)} />
            </div>
            {catError && <p className="text-sm text-red-600">{catError}</p>}
            {createCatMutation.isError && <p className="text-sm text-red-600">Failed to create category.</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCatOpen(false)}>Cancel</Button>
            <Button onClick={handleCreateCat} disabled={createCatMutation.isPending}>
              {createCatMutation.isPending ? "Creating…" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={devOpen} onOpenChange={setDevOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Add Medical Device</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1.5"><Label>Name</Label><Input placeholder="Device name" value={devForm.name} onChange={(e) => setDevForm({ ...devForm, name: e.target.value })} /></div>
            <div className="space-y-1.5"><Label>Stock</Label><Input type="number" min="0" placeholder="Quantity" value={devForm.stock} onChange={(e) => setDevForm({ ...devForm, stock: e.target.value })} /></div>
            <div className="space-y-1.5">
              <Label>Category</Label>
              <Select value={devForm.categoryId} onValueChange={(v) => setDevForm({ ...devForm, categoryId: v })}>
                <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>{categories.map((c) => <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Department</Label>
              <Select value={devForm.departmentId} onValueChange={(v) => setDevForm({ ...devForm, departmentId: v })}>
                <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                <SelectContent>{departments.map((d) => <SelectItem key={d.id} value={String(d.id)}>{d.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            {devError && <p className="text-sm text-red-600">{devError}</p>}
            {createDevMutation.isError && <p className="text-sm text-red-600">Failed to create device.</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDevOpen(false)}>Cancel</Button>
            <Button onClick={handleCreateDev} disabled={createDevMutation.isPending}>
              {createDevMutation.isPending ? "Creating…" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
