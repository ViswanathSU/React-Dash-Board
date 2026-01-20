import {
  Box,
  Paper,
  Typography,
  TextField,
  Grid,
  Card,
  Button,
  InputAdornment,
  Stack,
  Toolbar,
} from "@mui/material";

import SearchIcon from "../assets/dashboard/Icons/Vector.png";
import Google from "../assets/dashboard/Icons/Google.png";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import Profile from "../assets/profilePhoto.png"
import Sidebar from "../components/NavBar";

export function Setting() {
  return (
    <Toolbar sx={{bgcolor:"#F4F5F9", margin:"0%"}}>
        <Sidebar/>
    <Box p={3} sx={{width:"2862px",bgcolor:"#F4F5F9"}}>
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "flex-start", sm: "center" }}
        justifyContent="space-between"
        spacing={2}
        mb={3}
        sx={{width:"717px", height:"46px",marginLeft:"30px"}}
      >
        <Typography variant="h5" sx={{color:"#6E39CB", fontSize:"25.63px", fontSize:"Bold"}}>Account / Settings</Typography>

        <TextField
          placeholder="Search anything here..."
          sx={{
            width: 330,
            "& .MuiOutlinedInput-root": {
              height: 46,
              borderRadius: "30px",
            },
          }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <img src={SearchIcon} alt="Search" width={20} height={20} />
              </InputAdornment>
            ),
          }}
        />
      </Stack>
          <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          mb={3}
          sx={{marginLeft:"30px"}}
        >
          <Box>
            <Typography variant="h6">Setting Details</Typography>
            <Typography color="text.secondary">
              Update your photo and personal details here.
            </Typography>
          </Box>

          <Stack direction="row" spacing={2}>
            <Button variant="outlined" sx={{width:"100px", height:"32px"}}>Cancel</Button>
            <Button variant="contained" sx={{bgcolor:"#6E39CB", width:"100px", height:"32px"}}>Save</Button>
          </Stack>
        </Stack>
      {/* Settings Header */}
      <Paper elevation={0} sx={{ p: 3, display:"flex",bgcolor:"#f4f5f900", marginTop:"0px"}}>
        

        {/* ================= PERSONAL INFORMATION ================= */}
        <Card sx={{width:"990px", height:"980px",borderRadius:"8px", marginRight:"10px",}}>
          <Box sx={{ width: "265px", height: "22px", mt: "18px", ml: "30px",mb:"18px"}}>
  <Typography 
    sx={{ 
      fontFamily: "Lato, sans-serif", 
      fontSize: "18px", 
      lineHeight: 1, 
      fontWeight: 500 
    }}
  >
    Personal Information
  </Typography>
</Box>

          <Grid container spacing={5} sx={{marginLeft:"15px"}}>
            <Grid item xs={12} sm={6}  sx={{ml:"18px",height:"75px", width:"330px",}}>
                <Typography sx={{fontFamily:"Lato,sans-serif", fontSize:"14.22px",fontStyle:"regular",lineHeight:"100%",letterSpacing:"0%"}}>Full Name</Typography>
              <TextField fullWidth placeholder="First Name" sx={{width:"380px", height:"46px", marginTop:"20px", borderRadius:"8px",bgcolor:"#F4F5F9",paddingBottom:"10px"}} />
            </Grid>

            <Grid item xs={12} sm={6} sx={{ml:"18px",height:"75px", width:"330px"}}>
                <Typography sx={{fontFamily:"Lato,sans-serif", fontSize:"14.22px",fontStyle:"regular",lineHeight:"100%",letterSpacing:"0%"}}>Last Name</Typography>
              <TextField fullWidth placeholder="Last Name" sx={{width:"380px", height:"46px", marginTop:"20px", borderRadius:"8px",bgcolor:"#F4F5F9",paddingBottom:"10px"}}/>
            </Grid>

            <Grid item xs={12} sm={6} sx={{ml:"18px",height:"75px", width:"330px"}}>
            <Typography  sx={{fontFamily:"Lato,sans-serif", fontSize:"14.22px",fontStyle:"regular",lineHeight:"100%",letterSpacing:"0%"}}>Email Address</Typography>
              <TextField fullWidth placeholder="Email Address" sx={{width:"380px", height:"46px", marginTop:"20px", borderRadius:"8px",bgcolor:"#F4F5F9",paddingBottom:"10px"}}/>
            </Grid>

            <Grid item xs={12} sm={6} sx={{ml:"18px",height:"75px", width:"330px"}}>
              <Typography  sx={{fontFamily:"Lato,sans-serif", fontSize:"14.22px",fontStyle:"regular",lineHeight:"100%",letterSpacing:"0%"}}>Username</Typography>
              <TextField fullWidth placeholder="Username" sx={{width:"380px", height:"46px", marginTop:"20px", borderRadius:"8px",bgcolor:"#F4F5F9",paddingBottom:"10px"}}/>
            </Grid>

            <Grid item xs={12} sm={6} sx={{ml:"18px",height:"75px", width:"330px"}}>
              <Typography  sx={{fontFamily:"Lato,sans-serif", fontSize:"14.22px",fontStyle:"regular",lineHeight:"100%",letterSpacing:"0%"}}>Phone Number</Typography>
              <TextField fullWidth placeholder="Phone Number" sx={{width:"380px", height:"46px", marginTop:"20px", borderRadius:"8px",bgcolor:"#F4F5F9",paddingBottom:"10px"}}/>
            </Grid>

            <Grid item xs={12} sm={6} sx={{ml:"18px",height:"75px", width:"330px"}}>
              <Typography  sx={{fontFamily:"Lato,sans-serif", fontSize:"14.22px",fontStyle:"regular",lineHeight:"100%",letterSpacing:"0%"}}>City</Typography>
              <TextField fullWidth placeholder="city" sx={{width:"380px", height:"46px", marginTop:"20px", borderRadius:"8px",bgcolor:"#F4F5F9",paddingBottom:"10px"}}/>
            </Grid>

            <Grid item xs={12} sm={6} sx={{ml:"18px",height:"75px", width:"330px"}}>
              <Typography  sx={{fontFamily:"Lato,sans-serif", fontSize:"14.22px",fontStyle:"regular",lineHeight:"100%",letterSpacing:"0%"}}>Country</Typography>
              <TextField fullWidth placeholder="country" sx={{width:"380px", height:"46px", marginTop:"20px", borderRadius:"8px",bgcolor:"#F4F5F9",paddingBottom:"10px"}}/>
            </Grid>

            <Grid item xs={12} sm={6} sx={{ml:"18px",height:"75px", width:"330px"}}>
                <Typography  sx={{fontFamily:"Lato,sans-serif", fontSize:"14.22px",fontStyle:"regular",lineHeight:"100%",letterSpacing:"0%"}}>Zip code</Typography>
              <TextField fullWidth placeholder="Zip code" sx={{width:"380px", height:"46px", marginTop:"20px", borderRadius:"8px",bgcolor:"#F4F5F9",paddingBottom:"10px"}}/>
            </Grid>

            <Grid item xs={12} sx={{ml:"18px",height:"75px", width:"330px"}}>
            <Typography  sx={{fontFamily:"Lato,sans-serif", fontSize:"14.22px",fontStyle:"regular",lineHeight:"100%",letterSpacing:"0%"}}>Bio(Write a short introduction)</Typography>
              <TextField
                fullWidth
                placeholder="Normal text"
              sx={{width:"380px", height:"46px", marginTop:"20px", borderRadius:"8px",bgcolor:"#F4F5F9", paddingBottom:"10px"}}/>
            </Grid>
          </Grid>
          <Card sx={{ p: 2, mt: 3 , width:"740px", height:"91px", marginLeft:"30px",bgcolor:"#F4F5F9"}}>
          <Typography color="text.secondary" >
            Lorem ipsum, in graphical and textual context, refers to filler text
            that is placed in a document or visual presentation.
          </Typography>
        </Card>

        {/* ================= TIMEZONE ================= */}
        <Box sx={{ p: 3 , mt:"15px", width:"330px", height:"75px",}}>
          <Typography variant="h6" mb={1}>
            Timezone
          </Typography>
          <TextField
            fullWidth
            label="Timezone"
            value="Pacific Standard Time"
            sx={{bgcolor:"#F4F5F9", }}
          />
        </Box>

        </Card>

        <Box sx={{marginLeft:"40px"}}>
        {/* ================= PHOTO UPLOAD ================= */}
        <Card
  sx={{
    width: "482px",
    height: "465px",
    borderRadius: "8px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",   // centers everything
    p: 3,
  }}
>
  {/* Title — NOT centered */}
  <Box sx={{ width: "100%", mb: 2 }}>
    <Typography variant="h6">
      Your Photo
    </Typography>
  </Box>

  {/* Profile Row — centered */}
  <Stack
    direction="row"
    spacing={2}
    alignItems="center"
    mb={3}
  >
    <Box
      sx={{
        width: 28,
        height: 28,
        borderRadius: "50%",
        overflow: "hidden",
      }}
    >
      <img
        src={Profile}
        alt="ProfilePhoto"
        style={{ width: "100%", height: "100%" }}
      />
    </Box>

    <Stack>
      <Typography>Edit your photo</Typography>
      <Typography sx={{ cursor: "pointer" }}>
        Delete · Update
      </Typography>
    </Stack>
  </Stack>

  {/* Upload Box — centered */}
  <Paper
    variant="outlined"
    sx={{
      p: 3,
      textAlign: "center",
      borderStyle: "dashed",
      width: "322px",
      height: "209px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <CloudUploadIcon sx={{ mb: 1 }} />
    <Typography fontWeight={600}>Click to upload</Typography>
    <Typography color="text.secondary">
      or drag and drop SVG, PNG, JPG or GIF (max. 800x400px)
    </Typography>
  </Paper>
</Card>


        {/* ================= GOOGLE SIGN IN ================= */}
        <Card sx={{ p: 3, width:"482px", height:"108px", marginTop:"40px"}}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            mb={1}
            sx={{Width:"337px", height:"22px"}}
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <img src={Google} alt="Google" style={{height:"15.21px"}}/>
            </Stack>

            <Button variant="contained" sx={{height:"22px", fontSize:"11.22px", color:"#6E39CB", bgcolor:"#c9b9ce"}}>
              Connected
            </Button>
          </Stack>      
          <Typography color="text.secondary" sx={{width:"209px", height:"34px", fontSize:"14.22px"}}>
            Use Google to sign in to your account. <span style={{color:"#6E39CB"}}>Click here to learn more.</span>
          </Typography>
        </Card>
        </Box>
      </Paper>
    </Box>
    </Toolbar>
  );
}
