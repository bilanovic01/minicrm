export const formatDate = (isoDate: string): string => {
  const date = new Date(isoDate);

  return date.toLocaleString("sk-SK", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
