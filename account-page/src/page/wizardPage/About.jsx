import { Button, Card, CardContent, Grid, Paper, TextField, Typography, Box } from "@mui/material";
import Profile from "../../assets/wizardprofile.jpg";
import EditIcon from '@mui/icons-material/Edit';
export function About(){
    return (
            <Card sx={{width:"750px", height:"640px", marginLeft:"332px"}}>
                <CardContent>
                    <Box sx={{display:"flex", flexDirection:"column", justifyContent:"center", width:"418px", height:"73px", marginBottom:"30px", marginLeft:"150px", textAlign:"center"}}>
                    <Typography variant="h4" sx={{fontSize:"20.25px", fontStyle:"Medium", fontWeight:500,marginBottom:"10px"}}>Let’s start with the basic information</Typography>
                    <Typography sx={{fontSize:"14.22px", fontStyle:"Regular", fontWeight:"400",}}>Let us know your name and email address. Use an address you don’t mind other users contact you at
                    </Typography>
                    </Box>
                    
                    <Box sx={{display:"flex"}}>
                        <Box sx={{position:"relative", width:"80px", height:"80px", marginLeft:"30px", marginBottom:"20px"}}>
                        <img src={Profile}
                        alt="profile" style={{borderRadius:"50%", width:"80px", height:"80px", objectFit:"cover",}}></img>
                        <EditIcon sx={{position:"absolute", bottom:0, right:0,bgcolor:"#6E39CB", borderRadius:"50%", fontSize:18, p:"2px", boxShadow:1,color:"#fff"}}/>
                        </Box>
                        <Box sx={{margin:"12px"}}>
                            <Typography variant="h6" sx={{fontStyle:"Medium", fontWeight:500, fontSize:"16px",}}>Profile photo</Typography>
                        <Typography sx={{fontSize:"14.22px", fontStyle:"Regular", fontWeight:400, color:"#89868D"}}>This will be displayed on your profile.</Typography>
                        </Box>
                    </Box>

<Grid container spacing={2} sx={{ marginLeft: "30px", width: "1020px" }}>
  <Grid item xs={12} sm={6} md={4} sx={{marginTop:"10px"}}>
    <Typography sx={{ fontSize: "14.22px", fontWeight: 400, mb: "5px" }}>
      First name
    </Typography>
    <TextField fullWidth placeholder="Kame" disabled sx={{width:"330px", height:"46px"}}/>
  </Grid>

  <Grid item xs={12} sm={6} md={4} sx={{marginTop:"10px"}}>
    <Typography sx={{ fontSize: "14.22px", fontWeight: 400, mb: "5px" }}>
      Last name
    </Typography>
    <TextField fullWidth placeholder="Williamson" disabled sx={{width:"330px", height:"46px"}}/>
  </Grid>

  <Grid item xs={12} sm={6} md={4} sx={{marginTop:"10px"}}>
    <Typography sx={{ fontSize: "14.22px", fontWeight: 400, mb: "5px" }}>
      Email Address
    </Typography>
    <TextField fullWidth placeholder="kamewilliamson@gmail.com" disabled sx={{width:"330px", height:"46px"}}/>
  </Grid>

  <Grid item xs={12} sm={6} md={4} sx={{marginTop:"10px"}}>
    <Typography sx={{ fontSize: "14.22px", fontWeight: 400, mb: "5px" }}>
      Date of Birth
    </Typography>
    <TextField fullWidth placeholder="25/01/2001" disabled sx={{width:"330px", height:"46px"}} />
  </Grid>

  <Grid item xs={12} sm={6} md={4} sx={{marginTop:"10px"}}>
    <Typography sx={{ fontSize: "14.22px", fontWeight: 400, mb: "5px" }}>
      City
    </Typography>
    <TextField fullWidth placeholder="Berlin, Germany" disabled sx={{width:"330px", height:"46px"}}/>
  </Grid>

  <Grid item xs={12} sm={6} md={4} sx={{marginTop:"10px"}}>
    <Typography sx={{ fontSize: "14.22px", fontWeight: 400, mb: "5px" }}>
      Postal code
    </Typography>
    <TextField fullWidth placeholder="87532" disabled  sx={{width:"330px", height:"46px"}}/>
  </Grid>
</Grid>
<Box sx={{marginTop:"30px", width:"100%",marginLeft:"20px"}}>
    <Button
            variant="contained"
            onClick={() => setStep("account")}
            sx={{
              ml: "589px",
              textTransform: "none",
              width: "100px",
              height: "32px",
              bgcolor: "#6E39CB",
            }}
          >
            Next
          </Button>
        </Box>
                </CardContent>
            </Card>
    )
}