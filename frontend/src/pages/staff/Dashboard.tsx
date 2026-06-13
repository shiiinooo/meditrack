import { useQuery } from "@tanstack/react-query";
import { getDashboardStats } from "@/api/dashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BedDouble, CheckCircle, XCircle, Stethoscope, Building2, Users } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function StaffDashboard() {
  const { data: stats, isLoading, isError } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: getDashboardStats,
  });

  if (isLoading) return <div className="text-sm text-gray-500">Loading…</div>;
  if (isError || !stats) return <div className="text-sm text-red-600">Failed to load dashboard.</div>;

  const chartData = stats.bedsByDepartment.map((d) => ({
    name: d.departmentName,
    Available: d.available,
    Occupied: d.occupied,
  }));

  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        <StatCard icon={<BedDouble className="w-5 h-5 text-blue-600" />} label="Total Beds" value={stats.totalBeds} bg="bg-blue-50" />
        <StatCard icon={<CheckCircle className="w-5 h-5 text-green-600" />} label="Available" value={stats.availableBeds} bg="bg-green-50" />
        <StatCard icon={<XCircle className="w-5 h-5 text-red-500" />} label="Occupied" value={stats.occupiedBeds} bg="bg-red-50" />
        <StatCard icon={<Stethoscope className="w-5 h-5 text-purple-600" />} label="Devices" value={stats.totalDevices} bg="bg-purple-50" />
        <StatCard icon={<Building2 className="w-5 h-5 text-orange-500" />} label="Departments" value={stats.totalDepartments} bg="bg-orange-50" />
        <StatCard icon={<Users className="w-5 h-5 text-teal-600" />} label="Admissions" value={stats.totalAdmissions} bg="bg-teal-50" />
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="bg-blue-50 px-4 py-2 rounded-lg text-center">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Occupancy Rate</p>
          <p className="text-2xl font-bold text-blue-700">{stats.occupancyRate}%</p>
        </div>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-gray-700">Bed Occupancy by Department</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Available" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Occupied" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-base font-semibold text-gray-700 mb-3">Beds by Department</h2>
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-2.5 font-medium text-gray-600">Department</th>
                <th className="text-right px-4 py-2.5 font-medium text-gray-600">Total</th>
                <th className="text-right px-4 py-2.5 font-medium text-gray-600">Available</th>
                <th className="text-right px-4 py-2.5 font-medium text-gray-600">Occupied</th>
              </tr>
            </thead>
            <tbody>
              {stats.bedsByDepartment.map((dept) => (
                <tr key={dept.departmentName} className="border-b border-gray-100 last:border-0">
                  <td className="px-4 py-2.5 font-medium text-gray-800">{dept.departmentName}</td>
                  <td className="px-4 py-2.5 text-right text-gray-600">{dept.total}</td>
                  <td className="px-4 py-2.5 text-right text-green-600 font-medium">{dept.available}</td>
                  <td className="px-4 py-2.5 text-right text-red-500 font-medium">{dept.occupied}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, bg }: { icon: React.ReactNode; label: string; value: number; bg: string }) {
  return (
    <Card>
      <CardContent className="p-5 flex items-center gap-4">
        <div className={`p-2.5 rounded-lg ${bg}`}>{icon}</div>
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
