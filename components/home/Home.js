"use client";

import React, { useState, useEffect } from "react";
import { Container, Grid, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { BackgroundContainer, FloatingElement } from "./BackgroundContainer";
import { TitleContainer } from "./StyledComponents";
import FormContainer from "./FormContainer";
import SearchForm from "./SearchForm";
import {
  backgroundVariants,
  containerVariants,
  itemVariants,
  floatingElementAnimations,
} from "./animationVariants";
import {
  titleStyles,
  containerStyles,
  floatingElementStyles,
} from "./componentStyles";





export default function Home() {
  // --------------------------
  // DUMMY STATES
  // --------------------------
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");

  // --------------------------
  // DUMMY STATIC DATA
  // --------------------------
  const categories = [
    { id: 1, name: "Electronics" },
    { id: 2, name: "Real Estate" },
    { id: 3, name: "Jobs" },
  ];

  const locations = [
    { id: 1, name: "Mumbai" },
    { id: 2, name: "Delhi" },
    { id: 3, name: "Bangalore" },
  ];

  // --------------------------
  // DUMMY SEARCH HANDLER
  // --------------------------
  const handleSearch = () => {
    console.log("Searching with:");
    console.log("Keyword:", keyword);
    console.log("Category:", category);
    console.log("Location:", location);
  };

  return (
    <BackgroundContainer
      variants={backgroundVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Floating animated elements */}
      <FloatingElement
        {...floatingElementAnimations.first}
        style={floatingElementStyles.first}
      />
      <FloatingElement
        {...floatingElementAnimations.second}
        style={floatingElementStyles.second}
      />
      <FloatingElement
        {...floatingElementAnimations.third}
        style={floatingElementStyles.third}
      />

      <Container maxWidth="lg" sx={containerStyles.mainContainer}>
        <Grid container spacing={4}>
          {/* LEFT SIDE TITLE */}
          <Grid item xs={12} md={6}>
            <TitleContainer>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <Typography
                    variant="h2"
                    component="h1"
                    sx={titleStyles.mainTitle}
                  >
                    Listify: Discover, Compare, and Choose
                  </Typography>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Typography
                    variant="h5"
                    component="h2"
                    sx={titleStyles.subtitle}
                  >
                    Your Ultimate Guide to Finding the Best Products, Services,
                    and Deals Online
                  </Typography>
                </motion.div>
              </motion.div>
            </TitleContainer>
          </Grid>

          {/* RIGHT SIDE SEARCH FORM */}
          <Grid item xs={12} md={6}>
            <FormContainer>
              <SearchForm
                keyword={keyword}
                setKeyword={setKeyword}
                category={category}
                setCategory={setCategory}
                location={location}
                setLocation={setLocation}
                categories={categories}
                locations={locations}
                onSearch={handleSearch}
              />
            </FormContainer>
          </Grid>
        </Grid>
      </Container>
    </BackgroundContainer>
  );
}