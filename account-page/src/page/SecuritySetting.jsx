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
  List,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import Sidebar from "../components/NavBar";
import MoreVertIcon from '@mui/icons-material/MoreVert';

export default function SecuritySet() {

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
          <Typography sx={{fontSize:"25.63px", fontWeight:700, fontStyle:"Bold",marginBottom:"50px"}}>Security Setting</Typography>
        
        <Box sx={{display:"flex"}}>
            <Card sx={{width:"850px", height:"742px",borderRadius:"8px",}}>
                <Box sx={{marginLeft:"20px", marginTop:"30px", width:"280px", height:"67px"}}><Typography variant="h3" sx={{fontSize:"22.78px", fontStyle:"Bold", marginLeft:"20px", marginTop:"20px"}}>Password</Typography>
                <Typography sx={{fontSize:"12.64px", fontStyle:"Regular",fontWeight:400, marginLeft:"20px", marginBottom:"20px", marginTop:"12px", color:"#89868D"}}>The Last Pass password generator creates random 
passwords based on parameters set by you.</Typography>

<Grid container>
              <Grid item sx={{marginRight:"100px", marginLeft:"20px", marginBottom:"18px"}}>
                <Typography sx={{fontSize:"16px", fontWeight:500, fontStyle:"Medium",marginBottom:"12px"}}>Current password</Typography>
                <TextField placeholder="Current password" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
              </Grid>
              <Grid item sx={{marginRight:"100px", marginLeft:"20px" , marginBottom:"18px"}}>
                <Typography sx={{fontSize:"16px", fontWeight:500, fontStyle:"Medium",marginBottom:"12px"}}>New password</Typography>
                <TextField placeholder="New password" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
              </Grid>
              <Grid item sx={{marginRight:"200px", marginLeft:"20px", marginBottom:"18px"}}>
                <Typography sx={{fontSize:"16px", fontWeight:500, fontStyle:"Medium",marginBottom:"12px"}}>Confirm password</Typography>
                <TextField placeholder="Confirm password" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
              </Grid>
              <Paper sx={{width:"330px", height:"230px", borderRadius:"8px", bgcolor:"#F6F7FB", marginLeft:"20px", marginTop:"20px"}}>
                <Typography sx={{fontSize:"16px", fontWeight:500, fontStyle:"Medium", marginLeft:"20px", marginTop:"20px"}}>Rules for password</Typography>
                <Typography sx={{fontSize:"12.64px", fontStyle:"Regular", fontWeight:400, color:"#89868D", marginLeft:"20px", marginTop:"12px"}}>To create a new password, you have to meet all of the following requirements.</Typography>
                <li style={{fontSize:"10px", fontStyle:"Regular", fontWeight:400, color:"#89868D", marginLeft:"20px", marginTop:"10px"}}>Minimum 8 character</li>
                <li style={{fontSize:"10px", fontStyle:"Regular", fontWeight:400, color:"#89868D", marginLeft:"20px", marginTop:"10px"}}>At least one special character</li>
                <li style={{fontSize:"10px", fontStyle:"Regular", fontWeight:400, color:"#89868D", marginLeft:"20px", marginTop:"10px"}}>At least one number</li>
                <li style={{fontSize:"10px", fontStyle:"Regular", fontWeight:400, color:"#89868D", marginLeft:"20px", marginTop:"10px"}}>Can”t be the same as a previous</li>
              </Paper>
</Grid>
</Box>
            </Card>
            <Card sx={{marginLeft:"20px"}}>
              <Box>
                <Typography variant="h3" sx={{fontSize:"22.78px", fontStyle:"Bold", marginLeft:"20px", marginTop:"20px"}}>Devices</Typography>
                <Typography sx={{fontSize:"12.64px", fontStyle:"Regular", marginLeft:"20px", marginBottom:"20px", marginTop:"12px"}}>The Last Pass password generator creates random 
passwords based on parameters set by you.</Typography>
                <Button variant="contained" sx={{width:"180px", height:"32px", borderRadius:"4px", bgcolor:"#6E39CB", textTransform:"none", fontSize:"12.64px", fontWeight:400, marginLeft:"20px"}}>Sign out from all devices</Button>
              </Box>
              <Divider sx={{margin:"12px"}}></Divider>
              <Box sx={{display:"flex", justifyContent:"space-between", margin:"20px"}}>
                <Box>
                  <Typography sx={{fontSize:"16px", fontStyle:"Medium", fontWeight:500}}>iPhone 11</Typography>
                  <Typography sx={{fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>London, UK-Oct12 at 2:30AM</Typography>
                </Box>
                <MoreVertIcon/>
              </Box>
              <Box sx={{display:"flex", justifyContent:"space-between", margin:"20px"}}>
                <Box>
                  <Typography sx={{fontSize:"16px", fontStyle:"Medium", fontWeight:500}}>Galaxy 18</Typography>
                  <Typography sx={{fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Berlain, Nov23 at 2:30PM</Typography>
                </Box>
                <MoreVertIcon/>
              </Box>
              <Box sx={{display:"flex", justifyContent:"space-between", margin:"20px"}}>
                <Box>
                  <Typography sx={{fontSize:"16px", fontStyle:"Medium", fontWeight:500}}>Vivo y21</Typography>
                  <Typography sx={{fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>London, UK-Oct12 at 2:30AM</Typography>
                </Box>
                <MoreVertIcon/>
              </Box>
              <Box sx={{display:"flex", justifyContent:"space-between", margin:"20px"}}>
                <Box>
                  <Typography sx={{fontSize:"16px", fontStyle:"Medium", fontWeight:500}}>iPhone 12</Typography>
                  <Typography sx={{fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>London, UK-Oct12 at 2:30AM</Typography>
                </Box>
                <MoreVertIcon/>
              </Box>
              <Box sx={{display:"flex", justifyContent:"space-between", margin:"20px"}}>
                <Box>
                  <Typography sx={{fontSize:"16px", fontStyle:"Medium", fontWeight:500}}>Samsung</Typography>
                  <Typography sx={{fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Karachi, PAK-Oct12 at 2:30AM</Typography>
                </Box>
                <MoreVertIcon/>
              </Box>
              <Button variant="outlined" sx={{textTransform:"none", width:"248px", height:"32px", bgcolor:"#E7E7F4", color:"black", border:"none", marginTop:"120px", marginLeft:"70px"}}>Need help?</Button>
            </Card>
        </Box>
      </Box>
    </Paper>
  );
}
