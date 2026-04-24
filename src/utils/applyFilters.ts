import type { Launch, LaunchFilters } from "@/types";

export function applyFilters(launches: Launch[], filters: LaunchFilters): Launch[] {
  const { search, agency, sort, status } = filters;
  const q = search.trim().toLowerCase();

  let result = launches.filter((l) => {
    if (q) {
      const hay = [
        l.name,
        l.mission?.name,
        l.launch_service_provider?.name,
        l.rocket?.configuration?.name,
        l.pad?.name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (agency !== "all" && l.launch_service_provider?.name !== agency) return false;
    if (status !== "all" && l.status?.abbrev !== status) return false;
    return true;
  });

  result = [...result].sort((a, b) => {
    switch (sort) {
      case "date_desc":
        return new Date(b.net).getTime() - new Date(a.net).getTime();
      case "name_asc":
        return a.name.localeCompare(b.name);
      case "agency_asc":
        return (a.launch_service_provider?.name || "").localeCompare(
          b.launch_service_provider?.name || ""
        );
      case "date_asc":
      default:
        return new Date(a.net).getTime() - new Date(b.net).getTime();
    }
  });

  return result;
}