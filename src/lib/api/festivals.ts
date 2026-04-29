import type { Festival } from "@/types";
import { ANDONG_FESTIVALS } from "@/lib/mock/festivals";

export const fetchFestivals = async (): Promise<Festival[]> => {
  // TODO: integrate with Tour API when key is available
  return ANDONG_FESTIVALS;
};
