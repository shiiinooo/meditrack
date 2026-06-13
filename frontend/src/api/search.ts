import client from "./client";
import type { SearchResponse } from "@/types";

export const globalSearch = async (q: string): Promise<SearchResponse> => {
  const { data } = await client.get<SearchResponse>("/search", { params: { q } });
  return data;
};
