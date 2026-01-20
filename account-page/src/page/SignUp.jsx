import {
  Toolbar,
  Card,
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  InputAdornment,
  Link,
} from "@mui/material";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import Frame63 from "../assets/loginsiginImages/Frame 63.png";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const navigate = useNavigate();
  return (
    <Toolbar sx={{ p: { xs: 2, md: 3 }, justifyContent: "center", bgcolor:"#F4F5F9"}}>
      <Card
        sx={{
          borderRadius: "30px",
          mt: { xs: 4, md: "138px" },
          mx: { xs: 2, md: "80px" },
          p: { xs: 3, md: 6 },
          maxWidth: "1279px",
          width: "100%",
          marginBottom:"5%"
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: { xs: 4, md: 8 },
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* LEFT - SIGNUP FORM */}
          <Box
            sx={{
              width: { xs: "100%", md: "344px" },
              margin:"100px" }}
          >
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "Lato, sans-serif",
                  fontWeight: 700,
                  fontSize: { xs: "22px", md: "28px" },
                }}
                onClick={() => navigate("/login")}
              >
                Sign up
              </Typography>

              <Typography sx={{ fontSize: "12.64px", color: "#89868D" }}>
                Start your 30-day free trial.
              </Typography>
            </Box>

            <Stack spacing={2}>
              <TextField size="small" placeholder="Full Name" />
              <TextField size="small" placeholder="Email" />
              <TextField
                size="small"
                type="password"
                placeholder="Password"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <VisibilityOffIcon />
                    </InputAdornment>
                  ),
                }}
              />

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 0.5,
                }}
              >
                <Typography fontSize="12.64px">
                  You are agreeing to the
                </Typography>
                <Link
                  sx={{
                    fontSize: "12.64px",
                    color: "#6E39CB",
                    fontWeight: 500,
                    textDecoration: "none",
                  }}
                  href="#"
                >
                  Terms of Service
                </Link>
                <Typography fontSize="12.64px">and</Typography>
                <Link
                  sx={{
                    fontSize: "12.64px",
                    color: "#6E39CB",
                    fontWeight: 500,
                    textDecoration: "none",
                  }}
                  href="#"
                >
                  Privacy Policy
                </Link>
              </Box>

              <Button
                variant="contained"
                sx={{
                  height: "46px",
                  borderRadius: 2,
                  bgcolor: "#6E39CB",
                  "&:hover": { bgcolor: "#5a2fb8" },
                }}
              >
                Get started
              </Button>

<Box sx={{ display: "flex", gap: 0.5 }}>
  <Typography fontSize="12.64px">Already a member?</Typography>
  <Link
    sx={{
      fontSize: "14px",
      color: "#6E39CB",
      fontWeight: 500,
      cursor: "pointer",
      textDecoration: "none",
    }}
    onClick={() => navigate("/login")}
  >
    Sign in
  </Link>
</Box>
            </Stack>
          </Box>

          {/* RIGHT - ILLUSTRATION */}
          <Box
            sx={{
              display: { xs: "none", md: "block" },
              flexShrink: 0,
            }}
          >
            <img
              src={Frame63}
              alt="Login illustration"
              style={{
                maxWidth: "100%",
                height: "auto",
                borderRadius: "15px",
              }}
            />
          </Box>
        </Box>
      </Card>
    </Toolbar>
  );
}

export default SignUp;
