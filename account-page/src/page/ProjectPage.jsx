import {
  Paper,
  Card,
  CardContent,
  Stack,
  Typography,
  InputAdornment,
  Box,
  TextField,
  Button,
  Grid,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import SearchIcon from "@mui/icons-material/Search";
import Sidebar from "../components/NavBar";

export function Project() {
  return (
    <Paper sx={{ bgcolor: "#F4F5F9", minHeight: "100vh", display: "flex" }}>
      <Sidebar />

      {/* Main Content */}
      <Box
        flex={1}
        display="flex"
        justifyContent="center"
        p={4}
      >
        <Stack spacing={3} width="100%" maxWidth={750}>
          {/* Header */}
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography sx={{ color: "#6E39CB", fontSize: 24, fontWeight: 600 }}>
                Project / New Project
              </Typography>
              <Typography>Create new project</Typography>
            </Box>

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

          {/* Card */}
          <Card sx={{width:"720px", height:"695px"}}>
            <CardContent>
              <Stack spacing={3}>
                {/* Title */}
                <Box>
                  <Typography fontWeight={500} fontSize={20}>
                    New project
                  </Typography>
                  <Typography fontSize={13} color="#89868D">
                    Create new project
                  </Typography>
                </Box>

                {/* Form */}
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Typography>Project Name</Typography>
                    <TextField fullWidth sx={{ bgcolor: "#DBDCDE", width:"330px" }} />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Typography>Project Title</Typography>
                    <TextField fullWidth sx={{ bgcolor: "#DBDCDE", width:"330px" }} />
                  </Grid>

                  <Grid item xs={12}>
                    <Typography>Project Tags</Typography>
                    <TextField
                      fullWidth
                      placeholder="Choice 1"
                      sx={{ bgcolor: "#DBDCDE",width:"330px", marginRight:"20px" }}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Typography>Start Date</Typography>
                    <TextField
                      fullWidth
                      placeholder="Please select start date"
                      sx={{ bgcolor: "#DBDCDE", width:"330px"}}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Typography>End Date</Typography>
                    <TextField
                      fullWidth
                      placeholder="Please select end date"
                      sx={{ bgcolor: "#DBDCDE",width:"330px" }}
                    />
                  </Grid>
                </Grid>

                {/* Upload Section */}
                <Card sx={{ bgcolor: "#DBDCDE", borderRadius: 2 }}>
                  <CardContent>
                    <Typography mb={2}>Starting File</Typography>

                    <Box
                      sx={{
                        border: "2px dashed #aaa",
                        borderRadius: 2,
                        height: 140,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "#DBDCDE",
                      }}
                    >
                      <CloudUploadIcon sx={{ mb: 1 }} />
                      <Typography fontWeight={600}>Click to upload</Typography>
                      <Typography color="text.secondary" fontSize={13}>
                        or drag and drop SVG, PNG, JPG or GIF (max. 800x400px)
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>

                {/* Buttons */}
                <Stack direction="row" justifyContent="flex-end" spacing={2}>
                  <Button
                    variant="outlined"
                    sx={{
                      borderRadius: 1,
                      width: 100,
                      height: 32,
                      fontSize: 12,
                      textTransform: "none",
                      color: "#6E39CB",
                      borderColor: "#6E39CB",
                    }}
                  >
                    Cancel
                  </Button>

                  <Button
                    variant="contained"
                    sx={{
                      bgcolor: "#6E39CB",
                      borderRadius: 1,
                      width: 120,
                      height: 32,
                      fontSize: 12,
                      textTransform: "none",
                    }}
                  >
                    Create project
                  </Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Box>
    </Paper>
  );
}
