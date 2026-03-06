import { Typography, Box, Grid } from "@mui/material";
import { motion } from "framer-motion";

const steps = [
  { num: "01", icon: "📋", title: "Requirement", desc: "Understand your product goals and testing needs" },
  { num: "02", icon: "🗺️", title: "Strategy", desc: "Build a tailored QA strategy and test plan" },
  { num: "03", icon: "🏗️", title: "Framework", desc: "Set up scalable automation framework" },
  { num: "04", icon: "⚡", title: "Execution", desc: "Run automated test suites efficiently" },
  { num: "05", icon: "📊", title: "Reporting", desc: "Deliver detailed reports with insights" },
  { num: "06", icon: "🔁", title: "CI/CD", desc: "Integrate into your pipeline for continuous testing" },
];

export default function Process() {
  return (
    <div id="process">
      <Box sx={{ py: 14, background: "linear-gradient(180deg,#0d2540 0%,#0A1628 100%)", width: "100%" }}>
          <Box sx={{ px: { xs: 3, sm: 6, md: 10 } }}>
          <Box textAlign="center" mb={10}>
            <Typography variant="overline" sx={{ color: "#c084fc", fontWeight: 700, letterSpacing: 3, fontSize: 12 }}>
              HOW WE WORK
            </Typography>
            <Typography variant="h3" mt={1} sx={{ fontWeight: 800, letterSpacing: "-1px" }}>
              Our Proven{" "}
              <Box component="span" sx={{ background: "linear-gradient(135deg,#818cf8,#c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                QA Process
              </Box>
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {steps.map((step, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <Box
                    sx={{
                      p: 4,
                      borderRadius: 4,
                      background: "rgba(13,37,64,0.7)",
                      border: "1px solid rgba(129,140,248,0.1)",
                      backdropFilter: "blur(10px)",
                      height: "100%",
                      transition: "all 0.3s",
                      "&:hover": {
                        border: "1px solid rgba(192,132,252,0.35)",
                        boxShadow: "0 16px 40px rgba(192,132,252,0.1)",
                        transform: "translateY(-6px)",
                      },
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={2} mb={2}>
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 900, fontSize: 13,
                          color: "rgba(129,140,248,0.5)",
                          letterSpacing: 1,
                        }}
                      >
                        {step.num}
                      </Typography>
                      <Box
                        sx={{
                          width: 44, height: 44, borderRadius: 2.5,
                          background: "linear-gradient(135deg,rgba(129,140,248,0.15),rgba(192,132,252,0.15))",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 22,
                        }}
                      >
                        {step.icon}
                      </Box>
                    </Box>
                    <Typography variant="h6" fontWeight={700} mb={1}>
                      {step.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>
                      {step.desc}
                    </Typography>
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
