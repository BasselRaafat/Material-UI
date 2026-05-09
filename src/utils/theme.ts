import { createTheme } from "@mui/material";

export const theme = (mode: "light" | "dark") =>
	createTheme({
		palette: {
			mode,
			primary: {
				main: mode === "light" ? "#2e5c3e" : "#90c4a0",
			},
		},
		components: {
			MuiAppBar: {
				styleOverrides: {
					root: { boxShadow: "none" },
				},
			},
			MuiButton: {
				styleOverrides: {
					root: { borderRadius: 0, textTransform: "uppercase" },
				},
			},
			MuiCard: {
				styleOverrides: {
					root: { borderRadius: 0, boxShadow: "none" },
				},
			},
		},
	});
