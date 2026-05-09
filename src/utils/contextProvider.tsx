import { useState, type ReactNode } from "react";
import { ThemeContext } from "./Context";

// ThemeContext.Provider({})
export const ThemeContextProvider = ({ children }: { children: ReactNode }) => {
	const [theme, setTheme] = useState<"light" | "dark">("light");
	const toggleTheme = () => {
		setTheme((prev: "light" | "dark") => (prev === "light" ? "dark" : "light"));
	};

	return (
		<ThemeContext.Provider value={{ mode: theme, toggleTheme }}>
			{children}
		</ThemeContext.Provider>
	);
};
