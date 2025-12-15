"use client";

import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  useMediaQuery,
  useTheme,
  CircularProgress,
  Alert,
  Switch,
  FormControlLabel,
  IconButton,
  Tooltip,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Card,
  CardMedia,
} from "@mui/material";
import { AutoFixHigh, CloudUpload, Delete } from "@mui/icons-material";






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


// Detailed category types for comprehensive directory listing
const categoryTypes = [
  "Accounting & Tax Services",
  "Banks & Credit Unions",
  "Bars & Nightlife",
  "Bookstores & Libraries",
  "Car Dealers & Rentals",
  "Coffee Shops & Cafes",
  "Contractors & Construction",
  "Dentists & Dental Care",
  "Doctors & Medical Centers",
  "Electricians & Plumbing",
  "Fitness Centers & Gyms",
  "Hotels & Accommodations",
  "Insurance Agencies",
  "Law Firms & Attorneys",
  "Marketing & Advertising",
  "Pet Services & Veterinarians",
  "Real Estate Agencies",
  "Restaurants & Catering",
  "Schools & Universities",
  "Shopping Malls & Stores",
  "Technology & Computer Repair",
  "Travel Agencies & Tours",
  "Wedding Services & Planning"
];


const CategoryForm = () => {
  
  return (
    <Box sx={formContainerStyles}>
      <Box sx={formInnerStyles}>
        <Typography variant="h4" component="h1" gutterBottom sx={titleStyles}>
          Add New Category
        </Typography>

        {(localError || error) && (
          <Alert severity="error" sx={alertStyles}>
            {localError || error}
          </Alert>
        )}

        {localSuccess && (
          <Alert severity="success" sx={alertStyles}>
            Category created successfully!
          </Alert>
        )}

        <form 
      
        
        >
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel>Category Type</InputLabel>
            <Select
        
              label="Category Type"
              size={isSmallScreen ? "small" : "medium"}
            >
              {categoryTypes.map((type) => (
                <MenuItem key={type} value={type}>
                  {type}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Category Name*"
            name="name"
         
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
                     //   image={formData.image_icon}
                        alt="Category icon"
                      />
                    </Card>
                    <IconButton 
                      sx={deleteButtonStyles} 
                      size="small"
                      // onClick={(e) => {
                      //   e.preventDefault();
                      //   removeImage(false);
                      // }}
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
                      //  image={formData.background_image}
                        alt="Category background"
                      />
                    </Card>
                    <IconButton 
                      sx={deleteButtonStyles} 
                      size="small"
                      // onClick={(e) => {
                      //   e.preventDefault();
                      //   removeImage(true);
                      // }}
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
               
                name="status"
                sx={switchStyles}
              />
            }
            label="Active Category"
            sx={{ mb: 2 }}
          />

          <FormControlLabel
            control={
              <Switch
              
                name="show_at_home"
                sx={switchStyles}
              />
            }
            label="Show on Homepage"
            sx={{ mb: 3 }}
          />

          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <Button
              fullWidth
              type="submit"
              variant="contained"
              size={isSmallScreen ? "medium" : "large"}
             // disabled={loading}
              sx={submitButtonStyles}
              // startIcon={
              //   loading ? <CircularProgress size={20} color="inherit" /> : null
              // }
            >
              loading ? "Creating..." : "Create Category"
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
};

export default CategoryForm;












//  const generateCategorySuggestion = async () => {
//     setIsGenerating(true);
//     setLocalError("");

//     try {
//       if (!categoryType) {
//         setLocalError("Please select a category type first");
//         return;
//       }

//       const prompt = `Generate 15 UNIQUE subcategory names for ${categoryType} on a buy/sell marketplace. STRICT RULES:

//       1. FORMAT: Exactly 15 options, comma-separated, NO numbering
//       2. LENGTH: 2-3 words each, under 25 characters
//       3. STYLES: Mix these approaches equally:
//          - Functional (what it is)
//          - Premium (luxury versions)
//          - Technical (specific features)
//          - Time-based (seasonal/temporal)
//       4. NEVER USE: "Basic, General, Standard, Normal, Regular"

//       INDUSTRY-SPECIFIC EXAMPLES:
//       - Electronics: "Smart Home Devices, Gaming Consoles, Camera & Photography"
//       - Vehicles: "Electric Scooters, Vintage Cars, Motorcycle Accessories"
//       - Real Estate: "Vacation Rentals, Commercial Properties, Student Housing"
//       - Fashion: "Designer Handbags, Vintage Clothing, Sports Apparel"
//       - Home & Garden: "Smart Home Systems, Outdoor Furniture, Kitchen Appliances"
//       - Sports: "Fitness Equipment, Camping Gear, Water Sports"
//       - Collectibles: "Rare Coins, Comic Books, Movie Memorabilia"
//       - Services: "Tutoring Services, Home Repair, Graphic Design"

//       Generate ONLY for ${categoryType}:`;

//       const aiResponse = await runAi(prompt);
//       const suggestions = aiResponse.split(',')
//         .map(s => s.trim().replace(/\.$/, ''))
//         .filter(s => s.length > 2 && s.length <= 25);
      
//       if (suggestions.length > 0) {
//         const randomIndex = Math.floor(Math.random() * Math.min(suggestions.length, 5));
//         setFormData(prev => ({ ...prev, name: suggestions[randomIndex] }));
//       }
//     } catch (error) {
//       console.error("AI generation error:", error);
//       setLocalError(
//         `Failed to generate suggestions. ${error.message || "Please try again."}`
//       );
//     } finally {
//       setIsGenerating(false);
//     }
//   };
