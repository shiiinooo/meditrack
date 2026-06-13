import client from "./client";
import type { DashboardStats } from "@/types";

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const { data } = await client.get<DashboardStats>("/dashboard/stats");
  return data;
};
