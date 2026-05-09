import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Navbar from "./components/Navbar";
import { useContext } from "react";
import { theme } from "./utils/theme";
import { ThemeContext } from "./utils/Context";
import LandingPage from "./pages/LandingPage";

function App() {
	const { mode } = useContext(ThemeContext);

	return (
		<ThemeProvider theme={theme(mode)}>
			<CssBaseline />
			<Navbar />
			<LandingPage />
		</ThemeProvider>
	);
}

export default App;
