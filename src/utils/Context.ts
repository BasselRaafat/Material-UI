import { createContext } from "react";

export const ThemeContext = createContext<{
	mode: "light" | "dark";
	toggleTheme: () => void;
}>({ mode: "light", toggleTheme: () => {} });
