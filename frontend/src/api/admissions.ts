import client from "./client";
import type { Admission, PageResponse } from "@/types";

export const getAdmissions = async (page = 0, size = 10): Promise<PageResponse<Admission>> => {
  const { data } = await client.get<PageResponse<Admission>>("/admissions", { params: { page, size } });
  return data;
};

export interface CreateAdmissionPayload {
  patientName: string;
  bedCode: string;
  checkInDate: string;
  checkOutDate: string;
}

export const createAdmission = async (payload: CreateAdmissionPayload): Promise<Admission> => {
  const { data } = await client.post<Admission>("/admissions", payload);
  return data;
};

export const dischargeAdmission = async (code: string): Promise<void> => {
  await client.delete(`/admissions/${code}/discharge`);
};
