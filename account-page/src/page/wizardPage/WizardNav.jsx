import {Stack, InputAdornment, Paper, TextField, Typography, Box,} from "@mui/material";
import { useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import { About } from "./About";
import { Account } from "./Account";
import { Address } from "./Address";
import Sidebar from "../../components/NavBar";

export function WizardNav() {
  const [step, setStep] = useState("about");
  const steps = ["about", "account", "address"];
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
          sx={{ margin: "4px", mt: "26px" }}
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
            justifyContent: "center",
            mt: 4,
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            spacing={3}
            sx={{ width: "600px", mt: "30px", mb: "20px" }}
          >
            {/* About */}
            <Stack direction="row" alignItems="center" flex={1}>
              <Typography
                sx={{ ...navStyle("about"), fontSize: "22.78px" }}
                onClick={() => setStep("about")}
              >
                <Box sx={stepCircleStyle("about")}>1</Box>
                About
              </Typography>
              <hr style={{ width: "70px", marginLeft: "20px" }} />
            </Stack>

            {/* Account */}
            <Stack direction="row" alignItems="center" flex={1}>
              <Typography
                sx={{ ...navStyle("account"), fontSize: "22.78px" }}
                onClick={() => setStep("account")}
              >
                <Box sx={stepCircleStyle("account")}>2</Box>
                Account
              </Typography>
              <hr style={{ width: "70px", marginLeft: "20px" }} />
            </Stack>

            {/* Address */}
            <Stack direction="row" alignItems="center">
              <Typography
                sx={{ ...navStyle("address"), fontSize: "22.78px" }}
                onClick={() => setStep("address")}
              >
                <Box sx={stepCircleStyle("address")}>3</Box>
                Address
              </Typography>
            </Stack>
          </Stack>
        </Box>

        {/* Step Content */}
        <Box>
          {step === "about" && <About setStep={setStep} />}
          {step === "account" && <Account setStep={setStep} />}
          {step === "address" && <Address />}
        </Box>
      </Paper>
    </Paper>
  );
}
