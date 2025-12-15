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
  LinearProgress,
} from "@mui/material";
import { Delete, AddPhotoAlternate } from "@mui/icons-material";
import VideoUpload from "./VideoUpload"; // adjust path if needed
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import axios from "axios";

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
          Add New Video
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <VideoUpload onFileSelect={setVideoFile} accept="video/*" disabled={uploading} />
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Button
              variant="contained"
              sx={{
                color: "white",
                backgroundColor: "#ff9a00",
                "&:hover": { backgroundColor: "#ff9a00" },
              }}
              onClick={handleVideoUpload}
              disabled={!videoFile || uploading}
              startIcon={uploading ? <CircularProgress size={20} /> : <AddPhotoAlternate />}
            >
              {uploading ? "Uploading..." : "Upload Video"}
            </Button>

            {uploading && (
              <Box sx={{ width: 250 }}>
                <LinearProgress variant="determinate" value={uploadProgress}    sx={{  color:"yellow"  }}/>
                <Typography variant="caption" sx={{ display: "block", textAlign: "center", color:"yellow" }}>
                  {uploadProgress}% 
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4, color: "yellow" }}>
          <CircularProgress />
        </Box>
      ) : gallery.length === 0 ? (
        <Typography sx={{ color: "white" }}>No media in gallery yet</Typography>
      ) : (
        <Grid container spacing={2}>
          {gallery.map((item) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={item._id}>
              <Box sx={{ position: "relative", borderRadius: 1, overflow: "hidden" }}>
              
              
               
                 <video
                    src={item.video}
                    controls
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      borderRadius: "4px",
                    }}
                  />



                <IconButton
                  onClick={() => {
                    setItemToDelete(item._id);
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

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this item?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleDelete}
            variant="contained"
            sx={{
              color: "white",
              backgroundColor: "red",
              "&:hover": { backgroundColor: "darkred" },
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
