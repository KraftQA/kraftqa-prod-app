import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography,
  Grid,
  IconButton,
  Box,
  MenuItem,
  Snackbar,
  Alert,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";

const services = [
  "End-to-End Automation Testing",
  "Sanity & Smoke Testing",
  "Regression Test Automation",
  "API Testing",
  "CI/CD Integration",
  "Cross Browser Testing",
];

export default function OnboardModal({ open, onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setForm({ name: "", email: "", company: "", phone: "", service: "", message: "" });
      setSubmitted(false);
    }, 2000);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            background: "linear-gradient(145deg, #0f1f38 0%, #0A1628 100%)",
            border: "1px solid rgba(56,189,248,0.2)",
            borderRadius: 4,
            boxShadow: "0 0 60px rgba(56,189,248,0.15)",
          },
        }}
      >
        <DialogTitle sx={{ pb: 0 }}>
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box display="flex" alignItems="center" gap={1.5}>
              <Box
                sx={{
                  background: "linear-gradient(135deg,#38bdf8,#818cf8)",
                  borderRadius: "50%",
                  p: 1,
                  display: "flex",
                }}
              >
                <RocketLaunchIcon sx={{ color: "#fff", fontSize: 22 }} />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  Get Started with KraftQA
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Fill in the details and we'll reach out within 24 hours
                </Typography>
              </Box>
            </Box>
            <IconButton onClick={onClose} size="small" sx={{ color: "text.secondary" }}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ pt: 3 }}>
          <Box
            component="form"
            onSubmit={handleSubmit}
            id="onboard-form"
          >
            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  variant="outlined"
                  sx={fieldStyle}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Work Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  variant="outlined"
                  sx={fieldStyle}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Company Name"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  variant="outlined"
                  sx={fieldStyle}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  variant="outlined"
                  sx={fieldStyle}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  required
                  select
                  fullWidth
                  label="Service Interested In"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  variant="outlined"
                  sx={fieldStyle}
                >
                  {services.map((s) => (
                    <MenuItem key={s} value={s}>
                      {s}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Tell us about your project"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  multiline
                  rows={3}
                  variant="outlined"
                  sx={fieldStyle}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3, pt: 1 }}>
          <Button
            onClick={onClose}
            variant="outlined"
            sx={{
              borderColor: "rgba(56,189,248,0.3)",
              color: "text.secondary",
              "&:hover": { borderColor: "#38bdf8" },
            }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="onboard-form"
            variant="contained"
            size="large"
            sx={{
              background: "linear-gradient(135deg,#38bdf8,#818cf8)",
              color: "#071826",
              fontWeight: 700,
              px: 4,
              "&:hover": {
                background: "linear-gradient(135deg,#818cf8,#c084fc)",
                boxShadow: "0 0 20px rgba(129,140,248,0.4)",
              },
            }}
          >
            🚀 Submit &amp; Get Started
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={submitted}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success" sx={{ borderRadius: 3, fontWeight: 600 }}>
          🎉 Thank you! We'll be in touch within 24 hours.
        </Alert>
      </Snackbar>
    </>
  );
}

const fieldStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 3,
    background: "rgba(255,255,255,0.03)",
    "& fieldset": { borderColor: "rgba(56,189,248,0.2)" },
    "&:hover fieldset": { borderColor: "rgba(56,189,248,0.5)" },
    "&.Mui-focused fieldset": { borderColor: "#38bdf8" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#38bdf8" },
};

