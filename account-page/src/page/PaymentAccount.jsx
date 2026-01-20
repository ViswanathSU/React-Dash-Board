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
import { useState } from "react";
import Paypal from '../assets/paypal.png';
import Visa from '../assets/visa.png';
import { AddBoxRounded } from "@mui/icons-material";

export default function Account() {
  const [method, setMethod] = useState("visa");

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

        {/* Payment Details */}
        <Typography sx={{ fontWeight: 600, mb: 2 }}>Payment Details</Typography>

        <Card sx={{ p: 2, mb: 2, borderRadius: 2 }}>
          <Typography fontWeight={500}>Contact</Typography>
        </Card>

        {/* Payment Card */}
        <Card sx={{ p: 3, borderRadius: 2}}>
          <Typography fontWeight={600} mb={2}>
            Payment
          </Typography>

          <Typography fontSize={14} mb={1}>
            Payment method
          </Typography>

          {/* Payment Methods */}
          <Stack direction="row" spacing={2} mb={3}>
            <Card
              sx={{
                p: 2,
                width: 180,
                border: method === "visa" ? "2px solid #6E39CB" : "1px solid #ccc",
                borderRadius: 2,
                cursor: "pointer",
              }}
              onClick={() => setMethod("visa")}
            >
              <Stack direction="row" spacing={1} alignItems="center" justifyContent={"space-between"}>
                <Checkbox checked={method === "visa"} />
                <Box>
                  <Typography fontWeight={500}>347809</Typography>
                  <Typography fontSize={12} color="text.secondary">
                    Visa · Edit
                  </Typography>
                </Box>
                <img src={Visa} alt="Visa logo"></img>
              </Stack>
            </Card>

            <Card
              sx={{
                p: 2,
                width: 180,
                border: method === "paypal" ? "2px solid #6E39CB" : "1px solid #ccc",
                borderRadius: 2,
                cursor: "pointer",
              }}
              onClick={() => setMethod("paypal")}
            >
              <Stack direction="row" spacing={1} alignItems="center" justifyContent={"space-between"}>
                <Checkbox checked={method === "paypal"} />
                <Box>
                  <Typography fontWeight={500}>347809</Typography>
                  <Typography fontSize={12} color="text.secondary">
                    PayPal · Edit
                  </Typography>
                </Box>
                <img src={Paypal} alt="Paypal logo"></img>
              </Stack>
            </Card>

            <Card
              sx={{
                p: 2,width: 120,borderRadius: 2,display: "flex",flexDirection:"column",alignItems: "center",justifyContent: "center",
              }}
            >
              <AddBoxRounded sx={{color:"#6E39CB", cursor:"pointer"}}/>
              <Typography>Add users</Typography>
            </Card>
          </Stack>
          


          {/* Form */}
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} sx={{marginRight:"500px"}}>
              <Typography fontSize={13} mb={0.5}>
                Card holder name
              </Typography>
              <TextField fullWidth placeholder="John Walden" sx={{width:"330px", height:"46px", borderRadius:"8px"}}/>
            </Grid>

            <Grid item xs={12} sm={6} sx={{marginRight:"500px"}}>
              <Typography fontSize={13} mb={0.5}>
                Billing address
              </Typography>
              <TextField fullWidth placeholder="Germany" sx={{width:"330px", height:"46px", borderRadius:"8px"}}/>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography fontSize={13} mb={0.5}>
                Zip code
              </Typography>
              <TextField fullWidth placeholder="6789123" sx={{width:"330px", height:"46px", borderRadius:"8px"}}/>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography fontSize={13} mb={0.5}>
                City
              </Typography>
              <TextField fullWidth placeholder="Berlin" sx={{width:"330px", height:"46px", borderRadius:"8px"}}/>
            </Grid>
          </Grid>

          {/* Invoice */}
          <Stack direction="row" alignItems="center" mt={2}>
            <Checkbox defaultChecked />
            <Typography fontSize={14}>Invoice Address</Typography>
          </Stack>

          {/* Button */}
          <Button
            fullWidth
            sx={{mt: 3,height: 44,backgroundColor: "#6E39CB",color: "#fff",borderRadius: 1,textTransform: "none",
              "&:hover": {
                backgroundColor: "#5a2fb8",
              },
            }}
          >
            Pay $67.00
          </Button>
        </Card>
      </Box>
    </Paper>
  );
}
