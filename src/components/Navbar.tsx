import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import { useContext } from "react";
import { ThemeContext } from "../utils/Context";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

const NAV_LINKS = ["Hikes", "About", "Contact"];

export default function Navbar() {
	const { mode, toggleTheme } = useContext(ThemeContext);

	return (
		<AppBar
			position="fixed"
			sx={{
				bgcolor:
					mode === "light"
						? "rgba(247,249,251,0.95)"
						: "rgba(29,31,33,0.95)",
				color: "text.primary",
			}}
		>
			<Toolbar
				sx={{
					height: 80,
					maxWidth: "1280px",
					width: "100%",
					mx: "auto",
					px: { xs: "20px", md: "64px" },
					justifyContent: "space-between",
				}}
			>
				{/* Brand */}
				<Typography
					variant="h6"
					component="div"
					sx={{
						fontFamily: "'Montserrat', sans-serif",
						fontWeight: 800,
						fontSize: "1.2rem",
						letterSpacing: "-0.02em",
						color: "primary.main",
					}}
				>
					SUMMIT PEAKS
				</Typography>

				{/* Nav Links – hidden on mobile */}
				<Box
					sx={{
						display: { xs: "none", md: "flex" },
						alignItems: "center",
						gap: 4,
					}}
				>
					{NAV_LINKS.map((link, i) => (
						<Typography
							key={link}
							component="a"
							href="#"
							variant="body2"
							sx={{
								fontFamily: "'Source Sans 3', sans-serif",
								fontWeight: 700,
								fontSize: "0.75rem",
								textTransform: "uppercase",
								letterSpacing: "0.1em",
								textDecoration: "none",
								color: i === 0 ? "primary.main" : "text.secondary",
								borderBottom: i === 0 ? "2px solid" : "none",
								borderColor: "primary.main",
								pb: i === 0 ? 0.3 : 0,
								transition: "color 0.2s",
								"&:hover": { color: "primary.main" },
							}}
						>
							{link}
						</Typography>
					))}
				</Box>

				{/* Right side: toggle + CTA */}
				<Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
					<Tooltip title={`Switch to ${mode === "light" ? "dark" : "light"} mode`}>
						<IconButton
							onClick={toggleTheme}
							size="small"
							sx={{ color: "primary.main" }}
						>
							{mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
						</IconButton>
					</Tooltip>

					<Button
						variant="contained"
						color="primary"
						disableElevation
						sx={{
							px: 3,
							py: 1.2,
							borderRadius: 0,
							fontFamily: "'Source Sans 3', sans-serif",
							fontWeight: 700,
							fontSize: "0.7rem",
							letterSpacing: "0.1em",
							textTransform: "uppercase",
						}}
					>
						Book Now
					</Button>
				</Box>
			</Toolbar>
		</AppBar>
	);
}
