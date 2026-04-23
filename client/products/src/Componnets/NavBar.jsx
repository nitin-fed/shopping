import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";
import ListIcon from "@mui/icons-material/List";

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Product App
        </Typography>

        <Button color="inherit" component={Link} to="/add">
           <AddIcon />  
        </Button>

        <Button color="inherit" component={Link} to="/view">
         <ListIcon />  
        </Button>
      </Toolbar>
    </AppBar>
  );
}