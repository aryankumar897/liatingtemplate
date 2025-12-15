// ScheduleForm.jsx
"use client";
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Alert,
  FormControlLabel,
  Switch,
  CircularProgress,
} from "@mui/material";
import { DAYS } from "./constants";
import { to12Hour, normalizeTo24 } from "./timeHelpers";

export default function ScheduleForm({
  open,
  onClose,
  initial = null, // null => create, otherwise schedule object
  listingId,
  onSaved, // callback to refetch parent / update UI
}) {
 

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{form._id ? "Edit Schedule" : "Add Schedule"}</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <TextField
          select
          label="Day"
          fullWidth
          value={form.day}
          onChange={(e) => setForm((f) => ({ ...f, day: e.target.value }))}
          sx={{ mb: 2 }}
        >
          {DAYS.map((d) => (
            <MenuItem key={d} value={d}>
              {d}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Start time"
          type="time"
          fullWidth
          value={form.start_time}
          onChange={(e) =>
            setForm((f) => ({ ...f, start_time: e.target.value }))
          }
          InputLabelProps={{ shrink: true }}
          sx={{ mb: 2 }}
        />

        <TextField
          label="End time"
          type="time"
          fullWidth
          value={form.end_time}
          onChange={(e) => setForm((f) => ({ ...f, end_time: e.target.value }))}
          InputLabelProps={{ shrink: true }}
          sx={{ mb: 2 }}
        />

        <FormControlLabel
          control={
            <Switch
              checked={!!form.status}
              onChange={(e) =>
                setForm((f) => ({ ...f, status: e.target.checked }))
              }
            />
          }
          label={form.status ? "Active" : "Inactive"}
        />
      </DialogContent>

      <DialogActions sx={{ pr: 3, pb: 2 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          onClick={handleSave}
          variant="contained"
          disabled={saving}
          startIcon={saving ? <CircularProgress size={20} /> : null}
          sx={{
            color: "white",
            backgroundColor: "#ff9a00",
            "&:hover": { backgroundColor: "#ff9a00" },
          }}
        >
          {saving
            ? form._id
              ? "Saving..."
              : "Creating..."
            : form._id
            ? "Save"
            : "Create"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
