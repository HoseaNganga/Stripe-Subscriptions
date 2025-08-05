import React from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

interface GlobalSpinnerProps {
  size?: number;
  color?:
    | "primary"
    | "secondary"
    | "inherit"
    | "success"
    | "error"
    | "info"
    | "warning";
  centered?: boolean;
}

const GlobalSpinner: React.FC<GlobalSpinnerProps> = ({
  size = 30,
  color = "primary",
  centered = false,
}) => {
  if (centered) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          width: "100%",
        }}
      >
        <CircularProgress size={size} color={color} />
      </Box>
    );
  }

  return <CircularProgress size={size} color={color} />;
};

export default GlobalSpinner;
