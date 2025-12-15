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
  Card,
  CardMedia,
  IconButton,
 
} from "@mui/material";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import {  CloudUpload, Delete } from "@mui/icons-material";


import {
  formContainerStyles,
  titleStyles,
  textFieldStyles,
  alertStyles,
  submitButtonStyles,
  switchStyles,
  formInnerStyles,
  uploadAreaStyles,
  imagePreviewStyles,
  deleteButtonStyles,
} from "./categoryFormStyles";



const CategoryEditForm = ({ initialValues, onSubmit, onCancel, loading }) => {
 
  return (
    <Box sx={formContainerStyles}>
      <Box sx={formInnerStyles}>
        <Typography variant="h4" component="h1" gutterBottom sx={titleStyles}>
          {initialValues ? "Edit Category" : "Add New Category"}
        </Typography>

        {error && (
          <Alert severity="error" sx={alertStyles}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
         
          <TextField
            fullWidth
            label="Category Name*"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            variant="outlined"
            size={isSmallScreen ? "small" : "medium"}
            sx={textFieldStyles}
          
            helperText="Slug will be auto-generated from the name"
          />

      

          {/* Icon Image Upload */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>
              Icon Image
            </Typography>
            <input
              accept="image/*"
              style={{ display: 'none' }}
              id="icon-image-upload"
              type="file"
              onChange={(e) => handleImageUpload(e, false)}
            />
            <label htmlFor="icon-image-upload">
              <Box sx={uploadAreaStyles}>
                {uploadingIcon ? (
                  <CircularProgress />
                ) : formData.image_icon ? (
                  <Box sx={imagePreviewStyles}>
                    <Card sx={{ maxWidth: 100 }}>
                      <CardMedia
                        component="img"
                        height="100"
                        image={formData.image_icon}
                        alt="Category icon"
                      />
                    </Card>
                    <IconButton 
                      sx={deleteButtonStyles} 
                      size="small"
                      onClick={(e) => {
                        e.preventDefault();
                        removeImage(false);
                      }}
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                ) : (
                  <Box>
                    <CloudUpload sx={{ fontSize: 40, color: "text.secondary", mb: 1 }} />
                    <Typography variant="body2">
                      Click to upload or drag and drop
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      SVG, PNG, JPG or GIF (max. 5MB)
                    </Typography>
                  </Box>
                )}
              </Box>
            </label>
          </Box>

          {/* Background Image Upload */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>
              Background Image
            </Typography>
            <input
              accept="image/*"
              style={{ display: 'none' }}
              id="bg-image-upload"
              type="file"
              onChange={(e) => handleImageUpload(e, true)}
            />
            <label htmlFor="bg-image-upload">
              <Box sx={uploadAreaStyles}>
                {uploadingBg ? (
                  <CircularProgress />
                ) : formData.background_image ? (
                  <Box sx={imagePreviewStyles}>
                    <Card sx={{ maxWidth: 150 }}>
                      <CardMedia
                        component="img"
                        height="100"
                        image={formData.background_image}
                        alt="Category background"
                      />
                    </Card>
                    <IconButton 
                      sx={deleteButtonStyles} 
                      size="small"
                      onClick={(e) => {
                        e.preventDefault();
                        removeImage(true);
                      }}
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                ) : (
                  <Box>
                    <CloudUpload sx={{ fontSize: 40, color: "text.secondary", mb: 1 }} />
                    <Typography variant="body2">
                      Click to upload or drag and drop
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      SVG, PNG, JPG or GIF (max. 5MB)
                    </Typography>
                  </Box>
                )}
              </Box>
            </label>
          </Box>

          <FormControlLabel
            control={
              <Switch
                checked={formData.show_at_home}
                onChange={handleToggleChange}
                name="show_at_home"
                sx={switchStyles}
              />
            }
            label="Show on Homepage"
            sx={{ mb: 2 }}
          />

          <FormControlLabel
            control={
              <Switch
                checked={formData.status}
                onChange={handleToggleChange}
                name="status"
                sx={switchStyles}
              />
            }
            label="Active Status"
            sx={{ mb: 3 }}
          />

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
              {loading ? "Saving..." : "Save Category"}
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
};

export default CategoryEditForm;