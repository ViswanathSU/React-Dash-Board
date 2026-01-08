import {
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  Toolbar,
  Card,
  Link,
  CardContent,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

function Forgotpass() {
  const navigate = useNavigate();

  return (
    <Toolbar sx={{ justifyContent: "center", bgcolor:"#F4F5F9",}}>
      <Card sx={{ width: "730px", height: "515px", borderRadius: "30px",mt: "292px",
            justifyContent:"center",mb: "352px"}}>
        <CardContent
          sx={{
            width: "330px",
            height: "266px",
            marginTop:"124px"
            ,marginLeft:"200px"
          }}
        >
          <Box sx={{ mb: 3 }}>
            <Typography
              sx={{
                fontFamily: "Lato, sans-serif",
                fontWeight: 700,
                fontSize: "25.63px",
              }}
            >
              Forgot password?
            </Typography>

            <Typography
              sx={{
                fontFamily: "Lato, sans-serif",
                fontWeight: 400,
                fontSize: "14.22px",
                color: "#89868D",
              }}
            >
              No worries, we'll send you reset instruction.
            </Typography>
          </Box>

          <Stack spacing={1.5}>
            <Typography
              sx={{
                fontFamily: "Lato, sans-serif",
                fontWeight: 400,
                fontSize: "14.22px",
              }}
            >
              Email
            </Typography>

            <TextField
              fullWidth
              size="small"
              placeholder="Enter the Email"
            />

            <Button
              variant="contained"
              sx={{
                height: "46px",
                bgcolor: "#6E39CB",
                mt: 3,
                "&:hover": { bgcolor: "#5a2fb8" },

              }}
            >
              Reset password
            </Button>

            <Link
              sx={{
                fontFamily: "Lato, sans-serif",
                fontWeight: 500,
                fontSize: "14.22px",
                color: "#6E39CB",
                cursor: "pointer",
                textAlign: "center",
                mt: 4,
                textDecoration: "none",
              }}
              onClick={() => navigate("/login")}
            >
              Back to Login
            </Link>
          </Stack>
        </CardContent>
      </Card>
    </Toolbar>
  );
}

export default Forgotpass;
