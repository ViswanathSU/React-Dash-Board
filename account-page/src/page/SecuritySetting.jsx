import {
  Box,
  Toolbar,
  Typography,
  TextField,
  Card,
  Stack,
  InputAdornment,
  Grid,
  Button,
  Checkbox,
  Paper,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import Sidebar from "../components/NavBar";

export default function Account() {

  return (
    <Paper sx={{ backgroundColor: "#F6F7FB", display:"flex", }}>
      <Sidebar />
      <Box
        sx={{
          minHeight: "100vh",
          p: 3,
          maxWidth: 960,
          ml: "148px",
          backgroundColor: "#F6F7FB",
        }}
      >
        {/* Header */}
        <Toolbar disableGutters sx={{ mb: 3 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ width: "100%" }}
          >
            <Typography sx={{ color: "#6E39CB", fontSize: 24, fontWeight: 600 }}>
              Account / Invoice
            </Typography>

            <TextField
              placeholder="Search anything here..."
              sx={{
                width: 320,
                "& .MuiOutlinedInput-root": {
                  height: 46,
                  borderRadius: "30px",
                },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Stack>
        </Toolbar>
        <Box>
            <Card>
                <Typography>Password</Typography>
                <Typography>The Last Pass password generator creates random 
passwords based on parameters set by you.</Typography>

<Grid container>
              <Grid item>
                <Typography>Current password</Typography>
                <TextField placeholder="Current password"></TextField>
              </Grid>
              <Grid item>
                <Typography>New password</Typography>
                <TextField placeholder="New password"></TextField>
              </Grid>
              <Grid item>
                <Typography>Confirm password</Typography>
                <TextField placeholder="Confirm password"></TextField>
              </Grid>
              <Card>
                <Typography>Rules for password</Typography>
                <Typography>To create a new password, you have to meet all of the following requirements.</Typography>
                <Typography>@ Minimum 8 character<br /></Typography>
              </Card>
</Grid>
            </Card>
            <Card></Card>
        </Box>
      </Box>
    </Paper>
  );
}
