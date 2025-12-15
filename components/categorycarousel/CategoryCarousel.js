// "use client";
import React, { useEffect } from "react";

import {
  Box,
  Card,
  CardMedia,
  Typography,
  CardActionArea,
} from "@mui/material";
import { styled } from "@mui/system";
import Slider from "react-slick";
import { useDispatch, useSelector } from "react-redux";
import { fetchHomeCategories } from "@/slice/categorySlice";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";

/* Styled components */
const StyledCard = styled(Card)({
  position: "relative",
  overflow: "hidden",
  borderRadius: 16,
  boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
  transition: "transform 0.25s ease-in-out, box-shadow 0.25s ease-in-out",
  "&:hover": {
    transform: "translateY(-6px)",
    boxShadow: "0 14px 30px rgba(0,0,0,0.18)",
  },
  maxWidth: 320,
  margin: "1rem auto",
});

const CircleImage = styled(CardMedia)({
  borderRadius: "50%",
  width: 120,
  height: 120,
  margin: "18px auto 8px",
  objectFit: "cover",
  display: "block",
});

const CardCenter = styled("div")({
  textAlign: "center",
  paddingBottom: 12,
});

export default function Category() {
  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    focusOnSelect: true,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 3, slidesToScroll: 3 },
      },
      {
        breakpoint: 900,
        settings: { slidesToShow: 2, slidesToScroll: 2 },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  return (
    <Box sx={{ margin: "0 auto", width: "90%", maxWidth: "1100px", mt: 6 }}>
      category
    </Box>
  );
}
