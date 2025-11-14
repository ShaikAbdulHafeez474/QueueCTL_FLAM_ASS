export const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

export const getBackoffDelay = (base, attempt) => {
  
  const d = Math.pow(base, attempt) * 1000;
  return Math.max(1000, d);
};
