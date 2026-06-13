export interface Department {
  id: number;
  code: string;
  name: string;
}

export interface Room {
  id: number;
  code: string;
  name: string;
  roomType: string;
  capacity: number;
  departmentId: number;
  departmentName: string;
}

export interface Bed {
  id: number;
  code: string;
  bedType: string;
  status: "AVAILABLE" | "OCCUPIED";
  physicalCondition: "GOOD" | "DEFECTIVE";
  roomId: number | null;
  roomName: string | null;
  departmentId: number;
  departmentName: string;
}

export interface Admission {
  id: number;
  code: string;
  patientName: string;
  checkInDate: string;
  checkOutDate: string;
  bedId: number;
  bedCode: string;
  departmentName: string;
}

export interface DeviceCategory {
  id: number;
  code: string;
  name: string;
}

export interface MedicalDevice {
  id: number;
  code: string;
  name: string;
  stock: number;
  categoryId: number;
  categoryName: string;
  departmentId: number;
  departmentName: string;
}

export interface AppUser {
  id: number;
  code: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: string;
  departmentName?: string;
}

export interface LoginResponse {
  token: string;
  role: string;
  name: string;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
}

export interface DepartmentBedStats {
  departmentName: string;
  total: number;
  available: number;
  occupied: number;
}

export interface DashboardStats {
  totalBeds: number;
  availableBeds: number;
  occupiedBeds: number;
  occupancyRate: number;
  totalDevices: number;
  totalDepartments: number;
  totalAdmissions: number;
  bedsByDepartment: DepartmentBedStats[];
}

export interface SearchResponse {
  departments: Department[];
  beds: Bed[];
  rooms: Room[];
  devices: MedicalDevice[];
}
