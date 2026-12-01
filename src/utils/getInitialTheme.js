export const getInitialTheme = () => {
  if (typeof window === "undefined") return "light";

  try {
    const saved = localStorage.getItem("theme-storage");
    if (saved) {
      const parsed = JSON.parse(saved);
      const storedTheme = parsed?.state?.theme;
      if (storedTheme === "light" || storedTheme === "dark") {
        return storedTheme;
      }
    }
  } catch {
   
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};