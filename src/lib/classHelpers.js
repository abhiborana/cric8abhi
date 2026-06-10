export const getStatusClassName = (status) => {
  const value = String(status || "").toLowerCase();

  if (value.includes("won")) return "text-green-500";
  if (value.includes("need") || value.includes("opt")) return "text-yellow-500";
  if (value.includes("abandon") || value.includes("cancel")) {
    return "text-red-500";
  }
  return "text-muted-foreground";
};
