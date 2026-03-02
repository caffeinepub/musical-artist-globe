import { useQuery } from "@tanstack/react-query";
import type { Artist } from "../backend.d";
import { useActor } from "./useActor";

export function useGetArtists() {
  const { actor, isFetching } = useActor();
  return useQuery<Artist[]>({
    queryKey: ["artists"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getArtists();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export function useGetArtistsByYearRange(startYear: number, endYear: number) {
  const { actor, isFetching } = useActor();
  return useQuery<Artist[]>({
    queryKey: ["artists", "range", startYear, endYear],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getArtistsByYearRange(BigInt(startYear), BigInt(endYear));
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5,
  });
}

export type { Artist };
