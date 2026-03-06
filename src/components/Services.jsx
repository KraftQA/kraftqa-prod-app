import { Typography, Grid, Card, CardContent, Box } from "@mui/material";
import { motion } from "framer-motion";

const services = [
  { icon: "🔁", label: "End-to-End Automation Testing" },
  { icon: "🧪", label: "Sanity & Smoke Testing" },
  { icon: "📉", label: "Regression Test Automation" },
  { icon: "📊", label: "Test Coverage Optimization" },
  { icon: "⚡", label: "Fast Test Execution" },
  { icon: "🐛", label: "High Quality Bug Detection" },
  { icon: "📋", label: "Detailed Bug Reporting" },
  { icon: "📈", label: "Automation Reports" },
  { icon: "🔧", label: "Jenkins CI/CD Integration" },
  { icon: "🌐", label: "API Testing" },
  { icon: "🖥️", label: "Cross Browser Testing" },
  { icon: "🏗️", label: "Test Framework Development" },
];

export default function Services() {
  return (
    <div id="services">
      <Box sx={{ py: 14, background: "linear-gradient(180deg,#0d2540 0%,#0A1628 100%)", position: "relative", width: "100%" }}>
        <Box sx={{ px: { xs: 3, sm: 6, md: 10 } }}>
          <Box textAlign="center" mb={10}>
            <Typography variant="overline" sx={{ color: "#38bdf8", fontWeight: 700, letterSpacing: 3, fontSize: 12 }}>
              WHAT WE OFFER
            </Typography>
            <Typography variant="h3" mt={1} sx={{ fontWeight: 800, letterSpacing: "-1px" }}>
              Complete QA{" "}
              <Box component="span" sx={{ background: "linear-gradient(135deg,#38bdf8,#818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Automation Solutions
              </Box>
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {services.map((s, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <Card
                    sx={{
                      background: "rgba(13,37,64,0.8)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(56,189,248,0.08)",
                      transition: "all 0.3s ease",
                      cursor: "default",
                      "&:hover": {
                        transform: "translateY(-8px)",
                        border: "1px solid rgba(56,189,248,0.3)",
                        boxShadow: "0 20px 40px rgba(56,189,248,0.1)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3.5 }}>
                      <Box
                        sx={{
                          width: 50, height: 50, borderRadius: 3,
                          background: "rgba(56,189,248,0.1)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 24, mb: 2,
                        }}
                      >
                        {s.icon}
                      </Box>
                      <Typography variant="h6" fontWeight={600} sx={{ color: "#e2e8f0", fontSize: "1rem" }}>
                        {s.label}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </div>
  );
}
