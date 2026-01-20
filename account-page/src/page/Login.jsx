import {
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  Toolbar,
  Card,
  Link,
} from "@mui/material";
import Frame63 from "../assets/loginsiginImages/Frame 63.png";
import Google from "../assets/loginsiginImages/Googlee.png";
import Vector from "../assets/loginsiginImages/Vector.png";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/NavBar";

function Login() {
  const navigate = useNavigate();
  return (
    <Toolbar sx={{ p: { xs: 2, md: 3 }, justifyContent: "center", bgcolor: "#F4F5F9", margin:"0%"}}>
      <Sidebar/>
      <Card
        sx={{
          borderRadius: "30px",
          mt: { xs: 4, md: "138px" },
          mx: { xs: 2, md: "80px" },
          p: { xs: 3, md: 6 },
          maxWidth: "1279px",
          width: "100%",
          mb: "5%",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: { xs: 4, md: 8 },
            justifyContent: "space-between",
            alignItems: "center",
            
          }}
        >
          {/* LEFT - LOGIN FORM */}
          <Box sx={{ width: { xs: "100%", md: "344px" }, marginLeft:"100px" }}>
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="h6"
                sx={{ fontFamily: "Lato, sans-serif", fontWeight: 700, fontSize: { xs: "22px", md: "28px" } }}
              >
                Login
              </Typography>

              <Typography sx={{ fontSize: "14px", color: "#89868D" }}>
                How do I get started lorem ipsum dolor at?
              </Typography>
            </Box>

            <Stack spacing={2}>
              <Box>
                <Typography fontSize="14px">Email</Typography>
                <TextField fullWidth size="small" placeholder="Enter your email" />
              </Box>

              <Box>
                <Typography fontSize="14px">Password</Typography>
                <TextField fullWidth size="small" type="password" />
              </Box>

              <Typography
                sx={{
                  fontSize: "14px",
                  color: "#6E39CB",
                  cursor: "pointer",
                  textAlign: "right",
                  display: "block",
                }}
                onClick = {()=> navigate("/forgotpassword")}
              >
                Forgot password?
              </Typography>

              <Button
                variant="contained"
                sx={{
                  height: 46,
                  borderRadius: 2,
                  bgcolor: "#6E39CB",
                  "&:hover": { bgcolor: "#5a2fb8" },
                }}
              >
                Sign in
              </Button>

              <Button
                variant="outlined"
                sx={{
                  height: 46,
                  borderRadius: 6,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1.5,
                  textTransform: "none",
                  borderColor: "#DBDCDE",
                  color: "black",
                }}
              >
                <img src={Google} alt="Google" style={{ width: 20, height: 20 }} />
                Sign in with Google
              </Button>

              <Button
                variant="outlined"
                sx={{
                  height: 46,
                  borderRadius: 6,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1.5,
                  textTransform: "none",
                  borderColor: "#DBDCDE",
                  color: "black",
                }}
              >
                <img src={Vector} alt="Facebook" style={{ width: 20, height: 20 }} />
                Sign in with Facebook
              </Button>
            </Stack>

            <Box sx={{ mt: 4, textAlign: "center", display: "flex", gap: 1, justifyContent: "center" }}>
              <Typography fontSize="14px" color="#89868D">
                Don’t have an account?
              </Typography>
              <Link
                sx={{
                  fontSize: "14px",
                  color: "#6E39CB",
                  fontWeight: 500,
                  cursor: "pointer",
                  textDecoration: "none",
                }}
                onClick={()=> navigate("/signup")}
              >
                Sign up
              </Link>
            </Box>
          </Box>

          {/* RIGHT - ILLUSTRATION */}
          <Box sx={{ display: { xs: "none", md: "block" }, flexShrink: 0,marginRight:"10px"}}>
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

export default Login;
