import { Typography, Grid, Card, Box, LinearProgress } from "@mui/material";
import { motion } from "framer-motion";

const stats = [
	{ icon: "✅", label: "Pass Rate", value: "94.2%", color: "#4ade80" },
	{ icon: "⏱️", label: "Avg Execution", value: "18m", color: "#38bdf8" },
	{ icon: "🐛", label: "Bugs Found", value: "23", color: "#f87171" },
];

export default function Reports() {
	return (
		<div id="reports">
      <Box sx={{ py: 14, background: "linear-gradient(180deg,#0A1628 0%,#0d2540 100%)", width: "100%" }}>
				<Box sx={{ px: { xs: 3, sm: 6, md: 10 } }}>
					<Box textAlign="center" mb={10}>
						<Typography variant="overline" sx={{ color: "#818cf8", fontWeight: 700, letterSpacing: 3, fontSize: 12 }}>
							ANALYTICS
						</Typography>
						<Typography variant="h3" mt={1} sx={{ fontWeight: 800, letterSpacing: "-1px" }}>
							Real-Time Reporting{" "}
							<Box component="span" sx={{ background: "linear-gradient(135deg,#818cf8,#c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
								& Analytics
							</Box>
						</Typography>
					</Box>

					<Grid container spacing={4}>
						{stats.map((s, i) => (
							<Grid item xs={12} md={4} key={i}>
								<motion.div
									initial={{ opacity: 0, scale: 0.9 }}
									whileInView={{ opacity: 1, scale: 1 }}
									viewport={{ once: true }}
									transition={{ duration: 0.4, delay: i * 0.1 }}
								>
									<Card sx={{
										p: 4,
										background: "rgba(13,37,64,0.8)",
										backdropFilter: "blur(12px)",
										border: "1px solid rgba(129,140,248,0.1)",
										borderRadius: 4,
										textAlign: "center",
										transition: "all 0.3s",
										"&:hover": { boxShadow: `0 0 30px ${s.color}22`, border: `1px solid ${s.color}44`, transform: "translateY(-6px)" },
									}}>
										<Box sx={{ fontSize: 42, mb: 1.5 }}>{s.icon}</Box>
										<Typography variant="h3" fontWeight={800} sx={{ color: s.color, lineHeight: 1 }}>
											{s.value}
										</Typography>
										<Typography variant="body2" mt={1} sx={{ color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>
											{s.label}
										</Typography>
									</Card>
								</motion.div>
							</Grid>
						))}

						{/* Progress card */}
						<Grid item xs={12}>
							<motion.div
								initial={{ opacity: 0, y: 24 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5, delay: 0.3 }}
							>
								<Card sx={{
									p: 5,
									background: "rgba(13,37,64,0.8)",
									backdropFilter: "blur(12px)",
									border: "1px solid rgba(56,189,248,0.1)",
									borderRadius: 4,
								}}>
									<Typography variant="h6" fontWeight={700} mb={4}>
										📊 Test Results Overview
									</Typography>
									{[
										{ label: "Passed Tests", value: 94, color: "#4ade80" },
										{ label: "Coverage", value: 87, color: "#38bdf8" },
										{ label: "Automation Rate", value: 79, color: "#818cf8" },
									].map((bar) => (
										<Box key={bar.label} mb={3}>
											<Box display="flex" justifyContent="space-between" mb={1}>
												<Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>
													{bar.label}
												</Typography>
												<Typography variant="body2" sx={{ color: bar.color, fontWeight: 700 }}>
													{bar.value}%
												</Typography>
											</Box>
											<LinearProgress
												variant="determinate"
												value={bar.value}
												sx={{
													height: 8,
													borderRadius: 50,
													background: "rgba(255,255,255,0.07)",
													"& .MuiLinearProgress-bar": {
														borderRadius: 50,
														background: `linear-gradient(90deg, ${bar.color}, ${bar.color}99)`,
													},
												}}
											/>
										</Box>
									))}
								</Card>
							</motion.div>
						</Grid>
					</Grid>
				</Box>
			</Box>
		</div>
	);
}
