"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Switch,
  FormControlLabel,
  CircularProgress,
  Alert,
  useMediaQuery,
  useTheme,
  MenuItem,
} from "@mui/material";
import { toast } from "react-toastify";

import {
  formContainerStyles,
  titleStyles,
  textFieldStyles,
  alertStyles,
  submitButtonStyles,
  switchStyles,
  formInnerStyles,
} from "./packageFormStyles";

const PackageEditForm = ({ initialValues, onSubmit, onCancel, loading }) => {
 
 
 
 
 

  return (
    <Box sx={formContainerStyles}>
      <Box sx={formInnerStyles}>
        <Typography variant="h4" component="h1" gutterBottom sx={titleStyles}>
          {initialValues ? "Edit Package" : "Add New Package"}
        </Typography>

        {error && (
          <Alert severity="error" sx={alertStyles}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          {/* Type */}
          <TextField
            select
            fullWidth
            label="Package Type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            variant="outlined"
            size={isSmallScreen ? "small" : "medium"}
            sx={textFieldStyles}
          >
            <MenuItem value="free">Free</MenuItem>
            <MenuItem value="paid">Paid</MenuItem>
          </TextField>

          {/* Name */}
          <TextField
            fullWidth
            label="Package Name*"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            variant="outlined"
            size={isSmallScreen ? "small" : "medium"}
            sx={textFieldStyles}
          />

          {/* Price */}
          <TextField
            fullWidth
            label="Price (₹)"
            name="price"
            value={formData.price}
            onChange={handleNumberChange}
            variant="outlined"
            size={isSmallScreen ? "small" : "medium"}
            sx={textFieldStyles}
            inputProps={{ inputMode: "numeric", pattern: "-?[0-9]*" }}
          />

          {/* Number of Days */}
          <TextField
            fullWidth
            label="Number of Days"
            name="number_of_days"
            value={formData.number_of_days}
            onChange={handleNumberChange}
            variant="outlined"
            size={isSmallScreen ? "small" : "medium"}
            sx={textFieldStyles}
            inputProps={{ inputMode: "numeric", pattern: "-?[0-9]*" }}
          />

          {/* Package Limits */}
          <TextField
            fullWidth
            label="Number of Listings"
            name="num_of_listing"
            value={formData.num_of_listing}
            onChange={handleNumberChange}
            variant="outlined"
            size={isSmallScreen ? "small" : "medium"}
            sx={textFieldStyles}
            inputProps={{ inputMode: "numeric", pattern: "-?[0-9]*" }}
          />

          <TextField
            fullWidth
            label="Number of Photos"
            name="num_of_photos"
            value={formData.num_of_photos}
            onChange={handleNumberChange}
            variant="outlined"
            size={isSmallScreen ? "small" : "medium"}
            sx={textFieldStyles}
            inputProps={{ inputMode: "numeric", pattern: "-?[0-9]*" }}
          />

          <TextField
            fullWidth
            label="Number of Videos"
            name="num_of_video"
            value={formData.num_of_video}
            onChange={handleNumberChange}
            variant="outlined"
            size={isSmallScreen ? "small" : "medium"}
            sx={textFieldStyles}
            inputProps={{ inputMode: "numeric", pattern: "-?[0-9]*" }}
          />

          <TextField
            fullWidth
            label="Number of Amenities"
            name="num_of_amenities"
            value={formData.num_of_amenities}
            onChange={handleNumberChange}
            variant="outlined"
            size={isSmallScreen ? "small" : "medium"}
            sx={textFieldStyles}
            inputProps={{ inputMode: "numeric", pattern: "-?[0-9]*" }}
          />

          <TextField
            fullWidth
            label="Number of Featured Listings"
            name="num_of_featured_listing"
            value={formData.num_of_featured_listing}
            onChange={handleNumberChange}
            variant="outlined"
            size={isSmallScreen ? "small" : "medium"}
            sx={textFieldStyles}
            inputProps={{ inputMode: "numeric", pattern: "-?[0-9]*" }}
          />

          {/* Switches */}
          <FormControlLabel
            control={
              <Switch
                checked={!!formData.status}
                onChange={handleToggleChange}
                name="status"
                sx={switchStyles}
              />
            }
            label="Active Package"
            sx={{ mb: 2 }}
          />

          <FormControlLabel
            control={
              <Switch
                checked={!!formData.show_at_home}
                onChange={handleToggleChange}
                name="show_at_home"
                sx={switchStyles}
              />
            }
            label="Show on Homepage"
            sx={{ mb: 3 }}
          />

          {/* Actions */}
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 3 }}>
            <Button variant="outlined" onClick={onCancel} disabled={loading}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              sx={submitButtonStyles}
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} /> : null}
            >
              {loading ? "Saving..." : "Save Package"}
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
};

export default PackageEditForm;
