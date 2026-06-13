import client from "./client";
import type { Room, PageResponse } from "@/types";

export const getRooms = async (params?: { departmentId?: number; page?: number; size?: number }): Promise<PageResponse<Room>> => {
  const { data } = await client.get<PageResponse<Room>>("/rooms", {
    params: { page: params?.page ?? 0, size: params?.size ?? 100, ...(params?.departmentId ? { departmentId: params.departmentId } : {}) },
  });
  return data;
};

export interface CreateRoomPayload {
  name: string;
  roomType: string;
  capacity: number;
  departmentId: number;
}

export const createRoom = async (payload: CreateRoomPayload): Promise<Room> => {
  const { data } = await client.post<Room>("/rooms", payload);
  return data;
};

export const deleteRoom = async (code: string): Promise<void> => {
  await client.delete(`/rooms/${code}`);
};
