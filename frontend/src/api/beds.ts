import client from "./client";
import type { Bed, PageResponse } from "@/types";

export const getBeds = async (params?: { departmentId?: number; roomId?: number; page?: number; size?: number }): Promise<PageResponse<Bed>> => {
  const { data } = await client.get<PageResponse<Bed>>("/beds", {
    params: {
      page: params?.page ?? 0,
      size: params?.size ?? 100,
      ...(params?.departmentId ? { departmentId: params.departmentId } : {}),
      ...(params?.roomId ? { roomId: params.roomId } : {}),
    },
  });
  return data;
};

export interface CreateBedPayload {
  bedType: string;
  departmentId: number;
  roomId?: number;
}

export const createBed = async (payload: CreateBedPayload): Promise<Bed> => {
  const { data } = await client.post<Bed>("/beds", payload);
  return data;
};

export const updateBedStatus = async (code: string, status: string): Promise<Bed> => {
  const { data } = await client.patch<Bed>(`/beds/${code}/status`, { status });
  return data;
};

export const deleteBed = async (code: string): Promise<void> => {
  await client.delete(`/beds/${code}`);
};
