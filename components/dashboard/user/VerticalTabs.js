// VerticalTabs.jsx
"use client";
import React, { useEffect, useState } from "react";
import { useTheme, useMediaQuery, Box, Avatar } from "@mui/material";
import { usePathname } from "next/navigation";
import {
  StyledDivider,
  Root,
  StyledTabs,
  TabPanel,
  StyledAvatar,
} from "./styles";
import { tabItems, CustomTab } from "./TabItems";

function VerticalTabs({ children }) {

  return (
    <Box sx={{ margin: "30px auto", width: "92%", maxWidth: 1400 }}>
      <Box sx={{ textAlign: "center", mt: 2 }}>
        <Avatar
          alt="User"
          src="/images/list2.jpg"
          style={{
            width: "200px",
            margin: "auto",
            height: "200px",
            border: "5px solid #ff531a",
            borderRadius: "50%",
            marginBottom: "16px",
            marginTop: "36px",
            transition: "transform 0.2s ease-in-out",
            transform: "scale(1.1)",
          }}
        />
      </Box>

      <StyledDivider />

      <Root>
        <StyledTabs
          orientation={isMobile ? "horizontal" : "vertical"}
          variant="scrollable"
          value={value}
          onChange={handleChange}
          scrollButtons={isMobile ? "auto" : false}
        >
          {tabItems.map((item) => (
            <CustomTab
              key={item.value}
              item={item}
              selectedValue={value}
              handleChange={handleChange}
            />
          ))}
        </StyledTabs>

        <TabPanel>{children}</TabPanel>
      </Root>
    </Box>
  );
}

export default VerticalTabs;
