export function formatDateTime(iso?: string | null): string {
  if (!iso) return "TBD";
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return "TBD";
  }
}

export function pad2(n: number): string {
  return n.toString().padStart(2, "0");
}

export function statusToTone(abbrev?: string): "success" | "destructive" | "warning" | "tbd" | "primary" {
  switch (abbrev) {
    case "Success":
      return "success";
    case "Failure":
    case "Partial Failure":
      return "destructive";
    case "Go":
    case "In Flight":
      return "primary";
    case "TBC":
      return "warning";
    case "TBD":
    default:
      return "tbd";
  }
}