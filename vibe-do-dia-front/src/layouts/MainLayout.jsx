import { Box } from "@mui/material";

export default function MainLayout({ children }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#0e1336",
      }}
    >
      {children}
    </Box>
  );
}
