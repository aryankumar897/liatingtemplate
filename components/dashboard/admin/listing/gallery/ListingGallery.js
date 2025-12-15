// components/dashboard/admin/product/gallery/ProductGallery.jsx
"use client";
import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  Grid,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Delete, AddPhotoAlternate } from "@mui/icons-material";
import ImageUpload from "./ImageUpload";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";

const ProductGallery = () => {
  

  


  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h5">Product Gallery</Typography>
        <Button
          variant="contained"
           sx={{
            color: "white",
            backgroundColor: "#ff9a00",
            "&:hover": { backgroundColor: "#ff9a00" },
          }}
          onClick={() => router.push(`/dashboard/admin/listing/edit/${id}`)}
        >
          Back to Listing
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ mb: 4 }}>
        <Typography variant="subtitle1" sx={{ mb: 2 }}>
          Add New Image
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <ImageUpload
            onFileSelect={setImageFile}
            accept="image/*"
            disabled={uploading}
          />
          <Button
            variant="contained"
           sx={{
            color: "white",
            backgroundColor: "#ff9a00",
            "&:hover": { backgroundColor: "#ff9a00" },
          }}
            onClick={handleImageUpload}
            disabled={!imageFile || uploading}
            startIcon={uploading ? <CircularProgress size={40}       /> : <AddPhotoAlternate />}
          >
            {uploading ? "Uploading..." : "Upload"}
          </Button>
        </Box>
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 , color:"yellow"}}>
          <CircularProgress />
        </Box>
      ) : gallery.length === 0 ? (
        <Typography    sx={{ color:"white"}}     >No images in gallery yet</Typography>
      ) : (
        <Grid container spacing={2}>
          {gallery.map((item) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={item._id}>
              <Box sx={{ position: "relative", borderRadius: 1, overflow: "hidden" }}>
                <img
                  src={item.image}
                  alt={`Listing gallery ${item._id}`}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "4px",
                     borderColor: "rgba(236, 221, 9, 1)",
                  }}
                />
                <IconButton
                  onClick={() => {
                    setImageToDelete(item._id);
                    setDeleteDialogOpen(true);
                  }}
                  sx={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    backgroundColor: "rgba(0,0,0,0.5)",
                    color: "red",
                    "&:hover": {
                      backgroundColor: "rgba(0,0,0,0.7)",
                    },
                  }}
                >
                  <Delete />
                </IconButton>
              </Box>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this image?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleDeleteImage}
            
            variant="contained"
            sx={{
              color:"red"
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProductGallery;