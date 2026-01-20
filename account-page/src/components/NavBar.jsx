import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Box,
  Typography,
  Avatar,
  Divider,
} from "@mui/material";

import {
  Home,
  ExpandLess,
  ExpandMore,
  Description,
  Apps,
  ShoppingBag,
  Lock,
  Dashboard,
  BarChart,
} from "@mui/icons-material";

import Logo from "./logo.png";

const drawerWidth = 218;

export default function Sidebar() {
  const [openMenu, setOpenMenu] = useState("home");
  const [activeItem, setActiveItem] = useState("dashboard");

  const menuStyle = (key) => ({
    bgcolor: activeItem === key ? "#ede7f6" : "transparent",
    borderRadius: 2,
    mb: 0.5,
    "&:hover": {
      bgcolor: "#f3e5f5",
    },
  });

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: "218px",
        height:"1200px",
        [`& .MuiDrawer-paper`]: {
          width: "218px",
          backgroundColor: "#ffffff",
          borderRight: "1px solid #eee",
        },
      }}
    >
      {/* Logo */}
      <Box sx={{ textAlign: "center", py: 4 }}>
        <img
          src={Logo}
          alt="Logo"
          style={{
            height: "54px",
            objectFit: "contain",
          }}
        />
      </Box>

      {/* Menu */}
      <List sx={{ px: 1 }}>

        {/* HOME */}
        <ListItemButton
          onClick={() => setOpenMenu(openMenu === "home" ? "" : "home")}
          sx={menuStyle("home")}
        >
          <ListItemIcon><Home/></ListItemIcon>
          <ListItemText primary="Home"  sx={{height:"17px", width:"38px"}}/>
          {openMenu === "home" ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        <Collapse in={openMenu === "home"} unmountOnExit>
          <List disablePadding>
            <ListItemButton
              sx={{ pl: 6 }}
              selected={activeItem === "dashboard"}
              onClick={() => setActiveItem("dashboard")}
            >
              <ListItemIcon><Dashboard fontSize="small" /></ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>

            <ListItemButton
              sx={{ pl: 6 }}
              selected={activeItem === "analytics"}
              onClick={() => setActiveItem("analytics")}
            >
              <ListItemIcon><BarChart fontSize="small" /></ListItemIcon>
              <ListItemText primary="Analytics" />
            </ListItemButton>
          </List>
        </Collapse>

        {/* PAGES */}
        <ListItemButton
          onClick={() => setOpenMenu(openMenu === "pages" ? "" : "pages")}
          sx={menuStyle("pages")}
        >
          <ListItemIcon><Description /></ListItemIcon>
          <ListItemText primary="Pages" />
          {openMenu === "pages" ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        {/* APPLICATIONS */}
        <ListItemButton
          onClick={() => setOpenMenu(openMenu === "apps" ? "" : "apps")}
          sx={menuStyle("apps")}
        >
          <ListItemIcon><Apps /></ListItemIcon>
          <ListItemText primary="Applications" />
          {openMenu === "apps" ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        {/* E-COMMERCE */}
        <ListItemButton
          onClick={() => setOpenMenu(openMenu === "ecommerce" ? "" : "ecommerce")}
          sx={menuStyle("ecommerce")}
        >
          <ListItemIcon><ShoppingBag /></ListItemIcon>
          <ListItemText primary="E-commerce" />
          {openMenu === "ecommerce" ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        {/* AUTHENTICATION */}
        <ListItemButton
          onClick={() => setOpenMenu(openMenu === "auth" ? "" : "auth")}
          sx={menuStyle("auth")}
        >
          <ListItemIcon><Lock /></ListItemIcon>
          <ListItemText primary="Authentication" />
          {openMenu === "auth" ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
      </List>

      {/* Bottom User Card */}
      <Box sx={{ mt: "auto", p: 2 }}>
        <Divider sx={{ mb: 2 }} />
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Avatar src="https://i.pravatar.cc/300" />
          <Box>
            <Typography fontWeight={600} fontSize={14}>
              Anita Cruz
            </Typography>
            <Typography fontSize={12} color="text.secondary">
              anita@commerce.com
            </Typography>
          </Box>
        </Box>
      </Box>
    </Drawer>
  );
}
