export const formatDate = (iso: string): string => {
  const date = new Date(iso);
  return date.toLocaleDateString("he-IL");
};

export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 10);
};
