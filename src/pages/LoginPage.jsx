import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  FormControlLabel,
  Checkbox,
  Button,
  Divider,
  Alert,
  Link,
} from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import { useAuth } from "../app/auth/AuthContext.jsx";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "../data/sandata-logo.png";
import bagong from "../data/bagong-pilipinas.png";
import banner from "../data/banner.png";

const BANNER_MOBILE_HEIGHT = 240; // banner height on mobile (px)

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/assessment";

  useEffect(() => { if (user) navigate(from, { replace: true }); }, [user]);

  const [form, setForm] = useState({ username: "", password: "", remember: false });
  const [error, setError] = useState("");

  const onChange = (e) => {
    const { name, value, checked, type } = e.target;
    setForm(f => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const res = login(form.username.trim(), form.password, form.remember);
    if (!res.ok) return setError(res.error);
    setError("");
    navigate(from, { replace: true });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        bgcolor: (t)=> t.palette.mode==='dark'? "#0b0f14" : "#f5f7fb",
        display: "grid",
        // Mobile: 1 column, 2 rows (banner fixed height + login takes rest of viewport)
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        gridTemplateRows: {
          xs: `${BANNER_MOBILE_HEIGHT}px 1fr`,
          md: "minmax(0,1fr)",
        },
        position: "relative",
      }}
    >
      {/* LEFT PANEL / BANNER */}
      <Box
        sx={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: { xs: "center", md: "space-between" },
          color: "#fff",
          // ✅ Show banner on BOTH mobile and desktop
          backgroundImage: `url(${banner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: { xs: BANNER_MOBILE_HEIGHT, md: "100vh" },
        }}
      >
        {/* overlay (darker on desktop, lighter on mobile for legibility) */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: { xs: "rgba(0,0,0,0.35)", md: "rgba(0,0,0,0.55)" },
          }}
        />

        {/* Title + Description */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            px: { xs: 3, sm: 4, md: 6 },
            py: { xs: 2, sm: 3, md: 6 },
            flex: { xs: "0 0 auto", md: 1 },
            display: "flex",
            alignItems: { xs: "center", md: "center" },
          }}
        >
          <Box sx={{ maxWidth: 640 }}>
            {/* Logo + Title */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <img
                src={logo}
                alt="SANDATA Systems Logo"
                width="44"
                height="44"
                style={{ borderRadius: 8 }}
              />
              <Typography
                variant="h5"
                sx={{ fontWeight: 800, letterSpacing: 0.5, color: "#fff" }}
              >
                SANDATA
              </Typography>
            </Box>

            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                mb: 1,
                lineHeight: 1.3,
                color: "#fff",
                display: { xs: "none", md: "block" },
              }}
            >
              Spatial Analytics for National Development, Accountability, and Transparent Audits
            </Typography>

            {/* Description */}
            <Box
              sx={{
                opacity: 0.95,
                mt: 1.5,
                color: "#f2f2f2",
                display: { xs: "none", md: "block" },
              }}
            >
              <Typography variant="body2" sx={{ mb: 1.5 }}>
                It is a proprietary <strong>geospatial intelligence platform</strong> designed to help governments and institutions <strong>see, verify, and act on data with precision</strong>. By combining <strong>satellite imagery</strong>, <strong>spatial analytics</strong>, and <strong>AI-driven anomaly detection</strong>, SANDATA enables transparent monitoring of <strong>infrastructure projects, resource utilization, and public spending</strong>.
              </Typography>

              <Typography variant="body2" sx={{ mb: 1.5 }}>
                Developed under <strong>PSBD, Inc.</strong>, SANDATA supports the Philippines’ vision of <strong>digital governance rooted in trust and accountability</strong>. It transforms maps into <strong>instruments of good governance</strong>—allowing agencies to <strong>track development in real time</strong>, <strong>detect irregularities before they become losses</strong>, and conduct <strong>transparent audits</strong> that build public confidence.
              </Typography>

              <Typography variant="body2" sx={{ mb: 1.5 }}>
                SANDATA also features <strong>ARNISS</strong>—the <strong>Automated Reporting and National Infrastructure Surveillance System</strong>—the platform’s <strong>mobile and surveillance arm</strong>. ARNISS enables field teams to capture <strong>geotagged photos, reports, and site observations</strong> that automatically sync with the SANDATA platform for <strong>validation, progress tracking, and transparent audits</strong>.
              </Typography>

              <Typography variant="body2">
                Together, <strong>SANDATA</strong> and <strong>ARNISS</strong> create an <strong>end-to-end, intelligence-driven audit system</strong> that turns every project site into a <strong>point of accountability</strong> and every satellite image into <strong>proof of progress</strong>. Through SANDATA, <strong>transparency becomes visible.</strong>
              </Typography>
            </Box>
          </Box>
        </Box>


        {/* Desktop footer */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 2,
            px: { xs: 3, sm: 4, md: 6 },
            pb: 3,
          }}
        >
          <img src={bagong} width="36" height="36" alt="Bagong Pilipinas" style={{ borderRadius: 999 }} />
          <Typography variant="body2" sx={{ color: "#f2f2f2" }}>Bagong Pilipinas</Typography>
        </Box>
      </Box>

      {/* Optional vertical divider (desktop only) */}
      <Box
        aria-hidden
        sx={{
          display: { xs: "none", md: "block" },
          position: "absolute",
          left: "50%",
          top: 0,
          bottom: 0,
          width: "1px",
          bgcolor: (t)=> (t.palette.mode==='dark' ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)"),
          pointerEvents: "none",
        }}
      />

      {/* RIGHT PANEL / LOGIN */}
      <Box
        sx={{
          minHeight: { xs: `calc(100vh - ${BANNER_MOBILE_HEIGHT}px)`, md: "100vh" },
          bgcolor: (t)=> t.palette.mode==='dark'? "#0b0f14" : "#ffffff",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 3, sm: 4, md: 6 },
          py: { xs: 2, sm: 3, md: 6 },
        }}
      >
        <Paper elevation={6} sx={{ width: "100%", maxWidth: 440, p: { xs: 3, sm: 4 }, borderRadius: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <img src={logo} alt="SANDATA Systems Logo" width="36" height="36" style={{ borderRadius: 4 }} />
            <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: 0.5, userSelect: "none" }}>
              SANDATA Systems
            </Typography>
          </Box>

          <Typography variant="body2" sx={{ mb: 3, opacity: 0.8 }}>
            Please sign in with your administrator credentials.
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={onSubmit} noValidate>
            <TextField
              fullWidth
              label="Username"
              name="username"
              placeholder="ICI_Philippines"
              value={form.username}
              onChange={onChange}
              margin="normal"
              required
              autoComplete="username"
            />
            <TextField
              fullWidth
              type="password"
              label="Password"
              name="password"
              placeholder="Sandata2025!"
              value={form.password}
              onChange={onChange}
              margin="normal"
              required
              autoComplete="current-password"
            />

            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: 1 }}>
              <FormControlLabel control={<Checkbox name="remember" checked={form.remember} onChange={onChange} />} label="Remember me" />
              <Link component="button" type="button" underline="hover" onClick={()=>{}} sx={{ cursor: "not-allowed", opacity: 0.7 }}>
                Forgot password?
              </Link>
            </Box>

            <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 2 }} startIcon={<LockIcon />}>
              Sign in
            </Button>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Typography variant="caption" display="block" align="center" sx={{ opacity: 0.7 }}>
            For demo use only. Use <b>ICI_Philippines</b> / <b>Sandata2025!</b> to log in.
          </Typography>
        </Paper>

        {/* Mobile footer */}
        <Box
          sx={{
            mt: 4,
            display: { xs: "flex", md: "none" },
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            pb: 2,
          }}
        >
          <img src={bagong} width="36" height="36" alt="Bagong Pilipinas" style={{ borderRadius: 999 }} />
          <Typography variant="body2">Bagong Pilipinas</Typography>
        </Box>
      </Box>
    </Box>
  );
}
