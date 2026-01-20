import {
  Box,
  Typography,
  TextField,
  Card,
  CardContent,
  Grid,
  Stack,
  Button,
  InputAdornment,
} from "@mui/material";

import { LineChart } from "@mui/x-charts/LineChart";
import { BarChart } from "@mui/x-charts/BarChart";

import SearchIcon from "../assets/dashboard/Icons/Vector.png";
import UsersIcon from "../assets/dashboard/Icons/Users.png";
import ClicksIcon from "../assets/dashboard/Icons/Clicks.png";
import SalesIcon from "../assets/dashboard/Icons/Sales.png";
import ItemsIcon from "../assets/dashboard/Icons/Items.png";
import PaperIcon from "../assets/dashboard/Icons/Icon.png";
import IconButton from "@mui/material/IconButton";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import PurpleIcon from "../assets/dashboard/Icons/UY.png";
import GreenIcon from "../assets/dashboard/Icons/sr.png";
import RedIcon from "../assets/dashboard/Icons/sr2.png";
import Sidebar from "../components/NavBar";


export default function Dashboard() {
  return (
    <Box
      sx={{
        p:4,
        bgcolor: "#F7F8FC",
        height:"100%",
        width:"100%",
        display:"flex",
      }}
    >
        <Sidebar/>
        <Box>
            <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Typography fontSize="26px" fontWeight={700} color="#6E39CB">
          Dashboard
        </Typography>

        <TextField
          placeholder="Search anything here..."
          sx={{
            width: 330,
            "& .MuiOutlinedInput-root": {
              height: 46,
              borderRadius: 30,
              bgcolor: "#fff",
            },
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <img src={SearchIcon} width={18} />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography fontSize="18px" fontWeight={600} mb={2}>
                Active users right now
              </Typography>

              <Grid container spacing={2}>
       
                <Grid item xs={12} md={4}>
                  <Typography fontSize="64px" fontWeight={700} color="#6E39CB">
                    300
                  </Typography>

                  <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                    <img src={PaperIcon} width={18} />
                    <Typography fontSize="14px">
                      Page views per minute
                    </Typography>
                  </Stack>

                  <LineChart
                    height={70}
                    series={[
                      {
                        data: [2, 12, 3, 7, 5, 2.5],
                        curve: "natural",
                        color: "#6E39CB",
                      },
                    ]}
                    xAxis={[{ data: [1, 2, 3, 4, 5, 6], hideTooltip: true, disableTicks: true,
                        tickLabelStyle: { display: "none" } }]}
                    yAxis={[{ hideTooltip: true,disableTicks: true,
                        tickLabelStyle: { display: "none" } }]}
                    grid={{ horizontal: false, vertical: false }}
                  />

                  <Typography
                    fontSize="13px"
                    color="text.secondary"
                    mt={2}
                  >
                    Upgrade your payout method in setting
                  </Typography>
                </Grid>

                <Grid item xs={12} md={8}>
                  <BarChart
                    height={220}
                    series={[
                      {
                        data: [180, 240, 200, 260, 220, 280, 210, 250],
                        color: "#ffffff",
                        barSize: 4,
                      },
                    ]}
                    xAxis={[
                      {
                        data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon"],
                        scaleType: "band",
                        disableTicks: true,
                        tickLabelStyle: { display: "none" },
                      },
                    ]}
                    yAxis={[
                      {
                        disableTicks: true,
                        tickLabelStyle: { display: "none" },
                      },
                    ]}
                    grid={{ horizontal: false, vertical: false }}
                    sx={{
                      bgcolor: "#8B5CF6",
                      borderRadius: 2,
                      p: 2,
                    }}
                  />
                </Grid>
              </Grid>

              <Grid container spacing={2} mt={3}>
                {[
                  { label: "Users", value: "35k", icon: UsersIcon},
                  { label: "Clicks", value: "1m", icon: ClicksIcon},
                  { label: "Sales", value: "345$", icon: SalesIcon},
                  { label: "Items", value: "68", icon: ItemsIcon},
                ].map((item) => (
                  <Grid item xs={6} md={3} key={item.label}>
                    <Card sx={{ borderRadius: 2, width:"189px", height:"169px"}}>
                      <CardContent>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <img src={item.icon} width={"30px"} />
                          <Typography fontSize="16px">
                            {item.label}
                          </Typography>
                        </Stack>
                        <Typography fontSize="48px" fontWeight={700} mt={1}>
                          {item.value}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 3, mt: 3 }}>
            <CardContent>
              <Typography fontSize="18px" fontWeight={600} mb={2}>
                Sales by Age
              </Typography>

              <LineChart
                height={240}
                series={[
                  {
                    data: [15, 22, 18, 30, 26, 34, 28, 20, 25, 18],
                    curve: "natural",
                    color: "#6E39CB",
                    area: true,
                  },
                ]}
                xAxis={[
                  {
                    data: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
                  },
                ]}
                grid={{ horizontal: true, vertical: false }}
                sx={{
                  "& .MuiAreaElement-root": {
                    fillOpacity: 0.15,
                  },
                }}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Stack spacing={3}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography fontSize="16px" fontWeight={600}>
                  Your earning this month
                </Typography>

                <Typography
                  fontSize="32px"
                  fontWeight={700}
                  color="#6E39CB"
                  my={1}
                >
                  735.2$
                </Typography>

                <Typography fontSize="13px" color="text.secondary" mb={2}>
                  Update your payout method in Setting
                </Typography>

                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    borderRadius: 3,
                    bgcolor: "#6E39CB",
                    textTransform: "none",
                  }}
                >
                  Withdraw All Earnings
                </Button>
              </CardContent>
            </Card>
            <Card
      sx={{
        borderRadius: 2,
        boxShadow: "0px 4px 20px rgba(0,0,0,0.08)",
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Typography fontWeight={600} mb={2}>
          Earnings by item
        </Typography>

        <Stack spacing={2}>
          {/* Item 1 */}
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box
                component="img"
                src={PurpleIcon}
                alt=""
                sx={{ width: 32, height: 32 }}
              />
              <Box>
                <Typography fontWeight={500}>Bento 3D Kit</Typography>
                <Typography variant="body2" color="text.secondary">
                  Illustration
                </Typography>
              </Box>
            </Stack>
            <IconButton size="small">
              <ChevronRightIcon />
            </IconButton>
          </Stack>

          {/* Item 2 */}
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box
                component="img"
                src={GreenIcon}
                alt=""
                sx={{ width: 32, height: 32 }}
              />
              <Box>
                <Typography fontWeight={500}>Bento 3D Kit</Typography>
                <Typography variant="body2" color="text.secondary">
                  Coded Template
                </Typography>
              </Box>
            </Stack>
            <IconButton size="small">
              <ChevronRightIcon />
            </IconButton>
          </Stack>

          {/* Item 3 */}
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box
                component="img"
                src={RedIcon}
                alt=""
                sx={{ width: 32, height: 32 }}
              />
              <Box>
                <Typography fontWeight={500}>Bento 3D Kit</Typography>
                <Typography variant="body2" color="text.secondary">
                  Illustration
                </Typography>
              </Box>
            </Stack>
            <IconButton size="small">
              <ChevronRightIcon />
            </IconButton>
          </Stack>
        </Stack>
      </CardContent>
    </Card>

            <Card sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography fontSize="16px" fontWeight={600} mb={2}>
                  Impression
                </Typography>

                <BarChart
                  height={160}
                  series={[
                    {
                      data: [22, 6, 18, 9],
                      color: "#6E39CB",
                    },
                  ]}
                  xAxis={[
                    {
                      data: ["Mon", "Tue", "Wed", "Thu"],
                      scaleType: "band",
                    },
                  ]}
                  yAxis={[
                    {
                      disableTicks: true,
                    },
                  ]}
                  grid={{ horizontal: false, vertical: false }}
                />
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
        </Box>
      
    </Box>
  );
}
