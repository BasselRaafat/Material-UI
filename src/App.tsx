import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Navbar from "./components/Navbar";
import { useContext } from "react";
import { ThemeContextProvider } from "./utils/contextProvider";
import { theme } from "./utils/theme";
import { ThemeContext } from "./utils/Context";
import LandingPage from "./pages/LandingPage";


// Inner component: consumes the context AFTER the provider has mounted
function AppContent() {
	const { mode } = useContext(ThemeContext);

	return (
		<ThemeProvider theme={theme(mode)}>
			<CssBaseline />
			<Navbar />
			<LandingPage />
		</ThemeProvider>
	);
}

// Outer component: provides the context
function App() {
	return (
		<ThemeContextProvider>
			<AppContent />
		</ThemeContextProvider>
	);
}

export default App;
