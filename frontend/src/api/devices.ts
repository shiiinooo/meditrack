import client from "./client";
import type { DeviceCategory, MedicalDevice, PageResponse } from "@/types";

export const getDeviceCategories = async (page = 0, size = 10): Promise<PageResponse<DeviceCategory>> => {
  const { data } = await client.get<PageResponse<DeviceCategory>>("/device-categories", { params: { page, size } });
  return data;
};

export const createDeviceCategory = async (name: string): Promise<DeviceCategory> => {
  const { data } = await client.post<DeviceCategory>("/device-categories", { name });
  return data;
};

export const deleteDeviceCategory = async (code: string): Promise<void> => {
  await client.delete(`/device-categories/${code}`);
};

export const getMedicalDevices = async (params?: { search?: string; departmentId?: number; page?: number; size?: number }): Promise<PageResponse<MedicalDevice>> => {
  const query: Record<string, string | number> = {
    page: params?.page ?? 0,
    size: params?.size ?? 10,
  };
  if (params?.search) query.search = params.search;
  if (params?.departmentId) query.departmentId = params.departmentId;
  const { data } = await client.get<PageResponse<MedicalDevice>>("/medical-devices", { params: query });
  return data;
};

export interface CreateDevicePayload {
  name: string;
  stock: number;
  categoryId: number;
  departmentId: number;
}

export const createMedicalDevice = async (payload: CreateDevicePayload): Promise<MedicalDevice> => {
  const { data } = await client.post<MedicalDevice>("/medical-devices", payload);
  return data;
};

export const deleteMedicalDevice = async (code: string): Promise<void> => {
  await client.delete(`/medical-devices/${code}`);
};
