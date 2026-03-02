import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Artist {
    id: bigint;
    lat: number;
    lon: number;
    birthYear: bigint;
    name: string;
    genre: string;
    birthplace: string;
}
export interface backendInterface {
    getArtists(): Promise<Array<Artist>>;
    getArtistsByYearRange(startYear: bigint, endYear: bigint): Promise<Array<Artist>>;
}
