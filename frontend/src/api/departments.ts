import client from "./client";
import type { Department, PageResponse } from "@/types";

export const getDepartments = async (page = 0, size = 10): Promise<PageResponse<Department>> => {
  const { data } = await client.get<PageResponse<Department>>("/departments", { params: { page, size } });
  return data;
};

export const createDepartment = async (name: string): Promise<Department> => {
  const { data } = await client.post<Department>("/departments", { name });
  return data;
};

export const deleteDepartment = async (code: string): Promise<void> => {
  await client.delete(`/departments/${code}`);
};
