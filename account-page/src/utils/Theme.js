import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#6E39CB",
    },
    secondary: {
      main: "#F4F5F9",
    },
    text: {
      primary: "#1A1A1A",
      secondary: "#6B7280",
    },
  },

  typography: {
    fontFamily: "Inter, sans-serif",

    pageTitle: {
      fontSize: "24px",
      fontWeight: 600,
      color: "#6E39CB",
    },

    label: {
      fontSize: "14px",
      fontWeight: 400,
      color: "#6B7280",
    },
  },

  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "30px",
          boxShadow: "0px 10px 40px rgba(0,0,0,0.05)",
        },
      },
    },

    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: "12px",
            backgroundColor: "#FFFFFF",
          },
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          textTransform: "none",
          fontWeight: 600,
        },
      },
    },
  },
  
  customStyles: {
    pageContainer: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      backgroundColor: "#F4F5F9",
    },

    sectionCard: {
      width: "750px",
      padding: "24px",
    },
  },
});

export default theme;
