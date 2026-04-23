import React from "react";
import { Box, Typography, IconButton, Divider } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function Card({data}) {

  console.log(data)
  return (
    <Box
    data-id={data.id}
      sx={{
        width: 350,
        border: "1px solid #ddd",
        borderRadius: 2,
        boxShadow: 2,
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          p: 2,
          bgcolor: "#f5f5f5",
        }}
      >
        {/* Left: Title */}
        <Typography variant="h6">{data.name} by {data.brand}</Typography>

        {/* Right: Delete Icon */}
        <IconButton color="error">
          <DeleteIcon />
        </IconButton>
      </Box>

      <Divider />

      {/* Body */}
      <Box sx={{ p: 2 }}>
        <Typography variant="body1">
         {data.category}:  {data.description}
        </Typography>
      </Box>

      <Divider />

      {/* Footer */}
      <Box
        sx={{
          p: 2,
          bgcolor: "#fafafa",
          textAlign: "right",
        }}
      >
        <Typography variant="caption">Footer content</Typography>
      </Box>
    </Box>
  );
}