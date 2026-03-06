import { useState } from "react";
import { Typography, Box, Button, Stack } from "@mui/material";
import OnboardModal from "./OnboardModal";

export default function Footer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* CTA Band - full width, no Container wrapper for background */}
      <Box
        sx={{
          py: 10,
          width: "100%",
          background:
            "linear-gradient(135deg,rgba(56,189,248,0.07),rgba(192,132,252,0.07))",
          borderTop: "1px solid rgba(56,189,248,0.1)",
          borderBottom: "1px solid rgba(56,189,248,0.1)",
          textAlign: "left",
          px: { xs: 3, sm: 6, md: 10 },
        }}
      >
        <Box sx={{ maxWidth: 560 }}>
          <Typography
            variant="h4"
            fontWeight={800}
            mb={2}
            sx={{ letterSpacing: "-0.5px" }}
          >
            Ready to{" "}
            <Box
              component="span"
              sx={{
                background:
                  "linear-gradient(135deg,#38bdf8,#818cf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Ship Better Software?
            </Box>
          </Typography>
          <Typography
            sx={{
              color: "rgba(255,255,255,0.5)",
              mb: 4,
              lineHeight: 1.8,
            }}
          >
            Join 50+ startups who trust KraftQA for their automation testing
            needs.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => setOpen(true)}
            sx={{
              background:
                "linear-gradient(135deg,#38bdf8,#818cf8)",
              color: "#0A1628",
              fontWeight: 800,
              fontSize: 16,
              px: 6,
              py: 1.8,
              boxShadow: "0 0 30px rgba(56,189,248,0.3)",
              "&:hover": {
                background:
                  "linear-gradient(135deg,#818cf8,#c084fc)",
                boxShadow: "0 0 40px rgba(129,140,248,0.4)",
              },
            }}
          >
            🚀 Onboard Today
          </Button>
        </Box>
      </Box>

      {/* Footer bar - full width */}
      <Box
        sx={{
          py: 4,
          width: "100%",
          background: "#0A1628",
          px: { xs: 3, sm: 6, md: 10 },
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          gap={2}
        >
          <Typography
            variant="body2"
            sx={{
              color: "rgba(255,255,255,0.35)",
              fontSize: 13,
            }}
          >
            &copy; {new Date().getFullYear()} KraftQA. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={3}>
            {["Privacy", "Terms", "Contact"].map((l) => (
              <Typography
                key={l}
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.35)",
                  fontSize: 13,
                  cursor: "pointer",
                  "&:hover": { color: "#38bdf8" },
                  transition: "color 0.2s",
                }}
              >
                {l}
              </Typography>
            ))}
          </Stack>
        </Stack>
      </Box>

      <OnboardModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
