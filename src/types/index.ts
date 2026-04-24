export type LaunchStatusName =
  | "Go for Launch"
  | "Launch Successful"
  | "Launch Failure"
  | "To Be Determined"
  | "To Be Confirmed"
  | "Launch in Flight"
  | "Partial Failure"
  | string;

export interface LaunchStatus {
  id: number;
  name: LaunchStatusName;
  abbrev: string;
  description?: string;
}

export interface Agency {
  id: number;
  name: string;
  abbrev?: string;
  type?: string;
  country_code?: string;
  logo_url?: string | null;
  image_url?: string | null;
  description?: string;
  administrator?: string;
  founding_year?: string;
  total_launch_count?: number;
  successful_launches?: number;
  failed_launches?: number;
}

export interface Rocket {
  id: number;
  configuration?: {
    id: number;
    name: string;
    family?: string;
    full_name?: string;
    variant?: string;
  };
}

export interface Pad {
  id: number;
  name: string;
  location?: { name: string; country_code?: string };
  latitude?: string;
  longitude?: string;
  total_launch_count?: number;
}

export interface Mission {
  id: number;
  name: string;
  description?: string;
  type?: string;
  orbit?: { name: string; abbrev: string };
}

export interface Launch {
  id: string;
  name: string;
  status: LaunchStatus;
  net: string; // ISO datetime
  window_start?: string;
  window_end?: string;
  image?: string | null;
  webcast_live?: boolean;
  launch_service_provider?: Agency;
  rocket?: Rocket;
  mission?: Mission | null;
  pad?: Pad;
}

export interface Astronaut {
  id: number;
  name: string;
  status?: { name: string };
  agency?: Agency;
  nationality?: string;
  bio?: string;
  date_of_birth?: string;
  profile_image?: string | null;
  flights_count?: number;
  spacewalks_count?: number;
}

export interface WatchlistItem {
  id: string;
  name: string;
  net: string;
  image?: string | null;
  agency?: string;
  notes: string;
  addedAt: string;
}

export type SortKey = "date_asc" | "date_desc" | "name_asc" | "agency_asc";

export interface LaunchFilters {
  search: string;
  agency: string; // "all" or agency name
  sort: SortKey;
  status: string; // "all" or status abbrev
}