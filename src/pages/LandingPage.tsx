import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import ScheduleIcon from "@mui/icons-material/Schedule";
import heroImg from "../assets/hero.png";

export default function LandingPage() {
	return (
		<Box>
			<Box
				component="header"
				sx={{
					position: "relative",
					minHeight: "100vh",
					display: "flex",
					alignItems: "center",
					pt: "80px",
					overflow: "hidden",
				}}
			>
				<Box sx={{ position: "absolute", inset: 0, zIndex: 0 }}>
					<Box
						component="img"
						src={heroImg}
						alt="Mountain panoramic at dawn"
						sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
					/>
					<Box sx={{ position: "absolute", inset: 0, bgcolor: "rgba(0,0,0,0.4)" }} />
				</Box>

				<Container maxWidth="xl" sx={{ position: "relative", zIndex: 1, px: { xs: 3, md: 8 } }}>
					<Box sx={{ maxWidth: 650 }}>
						<Typography
							variant="h1"
							sx={{ fontSize: { xs: "2.5rem", md: "4rem" }, fontWeight: 800, color: "#fff", mb: 2 }}
						>
							Reach Your Peak.
						</Typography>
						<Typography variant="body1" sx={{ color: "rgba(255,255,255,0.85)", mb: 4, maxWidth: 500 }}>
							Curated mountain hiking expeditions for every level of adventurer.
							Professional guidance through the world's most breathtaking terrain.
						</Typography>
						<Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
							<Button variant="contained" color="primary" disableElevation size="large">
								Explore Hikes
							</Button>
							<Button
								variant="outlined"
								size="large"
								sx={{ borderColor: "#fff", color: "#fff", "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,0.1)" } }}
							>
								View Routes
							</Button>
						</Box>
					</Box>
				</Container>
			</Box>

			{/* ── FEATURED HIKES ── */}
			<Box component="section" sx={{ py: 10, bgcolor: "background.default" }}>
				<Container maxWidth="xl" sx={{ px: { xs: 3, md: 8 } }}>
					<Typography variant="overline" color="text.secondary" sx={{ display: "block", mb: 0.5 }}>
						Seasonal Expeditions
					</Typography>
					<Typography variant="h2" color="primary" sx={{ fontSize: { xs: "2rem", md: "2.5rem" }, fontWeight: 700, mb: 6 }}>
						Featured Hikes
					</Typography>

					<Grid container spacing={3}>
						{/* Card 1 */}
						<Grid size={{ xs: 12, md: 4 }}>
							<Card variant="outlined">
								<Box sx={{ position: "relative", paddingTop: "125%", overflow: "hidden" }}>
									<CardMedia
										component="img"
										image="https://lh3.googleusercontent.com/aida-public/AB6AXuDXZPafBqSxfrlnarX4vJkDxXs9STnsJEg6WHWOzTE47WEXLJR-jeWZ3qSJec8pxej6ZrM34LWqnUtHfnnxzWAOL-JPCwxFNoedP8ZsB5sx_7_waAIyQTSOrIG6Md3rSZMGymIk5_F82PxCc52IQIR0kIrQlfq6OboomPESqkarBs0bbh6ibZlBSG5WnRHnqgzkASVVoohi05rBP9CiuAjzfWhpzWCS6fbbzEQw1D9riPKFD-BPO_ertjay7ZzX4MI8tV_Ea493"
										alt="The Granite Ridge"
										sx={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
									/>
	
								</Box>
								<CardContent>
									<Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
										<Typography variant="h6" color="primary">The Granite Ridge</Typography>
										<Typography variant="body2" color="text.secondary">12km</Typography>
									</Box>
									<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
										A challenging ascent across tectonic plates with panoramic vistas of the northern peaks.
									</Typography>
									<Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "primary.main" }}>
										<ScheduleIcon fontSize="small" />
										<Typography variant="caption" sx={{ fontWeight: 700 }}>8 HOURS</Typography>
									</Box>
								</CardContent>
							</Card>
						</Grid>

						{/* Card 2 */}
						<Grid size={{ xs: 12, md: 4 }}>
							<Card variant="outlined">
								<Box sx={{ position: "relative", paddingTop: "125%", overflow: "hidden" }}>
									<CardMedia
										component="img"
										image="https://lh3.googleusercontent.com/aida-public/AB6AXuBQH15s1-IW3meHaggTnBFiIMte2PVFLPbXJkOy2N8fsZvLCRTOGvsDi1H8vLDcnD9XJR7CcXTnD6_N5pVyj4IZlUtpfFJKmfEC7dM5iGx5R_6fJZm8yRb4dyMPHrju29MO294RarOpmEqsM0NIpjk7dq8rDP4jn5myAxxySIzQ9lLvTlvRcyyp215dhQFdx3HmttIDTel5VOZE9r3xQOokghZZBJ27ilPwotkgz_m9HVFz0Ysj2lM03LRgb7Aji-vTFA6j36Ij"
										alt="Alpine Meadows Trail"
										sx={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
									/>
	
								</Box>
								<CardContent>
									<Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
										<Typography variant="h6" color="primary">Alpine Meadows Trail</Typography>
										<Typography variant="body2" color="text.secondary">8km</Typography>
									</Box>
									<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
										Serene paths through wildflower fields and glacial streams. Perfect for photographers.
									</Typography>
									<Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "primary.main" }}>
										<ScheduleIcon fontSize="small" />
										<Typography variant="caption" sx={{ fontWeight: 700 }}>4 HOURS</Typography>
									</Box>
								</CardContent>
							</Card>
						</Grid>

						{/* Card 3 */}
						<Grid size={{ xs: 12, md: 4 }}>
							<Card variant="outlined">
								<Box sx={{ position: "relative", paddingTop: "125%", overflow: "hidden" }}>
									<CardMedia
										component="img"
										image="https://lh3.googleusercontent.com/aida-public/AB6AXuAgAN61PKVJUn4QMD-R7QRnF9ORlRDfTr8XfLefru2TURPjjBH2VWAgSnjjpkJEHVQBkV5EobmWOOeyRPaFLMlO4Whf8UOSuYvjCugC6T4g0-oLFkM56Z4Hq6JPzgDhpxHs_Aj9XFGv68JBQg9-4JVVyoQ0IO_OXAVn2h-jN_33a5xFHfB69hATqelwbPnYWxeQhENDlIWcpN-_LSU63yiqkKoD899-NxV9M1kNAtHMtr1FBWS8yR9ZcZHLxd_UJ59ERUm-qff1"
										alt="Summit Pass"
										sx={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
									/>
	
								</Box>
								<CardContent>
									<Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
										<Typography variant="h6" color="primary">Summit Pass</Typography>
										<Typography variant="body2" color="text.secondary">15km</Typography>
									</Box>
									<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
										The ultimate endurance test reaching the highest navigable point in the range.
									</Typography>
									<Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "primary.main" }}>
										<ScheduleIcon fontSize="small" />
										<Typography variant="caption" sx={{ fontWeight: 700 }}>10 HOURS</Typography>
									</Box>
								</CardContent>
							</Card>
						</Grid>
					</Grid>
				</Container>
			</Box>
		</Box>
	);
}
