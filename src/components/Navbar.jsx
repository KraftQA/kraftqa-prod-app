import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-scroll";
import OnboardModal from "./OnboardModal";

const navLinks = [
  { label: "Services", to: "services" },
  { label: "How We Work", to: "process" },
  { label: "Why Us", to: "why" },
  { label: "Reports", to: "reports" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: "#0A1628",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(56,189,248,0.1)",
        }}
      >
        <Toolbar
          sx={{
            justifyContent: "space-between",
            px: { xs: 3, sm: 6, md: 10 },
            py: 1,
            width: "100%",
          }}
        >
          {/* Logo */}
          <Box display="flex" alignItems="center" gap={1}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "10px",
                background: "linear-gradient(135deg,#38bdf8,#818cf8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 900,
                color: "#071826",
                fontSize: 16,
              }}
            >
              K
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                background: "linear-gradient(135deg,#38bdf8,#818cf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                letterSpacing: "-0.5px",
              }}
            >
              KraftQA
            </Typography>
          </Box>

          {/* Desktop nav */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 1,
            }}
          >
            {navLinks.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                smooth
                duration={600}
                style={{ cursor: "pointer" }}
              >
                <Button
                  sx={{
                    color: "rgba(255,255,255,0.7)",
                    fontWeight: 500,
                    borderRadius: 50,
                    px: 2,
                    "&:hover": {
                      color: "#38bdf8",
                      background: "rgba(56,189,248,0.06)",
                    },
                  }}
                >
                  {n.label}
                </Button>
              </Link>
            ))}
            <Button
              variant="contained"
              onClick={() => setOpen(true)}
              sx={{
                ml: 2,
                background: "linear-gradient(135deg,#38bdf8,#818cf8)",
                color: "#071826",
                fontWeight: 700,
                boxShadow: "0 0 20px rgba(56,189,248,0.3)",
                "&:hover": {
                  background: "linear-gradient(135deg,#818cf8,#c084fc)",
                  boxShadow: "0 0 30px rgba(129,140,248,0.4)",
                },
              }}
            >
              Get Started
            </Button>
          </Box>

          {/* Mobile menu */}
          <IconButton
            sx={{ display: { xs: "flex", md: "none" } }}
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: { background: "#0A1628", width: 260, p: 3 },
        }}
      >
        <Typography
          variant="h6"
          fontWeight={800}
          mb={4}
          sx={{
            background: "linear-gradient(135deg,#38bdf8,#818cf8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          KraftQA
        </Typography>
        <List>
          {navLinks.map((n) => (
            <ListItem key={n.to} sx={{ px: 0 }}>
              <Link
                to={n.to}
                smooth
                duration={600}
                style={{ width: "100%" }}
                onClick={() => setDrawerOpen(false)}
              >
                <Button
                  fullWidth
                  sx={{
                    justifyContent: "flex-start",
                    color: "rgba(255,255,255,0.8)",
                    fontWeight: 500,
                  }}
                >
                  {n.label}
                </Button>
              </Link>
            </ListItem>
          ))}
          <ListItem sx={{ px: 0, mt: 2 }}>
            <Button
              fullWidth
              variant="contained"
              onClick={() => {
                setDrawerOpen(false);
                setOpen(true);
              }}
              sx={{
                background: "linear-gradient(135deg,#38bdf8,#818cf8)",
                color: "#071826",
                fontWeight: 700,
              }}
            >
              Get Started
            </Button>
          </ListItem>
        </List>
      </Drawer>

      <OnboardModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
