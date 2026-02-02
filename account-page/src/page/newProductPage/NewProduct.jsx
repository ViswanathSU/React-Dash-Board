
import {
  Stack,
  InputAdornment,
  Paper,
  TextField,
  Typography,
  Box,
} from "@mui/material";
import { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import Sidebar from "../../components/NavBar";
import { ProductInfo } from "./ProductInfo";
import { Pricing } from "./Pricing";
import { Social } from "./Social";
import { Media } from "./Media";

export function NewProd() {
  const [step, setStep] = useState("ProductInfo");

  const steps = ["ProductInfo", "Media", "Social", "Pricing"];

  const isStepCompleted = (key) =>
    steps.indexOf(key) <= steps.indexOf(step);


  const navStyle = (key) => ({
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontWeight: isStepCompleted(key) ? 700 : 400,
    color: isStepCompleted(key) ? "#6E39CB" : "#89868D",
    paddingBottom: "6px",
  });

  const stepCircleStyle = (key) => ({
    bgcolor: isStepCompleted(key) ? "#6E39CB" : "#DAD7E2",
    color: isStepCompleted(key) ? "#fff" : "#89868D",
    borderRadius: "50%",
    minWidth: 26,
    height: 26,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 600,
  });

  return (
    <Paper sx={{ width: "100%", display: "flex" }}>
      <Sidebar />

      <Paper
        sx={{
          height: "1000px",
          width: "100%",
          bgcolor: "#F4F5F9",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          sx={{ marginLeft: "15px", mt: "26px" }}
        >
          <Typography sx={{ color: "#6E39CB", fontSize: 24, fontWeight: 600 }}>
            Wizard
          </Typography>

          <TextField
            placeholder="Search anything here..."
            sx={{
              width: 320,
              ml: "200px",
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
        <Box
          sx={{
            width: "100%",
            display: "flex",
            ml:"230px",
            mt: 4,
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            spacing={3}
            sx={{ width: "600px", mt: "30px", mb: "20px" }}
          >
            {/* ProductInfo */}
            <Stack direction="row" alignItems="center" flex={1}>
              <Typography
                sx={{ ...navStyle("ProductInfo"), fontSize: "22.78px" }}
                onClick={() => setStep("ProductInfo")}
              >
                <Box sx={stepCircleStyle("ProductInfo")}>1</Box>
                ProductInfo
              </Typography>
              <hr style={{ width: "70px", marginLeft: "20px" }} />
            </Stack>

            {/* Media */}
            <Stack direction="row" alignItems="center" flex={1}>
              <Typography
                sx={{ ...navStyle("Media"), fontSize: "22.78px" }}
                onClick={() => setStep("Media")}
              >
                <Box sx={stepCircleStyle("Media")}>2</Box>
                Media
              </Typography>
              <hr style={{ width: "70px", marginLeft: "20px" }} />
            </Stack>

            {/* Social */}
            <Stack direction="row" alignItems="center">
              <Typography
                sx={{ ...navStyle("Social"), fontSize: "22.78px" }}
                onClick={() => setStep("Social")}
              >
                <Box sx={stepCircleStyle("Social")}>3</Box>
                Social
              </Typography>
              <hr style={{ width: "70px", marginLeft: "20px" }} />
            </Stack>
              
            <Stack direction="row" alignItems="center">
              <Typography
                sx={{ ...navStyle("Pricing"), fontSize: "22.78px" }}
                onClick={() => setStep("Pricing")}
              >
                <Box sx={stepCircleStyle("Pricing")}>4</Box>
                Pricing
              </Typography>
            </Stack>
          </Stack>
        </Box>

        {/* Step Content */}
        <Box>
          {step === "ProductInfo" && <ProductInfo setStep={setStep} />}
          {step === "Media" && <Media setStep={setStep} />}
          {step === "Social" && <Social setStep={setStep} />}
          {step === "Pricing" && <Pricing setStep={setStep}/>}
        </Box>
      </Paper>
    </Paper>
  );
}
