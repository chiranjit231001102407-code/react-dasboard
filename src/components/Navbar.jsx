
import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box
} from "@mui/material";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <ShoppingCartIcon sx={{ mr: 2 }} />

        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Order Management Dashboard
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
