import client from "./client";
import type { AppUser, PageResponse } from "@/types";

export const getUsers = async (page = 0, size = 10): Promise<PageResponse<AppUser>> => {
  const { data } = await client.get<PageResponse<AppUser>>("/users", { params: { page, size } });
  return data;
};

export const getUserByCode = async (code: string): Promise<AppUser> => {
  const { data } = await client.get<AppUser>(`/users/${code}`);
  return data;
};

export interface CreateUserPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  roleCode: string;
  departmentId?: number;
}

export const createUser = async (payload: CreateUserPayload): Promise<AppUser> => {
  const { data } = await client.post<AppUser>("/users", payload);
  return data;
};

export interface UpdateUserPayload {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  departmentId?: number;
}

export const updateUser = async (code: string, payload: UpdateUserPayload): Promise<AppUser> => {
  const { data } = await client.put<AppUser>(`/users/${code}`, payload);
  return data;
};

export const deleteUser = async (code: string): Promise<void> => {
  await client.delete(`/users/${code}`);
};

export const changePassword = async (code: string, currentPassword: string, newPassword: string): Promise<void> => {
  await client.patch(`/users/${code}/password`, { currentPassword, newPassword });
};
