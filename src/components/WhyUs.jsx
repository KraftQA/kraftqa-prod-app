import { Typography, Box, Grid } from "@mui/material";
import { motion } from "framer-motion";

const reasons = [
	{
		icon: "🚀",
		title: "Faster Releases",
		desc: "Automation cuts your release cycle time by up to 70%, so you ship faster without risk.",
	},
	{
		icon: "💰",
		title: "Reduced Testing Cost",
		desc: "Scale your QA without scaling your headcount. Our automation pays for itself.",
	},
	{
		icon: "📐",
		title: "Scalable Frameworks",
		desc: "We build frameworks that grow with your product — from MVP to enterprise.",
	},
	{
		icon: "📊",
		title: "Deep QA Analytics",
		desc: "Real-time dashboards with pass rates, bug trends, and coverage insights at a glance.",
	},
];

export default function WhyUs() {
	return (
		<div id="why">
			<Box
				sx={{
          py: 14,
					background:
						"linear-gradient(180deg,#0A1628 0%,#0d2540 100%)",
					position: "relative",
					overflow: "hidden",
				}}
			>
				{/* Background glow */}
				<Box
					sx={{
						position: "absolute",
						top: "30%",
						left: "50%",
						transform: "translateX(-50%)",
						width: 700,
						height: 300,
						borderRadius: "50%",
						background:
							"radial-gradient(circle,rgba(192,132,252,0.07),transparent 70%)",
						filter: "blur(60px)",
						pointerEvents: "none",
					}}
				/>

				<Box sx={{ position: "relative", zIndex: 1, px: { xs: 3, sm: 6, md: 10 } }}>
					<Box textAlign="center" mb={10}>
						<Typography
							variant="overline"
							sx={{
								color: "#c084fc",
								fontWeight: 700,
								letterSpacing: 3,
								fontSize: 12,
							}}
						>
							WHY KRAFTQA
						</Typography>
						<Typography
							variant="h3"
							mt={1}
							sx={{
								fontWeight: 800,
								letterSpacing: "-1px",
							}}
						>
							Why Choose{" "}
							<Box
								component="span"
								sx={{
									background:
										"linear-gradient(135deg,#38bdf8,#c084fc)",
									WebkitBackgroundClip: "text",
									WebkitTextFillColor: "transparent",
								}}
							>
								KraftQA
							</Box>
						</Typography>
						<Typography
							sx={{
								mt: 2,
								color: "rgba(255,255,255,0.5)",
								maxWidth: 520,
								mx: "auto",
								lineHeight: 1.8,
							}}
						>
							We're more than a QA team — we're a quality partner embedded in
							your development workflow.
						</Typography>
					</Box>

					<Grid container spacing={4}>
						{reasons.map((r, i) => (
							<Grid item xs={12} sm={6} key={i}>
								<motion.div
									initial={{
										opacity: 0,
										x: i % 2 === 0 ? -24 : 24,
									}}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true }}
									transition={{
										duration: 0.5,
										delay: i * 0.1,
									}}
								>
									<Box
										display="flex"
										gap={3}
										sx={{
											p: 4,
											borderRadius: 4,
											background: "rgba(13,37,64,0.7)",
											border: "1px solid rgba(192,132,252,0.1)",
											backdropFilter: "blur(10px)",
											transition: "all 0.3s",
											"&:hover": {
												border: "1px solid rgba(192,132,252,0.3)",
												boxShadow: "0 16px 40px rgba(192,132,252,0.08)",
												transform: "translateY(-4px)",
											},
										}}
									>
										<Box
											sx={{
												width: 56,
												height: 56,
												borderRadius: 3,
												flexShrink: 0,
												background:
													"linear-gradient(135deg,rgba(56,189,248,0.12),rgba(192,132,252,0.12))",
												display: "flex",
												alignItems: "center",
												justifyContent: "center",
												fontSize: 28,
											}}
										>
											{r.icon}
										</Box>
										<Box>
											<Typography
												variant="h6"
												fontWeight={700}
												mb={0.8}
											>
												{r.title}
											</Typography>
											<Typography
												variant="body2"
												sx={{
													color: "rgba(255,255,255,0.52)",
													lineHeight: 1.75,
												}}
											>
												{r.desc}
											</Typography>
										</Box>
									</Box>
								</motion.div>
							</Grid>
						))}
					</Grid>
				</Box>
			</Box>
		</div>
	);
}
