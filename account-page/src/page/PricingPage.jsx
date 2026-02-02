import {
  Box,
  Toolbar,
  Typography,
  TextField,
  Card,
  Stack,
  InputAdornment,
  Button,
  Checkbox,
  Paper,
  CardContent} from "@mui/material";

import SearchIcon from '@mui/icons-material/Search';
import Sidebar from "../components/NavBar";

export  function Pricing()
{
    return (
        <Paper sx={{display:"flex", margin:0}}>
            <Sidebar/>
            <Box sx={{height:"100vh",width:"100%",bgcolor:"#F4F5F9", display:"flex", flexDirection:"column", margin:0}}>
                <Box disableGutters sx={{ mb: 3, display:"flex", flexDirection:"column",width:"900px"}}>
          <Box
            sx={{
                display:'flex',
                marginLeft:"20px",
                marginTop:"10px"
            }}
          >
            <Typography sx={{ color: "#6E39CB", fontSize: 24, fontWeight: 600 }}>
              Pricing page
            </Typography>

            <TextField
              placeholder="Search anything here..."
              sx={{
                width: 320,
                "& .MuiOutlinedInput-root": {
                  height: 46,
                  borderRadius: "30px",
                  marginLeft:"90px"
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
          </Box>
        </Box>
        <Box sx={{display:"flex", flexDirection:"column",}}>
        <Box sx={{width:"375px", height:"56px", mb:"30px", marginLeft:"30px" }}>
            <Typography sx={{fontSize:"25.63px", fontStyle:"Bold", fontWeight:700}}>Pricing</Typography>
            <Typography sx={{fontSize:"12.64px", fontStyle:"Regular", fontWeight:400, color:"#89868D",}}>Simple Pricing. No Hidden Fees. Advance Features for your business.</Typography>
        </Box>
        <Box sx={{display:"flex"}}>
            <Card sx={{width:"350px", height:"516px", marginTop:"16px", marginLeft:"26px", borderRadius:"8px"}}>
                <CardContent>
                    <Typography sx={{fontSize:"28.83px", fontWeight:700, fontStyle:"Bold"}}>Free/Personal</Typography>
                    <Typography sx={{fontStyle:"Regular", fontSize:"12.46px", fontWeight:400, color:"#89868D"}}>For a Lifetime</Typography>
                    <Button variant="outlined" disabled sx={{textTransform:"none",width:"290px", height:"32px", borderRadius:"8px", border:"1px",marginTop:"15px"}}>Current Plan</Button>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px" }}>
                        <Checkbox sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}} /> <Typography sx={{marginTop:"11px"}}>Unlimited Projects</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px" }}>
                        <Checkbox defaultChecked sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>Share with 5 team members</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px" }}>
                        <Checkbox sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>Sync across devices</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px" }}>
                        <Checkbox defaultChecked sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>API Access</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px" }}>
                        <Checkbox sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>Complete Documnetation</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px" }}>
                        <Checkbox defaultChecked sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>Integration help</Typography>
                    </Box>
                </CardContent>
            </Card>
            <Card sx={{width:"350px", height:"516px", marginTop:"16px", marginLeft:"26px", borderRadius:"8px"}}>
                <CardContent>
                    <Typography sx={{fontSize:"28.83px", fontWeight:700, fontStyle:"Bold"}}>$89/Professional</Typography>
                    <Typography sx={{fontStyle:"Regular", fontSize:"12.46px", fontWeight:400, color:"#89868D",}}>/year</Typography>
                    <Button variant="contained" sx={{textTransform:"none",width:"290px", height:"32px", borderRadius:"8px", border:"1px",marginTop:"15px", bgcolor:"#6E39CB"}}>Try for free</Button>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px" }}>
                        <Checkbox sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>Everything in free plan</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px" }}>
                        <Checkbox defaultChecked sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>Unlimited projects</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px" }}>
                        <Checkbox sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>Share with 5 team members</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px" }}>
                        <Checkbox defaultChecked sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>30 day version history</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px" }}>
                        <Checkbox sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>Complete Documnetation</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px" }}>
                        <Checkbox defaultChecked sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>Integration help</Typography>
                    </Box>
                </CardContent>
            </Card>
            <Card sx={{width:"350px", height:"516px", marginTop:"16px", marginLeft:"26px", borderRadius:"8px"}}>
                <CardContent>
                    <Typography sx={{fontSize:"28.83px", fontWeight:700, fontStyle:"Bold"}}>Custom/Enterprise</Typography>
                    <Typography sx={{fontStyle:"Regular", fontSize:"12.46px", fontWeight:400, color:"#89868D"}}>Reach out for a quote</Typography>
                    <Button variant="contained" sx={{textTransform:"none",width:"290px", height:"32px", borderRadius:"8px", border:"1px",marginTop:"15px",bgcolor:"#6E39CB"}}>Contact Us</Button>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px", }}>
                        <Checkbox sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>Everything in Team plan</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px", }}>
                        <Checkbox defaultChecked  sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>Advanced security</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px", }}>
                        <Checkbox sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>Custom contract</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px", }}>
                        <Checkbox defaultChecked sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>User provisioning(SCIM)</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px", }}>
                        <Checkbox sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>Complete Documnetation</Typography>
                    </Box>
                    <Box sx={{display:"flex", flexDirection:"row",marginTop:"15px" }}>
                        <Checkbox defaultChecked sx={{color:"#2DCCFF",'&.Mui-checked':{ color:"#2DCCFF",},}}/> <Typography sx={{marginTop:"11px"}}>SAML SSO</Typography>
                    </Box>
                </CardContent>
            </Card>
            
         </Box>
</Box>
            </Box>
            
        </Paper>
    )
}