export const generateRowId = () => {
  return `row-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};
