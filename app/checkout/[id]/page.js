

"use client";

import React, { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  CircularProgress,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { motion } from "framer-motion";
import { HighlightOff, CheckCircle, Star } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";

import { useParams, useRouter } from "next/navigation";
import { fetchCheckOutPackageById } from "@/slice/packageSlice";
import Top from "@/components/topimage/Top";

import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
// Import all styles from separate file
import {
  containerSx,
  bgCircle1Sx,
  bgCircle2Sx,
  containerInnerSx,
  gridSx,
  cardBaseSx,
  cardContentSx,
  titleTextSx,
  priceTextSx,
  periodTextSx,
  featuresBoxSx,
  featureRowSx,
  badgeSx,
  primaryButtonSx,
  paymentCardSx,
  paymentTitleSx,
  paymentButtonsContainerSx,
  paymentButtonSx,
  noteTextSx,
  detailsCardSx,
  detailsHeaderSx,
  sectionTitleSx,
  featureTextSx,
  notIncludedTextSx,
  cardVariants,
  paymentButtonHover,
  paymentButtonTransition,
} from "./checkoutStyles";

export default function CheckoutPage() {
 
  return (
    <>
      <Top />

      <Box sx={containerSx}>
        <motion.div
          style={bgCircle1Sx}
          animate={{ scale: [1, 1.1, 1], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          style={bgCircle2Sx}
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.15, 0.3] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            delay: 1,
            ease: "easeInOut",
          }}
        />

        <Container maxWidth="lg" sx={containerInnerSx}>
          <Grid container spacing={4} sx={gridSx}>
            {/* LEFT: Payment Methods or Free Package Activation */}
            <Grid item xs={12} md={5}>
              <motion.div
                variants={cardVariants}
                initial="hidden"
                animate="visible"
              >
                <Card sx={paymentCardSx}>
                  <CardContent sx={{ ...cardContentSx, p: 0 }}>
                    <Typography variant="h5" sx={paymentTitleSx}>
                      {isFreePackage ? "Activate Free Package" : "Choose Payment Method"}
                    </Typography>

                    <Box sx={paymentButtonsContainerSx}>
                      {isFreePackage ? (
                        // Free package activation button
                        <motion.div
                          whileHover={paymentButtonHover}
                          transition={paymentButtonTransition}
                        >
                          <Button
                            onClick={handleTryFree}
                            fullWidth
                            sx={paymentButtonSx}
                            disabled={freePackageLoading}
                          >
                            {freePackageLoading ? (
                              <CircularProgress size={24} />
                            ) : (
                              "Try Free Package"
                            )}
                          </Button>
                        </motion.div>
                      ) : (
                        // Payment gateway buttons for paid packages
                        paymentGateways.map((gateway, i) => (
                          <motion.div
                            key={i}
                            whileHover={paymentButtonHover}
                            transition={paymentButtonTransition}
                          >
                            <Button
                              onClick={gateway.onClick}
                              fullWidth
                              sx={paymentButtonSx}
                            >
                              {gateway.name}
                            </Button>
                          </motion.div>
                        ))
                      )}
                    </Box>

                    <Typography variant="body2" sx={noteTextSx}>
                      {isFreePackage 
                        ? "Get instant access to all free features with no payment required."
                        : "Note: Payment options shown depend on your account's settings."
                      }
                    </Typography>

                    <Box sx={{ textAlign: "center" }}>
                      <Button
                        variant="contained"
                        sx={primaryButtonSx}
                        onClick={() => router.push("/package")}
                      >
                        Back to Plans
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>

            {/* RIGHT: Package Details */}
            <Grid item xs={12} md={7}>
              <motion.div
                variants={cardVariants}
                initial="hidden"
                animate="visible"
              >
                <Card sx={detailsCardSx}>
                  <CardContent sx={cardContentSx}>
                    <Box sx={detailsHeaderSx}>
                      <Typography variant="h4" sx={titleTextSx}>
                       {packageData.name}
                      </Typography>
                      {packageData.recommended && (
                        <Box
                          sx={badgeSx(
                            "linear-gradient(135deg, #ff9a00,#ff6a00)"
                          )}
                        >
                          <Star sx={{ mr: 0.5 }} /> Recommended
                        </Box>
                      )}
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "baseline",
                        justifyContent: "center",
                        mb: 2,
                      }}
                    >
                      <Typography
                        sx={priceTextSx({
                          buttonColor:
                            "linear-gradient(135deg,#ff9a00,#ff6a00)",
                        })}
                        variant="h2"
                      >
                        {packageData.price === 0
                          ? "Free"
                          : `₹${packageData.price}`}
                      </Typography>
                      <Typography sx={periodTextSx}>
                        {packageData.number_of_days > 0
                          ? `/ ${packageData.number_of_days} days`
                          : ""}
                      </Typography>
                    </Box>

                    <Box sx={featuresBoxSx}>
                      <Typography variant="h6" sx={sectionTitleSx}>
                        Package details:
                      </Typography>

                      {featuresList.length ? (
                        featuresList.map((f, i) => (
                          <Box key={i} sx={{ mb: 1 }}>
                            <Box sx={featureRowSx}>
                              <CheckCircle sx={{ color: "#4caf50", mr: 1.5 }} />
                              <Typography variant="body1" sx={featureTextSx}>
                                {f}
                              </Typography>
                            </Box>
                          </Box>
                        ))
                      ) : (
                        <Typography variant="body2" sx={notIncludedTextSx}>
                          No details available for this package.
                        </Typography>
                      )}
                    </Box>

                    <Box sx={{ my: 3 }}>
                      <Typography variant="h6" sx={sectionTitleSx}>
                        Not Included:
                      </Typography>
                      {notIncludedItems.map((item, idx) => (
                        <Box key={idx} sx={{ mb: 1 }}>
                          <Box sx={{ display: "flex", alignItems: "center" }}>
                            <HighlightOff sx={{ color: "#f44336", mr: 1.5 }} />
                            <Typography variant="body2" sx={notIncludedTextSx}>
                              {item}
                            </Typography>
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}
