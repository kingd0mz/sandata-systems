import React, { useMemo, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Stack,
  useTheme,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Divider,
  Chip,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import DescriptionIcon from "@mui/icons-material/Description";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";

import SectionCard from "../SectionCard.jsx";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

/* ===== Helpers (shared) ===== */
const bytestoHuman = (b = 0) => {
  if (!b) return "—";
  const units = ["B", "KB", "MB", "GB"];
  let i = 0,
    v = b;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v.toFixed(v < 10 ? 1 : 0)} ${units[i]}`;
};
const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
const monthKey = (dateIso) => dateIso?.slice(0, 7); // "YYYY-MM"

/* ===== Inline Attachments Panel Component ===== */
function AttachmentsPanel({ activeMonthKey, files }) {
  const [kind, setKind] = useState("daily"); // 'daily' | 'monthly'
  const [preview, setPreview] = useState(null); // { name, href }

  const demoFiles = [
    // DAILY
    { name: "DAR_2025-01-05.pdf", type: "Daily", date: "2025-01-05", size: 370_112, href: "/attachments/DAR_2025-01-05.pdf" },
    { name: "DAR_2025-01-12.pdf", type: "Daily", date: "2025-01-12", size: 401_325, href: "/attachments/DAR_2025-01-12.pdf" },
    { name: "DAR_2025-02-12.pdf", type: "Daily", date: "2025-02-12", size: 395_551, href: "/attachments/DAR_2025-02-12.pdf" },
    { name: "DAR_2025-03-28.pdf", type: "Daily", date: "2025-03-28", size: 410_000, href: "/attachments/DAR_2025-03-28.pdf" },
    // MONTHLY
    { name: "MAR_2025-01.pdf", type: "Monthly", date: "2025-01-31", size: 1_230_000, href: "/attachments/MAR_2025-01.pdf" },
    { name: "MAR_2025-02.pdf", type: "Monthly", date: "2025-02-28", size: 1_410_000, href: "/attachments/MAR_2025-02.pdf" },
    { name: "MAR_2025-03.pdf", type: "Monthly", date: "2025-03-31", size: 1_540_000, href: "/attachments/MAR_2025-03.pdf" },
  ];

  const data = files ?? demoFiles;

  const filtered = useMemo(() => {
    return data
      .filter((f) => f.type.toLowerCase() === kind)
      .filter((f) => monthKey(f.date) === activeMonthKey)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [data, kind, activeMonthKey]);

  const totalSize = filtered.reduce((s, f) => s + (f.size || 0), 0);

  const doDownload = (href, name) => {
    const a = document.createElement("a");
    a.href = href;
    a.download = name || "";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <SectionCard
      title="Attachments"
      action={
        <ToggleButtonGroup
          size="small"
          value={kind}
          exclusive
          onChange={(_, v) => v && setKind(v)}
        >
          <ToggleButton value="daily">Daily</ToggleButton>
          <ToggleButton value="monthly">Monthly</ToggleButton>
        </ToggleButtonGroup>
      }
    >
      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
        <Typography variant="caption" color="text.secondary">
          {filtered.length} file{filtered.length !== 1 ? "s" : ""} • {activeMonthKey}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Total {bytestoHuman(totalSize)}
        </Typography>
      </Stack>

      <List dense sx={{ borderRadius: 2, overflow: "hidden" }}>
        {filtered.length === 0 ? (
          <Box sx={{ py: 3, textAlign: "center" }}>
            <Typography variant="body2" color="text.secondary">
              No {kind === "daily" ? "Daily Accomplishment Reports" : "Monthly Accomplishment Report"} for this month.
            </Typography>
          </Box>
        ) : (
          filtered.map((f, i) => (
            <React.Fragment key={`${f.name}-${i}`}>
              <ListItem
                secondaryAction={
                  <Stack direction="row" spacing={1}>
                    <Tooltip title="Preview">
                      <IconButton edge="end" onClick={() => setPreview({ name: f.name, href: f.href })}>
                        <VisibilityIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Download">
                      <IconButton edge="end" onClick={() => doDownload(f.href, f.name)}>
                        <DownloadIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                }
              >
                <ListItemAvatar>
                  <Avatar variant="rounded">
                    {f.name.toLowerCase().endsWith(".pdf") ? <PictureAsPdfIcon /> : <DescriptionIcon />}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={<Typography fontWeight={600}>{f.name}</Typography>}
                  secondary={
                    <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                      <Chip size="small" label={f.type === "Daily" ? "Daily Report" : "Monthly Report"} variant="outlined" />
                      <Typography variant="caption">{fmtDate(f.date)}</Typography>
                      <Typography variant="caption">•</Typography>
                      <Typography variant="caption">{bytestoHuman(f.size)}</Typography>
                    </Stack>
                  }
                />
              </ListItem>
              {i < filtered.length - 1 && <Divider component="li" />}
            </React.Fragment>
          ))
        )}
      </List>

      {/* Preview Dialog */}
      <Dialog open={!!preview} onClose={() => setPreview(null)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ pr: 2 }}>{preview?.name}</DialogTitle>
        <DialogContent dividers sx={{ p: 0 }}>
          {preview?.href && (
            <Box sx={{ position: "relative", pt: "75%" }}>
              <iframe
                title={preview.name}
                src={preview.href}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => preview && doDownload(preview.href, preview.name)} startIcon={<DownloadIcon />}>
            Download
          </Button>
          <Button variant="outlined" onClick={() => setPreview(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </SectionCard>
  );
}

/* ===== Main Component ===== */
export default function UpdatesTab({
  center = [8.4081, 124.5922],
  updates,
  attachments, // optional: pass files array for AttachmentsPanel
}) {
  const theme = useTheme();

  const items =
    updates ??
    [
      { date: "2025-01-05", progress: "Mobilization complete; survey stakes set." },
      { date: "2025-02-12", progress: "Excavation works underway at Cabula Section 1." },
      { date: "2025-03-28", progress: "Riprap foundation 20% complete." },
    ];

  const months = [
    "Jan 2025","Feb 2025","Mar 2025","Apr 2025","May 2025","Jun 2025",
    "Jul 2025","Aug 2025","Sep 2025","Oct 2025","Nov 2025","Dec 2025",
  ];
  const monthKeys = [
    "2025-01","2025-02","2025-03","2025-04","2025-05","2025-06",
    "2025-07","2025-08","2025-09","2025-10","2025-11","2025-12",
  ];

  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i - 1 + months.length) % months.length);
  const next = () => setIdx((i) => (i + 1) % months.length);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: 2,
        height: "calc(100vh - 200px)",
      }}
    >
      {/* LEFT: updates list + attachments */}
      <Box sx={{ flex: 1, overflowY: "auto" }}>
        <SectionCard title="Project Updates">
          {items.map((u, i) => (
            <Paper
              key={i}
              sx={{
                p: 2,
                mb: 1.5,
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
              }}
              variant="outlined"
            >
              <Typography fontWeight={600}>{u.date}</Typography>
              <Typography variant="body2">{u.progress}</Typography>
            </Paper>
          ))}
        </SectionCard>

        {/* NEW: Daily / Monthly Accomplishment Reports */}
        <AttachmentsPanel
          activeMonthKey={monthKeys[idx]}
          files={attachments} // omit to use demo data
        />
      </Box>

      {/* RIGHT: map */}
      <Box
        sx={{
          flex: 1,
          borderRadius: 2,
          overflow: "hidden",
          position: "relative",
          height: { xs: 400, md: "100%" },
        }}
      >
        {/* Month overlay + controls */}
        <Stack
          direction="row"
          alignItems="center"
          spacing={1.5}
          sx={{
            position: "absolute",
            zIndex: 1000,
            top: 10,
            left: 10,
            bgcolor: "rgba(255,255,255,0.9)",
            borderRadius: 2,
            px: 1.5,
            py: 0.5,
            boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
          }}
        >
          <IconButton size="small" onClick={prev}>
            <ArrowBackIosNewIcon fontSize="small" />
          </IconButton>
          <Typography variant="body2" sx={{ fontWeight: 700 }}>
            {months[idx]}
          </Typography>
          <IconButton size="small" onClick={next}>
            <ArrowForwardIosIcon fontSize="small" />
          </IconButton>
        </Stack>

        <MapContainer
          key={idx}
          center={center}
          zoom={15}
          style={{ height: "100%", width: "100%" }}
          zoomControl={false}
        >
          <TileLayer
            url="https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}"
            subdomains={["mt0", "mt1", "mt2", "mt3"]}
            attribution="Imagery © Google (demo basemap)"
          />
          <Marker position={center}>
            <Popup>
              <Typography variant="body2" fontWeight={600}>
                Project Site
              </Typography>
              <Typography variant="caption">
                {center[0].toFixed(5)}, {center[1].toFixed(5)}
              </Typography>
            </Popup>
          </Marker>
        </MapContainer>

        {/* Custom zoom buttons (optional wiring) */}
        <Stack
          direction="column"
          spacing={0.5}
          sx={{
            position: "absolute",
            bottom: 12,
            right: 12,
            bgcolor: "rgba(255,255,255,0.9)",
            borderRadius: 1,
            boxShadow: "0 1px 5px rgba(0,0,0,0.2)",
            zIndex: 1001,
          }}
        >
          <IconButton size="small" onClick={() => window.dispatchEvent(new CustomEvent("leafletZoomIn"))}>
            +
          </IconButton>
          <IconButton size="small" onClick={() => window.dispatchEvent(new CustomEvent("leafletZoomOut"))}>
            −
          </IconButton>
        </Stack>
      </Box>
    </Box>
  );
}
