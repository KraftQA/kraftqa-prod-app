import { useState } from "react";
import { Typography, Button, Stack, Box, Chip } from "@mui/material";
import { motion } from "framer-motion";
import OnboardModal from "./OnboardModal";

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Box
        sx={{
          minHeight: "100vh",
          width: "100%",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(160deg, #0A1628 0%, #0d2540 50%, #0A1628 100%)",
        }}
      >
        {/* Glowing blobs background */}
        <Box sx={{
          position: "absolute", top: "10%", left: "5%", width: 500, height: 500,
          borderRadius: "50%", background: "radial-gradient(circle,rgba(56,189,248,0.1),transparent 70%)",
          filter: "blur(60px)", pointerEvents: "none",
        }} />
        <Box sx={{
          position: "absolute", bottom: "10%", right: "5%", width: 400, height: 400,
          borderRadius: "50%", background: "radial-gradient(circle,rgba(129,140,248,0.12),transparent 70%)",
          filter: "blur(60px)", pointerEvents: "none",
        }} />

        <Box maxWidth={false} disableGutters sx={{ textAlign: "center", position: "relative", zIndex: 1, py: 10, px: { xs: 3, sm: 6, md: 10 }, width: "100%" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>

            <Chip
              label="✨ Trusted by 50+ Startups"
              sx={{
                mb: 4,
                background: "rgba(56,189,248,0.1)",
                border: "1px solid rgba(56,189,248,0.3)",
                color: "#38bdf8",
                fontWeight: 600,
                fontSize: 13,
                height: 36,
                borderRadius: 50,
              }}
            />

            <Typography
              variant="h2"
              sx={{
                fontWeight: 900,
                fontSize: { xs: "2.4rem", md: "4rem" },
                lineHeight: 1.1,
                letterSpacing: "-1.5px",
                mb: 3,
              }}
            >
              Reliable QA Automation
              <br />
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(135deg,#38bdf8,#818cf8,#c084fc)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                for Fast Growing Products
              </Box>
            </Typography>

            <Typography
              sx={{
                mt: 2,
                color: "rgba(255,255,255,0.55)",
                fontSize: { xs: "1rem", md: "1.15rem" },
                maxWidth: 560,
                mx: "auto",
                lineHeight: 1.8,
              }}
            >
              We help startups ship bug-free software with fast, scalable automation testing — so your team can move fast without breaking things.
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5} justifyContent="center" sx={{ mt: 6 }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => setOpen(true)}
                sx={{
                  background: "linear-gradient(135deg,#38bdf8,#818cf8)",
                  color: "#071826",
                  fontWeight: 700,
                  fontSize: 16,
                  px: 5,
                  py: 1.8,
                  boxShadow: "0 0 30px rgba(56,189,248,0.35)",
                  "&:hover": {
                    background: "linear-gradient(135deg,#818cf8,#c084fc)",
                    boxShadow: "0 0 40px rgba(129,140,248,0.45)",
                  },
                }}
              >
                🚀 Onboard Today
              </Button>

              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderColor: "rgba(56,189,248,0.4)",
                  color: "#38bdf8",
                  fontWeight: 600,
                  fontSize: 16,
                  px: 5,
                  py: 1.8,
                  "&:hover": {
                    borderColor: "#38bdf8",
                    background: "rgba(56,189,248,0.06)",
                  },
                }}
              >
                📄 Download Sample Report
              </Button>
            </Stack>

            {/* Stats row */}
            <Stack direction={{ xs: "column", sm: "row" }} spacing={6} justifyContent="center" sx={{ mt: 8 }}>
              {[["94.2%", "Pass Rate"], ["18m", "Avg Execution"], ["50+", "Clients Served"]].map(([val, label]) => (
                <Box key={label} textAlign="center">
                  <Typography variant="h4" fontWeight={800}
                    sx={{ background: "linear-gradient(135deg,#38bdf8,#818cf8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
                  >
                    {val}
                  </Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.5)" fontWeight={500}>
                    {label}
                  </Typography>
                </Box>
              ))}
            </Stack>

          </motion.div>
        </Box>
      </Box>

      <OnboardModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
