import {
  Box,
  Toolbar,
  Typography,
  TextField,
  Card,
  Stack,
  InputAdornment,
  Divider,
  Button,
  Grid,
  Paper,
  CardContent} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { CheckBox, } from "@mui/icons-material";
import EmailIcon from '@mui/icons-material/Email';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import AddIcon from '@mui/icons-material/Add';
import Oliva from "./profilepics/Oliva.png";
import Demi from "./profilepics/Demi.png";
import Lana from "./profilepics/Lana.png";
import Phoenix from "./profilepics/Phoenix.png";
import Candice from "./profilepics/Candice.png"
import Sidebar from "../../components/NavBar";

  export function ProfileTeam(){
    return(
        <Box sx={{display:"flex"}}>
            <Sidebar/>
        <Paper sx={{
          height: "auto",
          width: "100%",
          bgcolor: "#F4F5F9",
          display: "flex",
          flexDirection: "column",
        }}>
        <Stack
          direction="row"
          alignItems="center"
          sx={{ marginLeft: "15px", mt: "26px" }}
        >
          <Typography sx={{ color: "#6E39CB", fontSize: 24, fontWeight: 600 }}>
            Profile/Team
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
        <Card sx={{width:"1162px", height:"890px", borderRadius:"8px", marginTop:"50px", marginLeft:"200px",}}>
            <Box sx={{width:"1102px", height:"82px", marginTop:"50px", marginLeft:"30px", }}>
                <Typography variant="h4"sx={{fontSize:"28.25px", fontStyle:"Bold", fontWeight:700, marginTop:"30px"}}>Team management</Typography>
                <Typography sx={{fontSize:"12.64px", fontStyle:"Regular", fontWeight:400, color:"#89868D",}}>Manage your team members and their account permissions here.</Typography>
            </Box>
            <Divider sx={{marginLeft:"30px", marginRight:"30px"}}/>
            <Box sx={{margin:"30px", display:"flex", width:"1079px", height:"264px"}}>
                <Box sx={{width:"864px", height:"71px", marginTop:"6px"}}>
                    <Typography variant="h3" sx={{fontStyle:"Bold", fontSize:"22.73px", fontWeight:700}}>Invite team members</Typography>
                    <Typography sx={{fontSize:"12.64px", fontStyle:"Regular", fontWeight:400, color:"#89868D",marginTop:"10px"}}>Get your projects up and running faster by inviting your team to collaborate.</Typography>
                </Box>
                <Grid container sx={{marginTop:"12px", marginLeft:"40px", }}>
                    <Grid items>
                    <TextField placeholder="team@team.com" InputProps={{
                        startAdornment:(
                            <InputAdornment position="start"><EmailIcon/></InputAdornment>
                        )
                    }}
                    sx={{width:"530px", height:"46px"}}></TextField>     
                    </Grid>
                    <Grid items>
                    <TextField placeholder="Read-only" InputProps={{
                        endAdornment:(
                            <InputAdornment position="end"><KeyboardArrowDownIcon/></InputAdornment>
                        )
                    }} sx={{width:"135px", height:"46px", borderRadius:"4px", marginLeft:"20px", fontSize:"12.64px"}}>
                    </TextField>
                    </Grid>
                    <Grid items>
                    <TextField placeholder="team@team.com" InputProps={{
                        startAdornment:(
                            <InputAdornment position="start"><EmailIcon/></InputAdornment>
                        )
                    }} sx={{width:"530px", height:"46px"}}></TextField>     
                    </Grid>
                    <Grid items>
                    <TextField placeholder="Read-only" InputProps={{
                        endAdornment:(
                            <InputAdornment position="end"><KeyboardArrowDownIcon/></InputAdornment>
                        )
                    }} sx={{width:"135px", height:"46px", borderRadius:"4px", marginLeft:"20px",}}>
                    </TextField>
                    </Grid>
                    <Grid items>
                    <TextField placeholder="team@team.com" InputProps={{
                        startAdornment:(
                            <InputAdornment position="start"><EmailIcon/></InputAdornment>
                        )
                    }} sx={{width:"530px", height:"46px"}}></TextField>     
                    </Grid>
                    <Grid items>
                    <TextField placeholder="Read-only" InputProps={{
                        endAdornment:(
                            <InputAdornment position="end"><KeyboardArrowDownIcon/></InputAdornment>
                        )
                    }} sx={{width:"135px", height:"46px", borderRadius:"4px", marginLeft:"20px", fontSize:"12.64px"}}>
                    </TextField>
                    </Grid>
                    <Box sx={{display:"flex",marginTop:"9px"}}>
                    <Box sx={{display:"flex"}}>
                        <AddIcon sx={{color:"#89868D"}}/>
                        <Typography sx={{fontSize:"12.64px", fontStyle:"Regular", fontWeight:400, color:"#89868D",margin:"3px"}}>Add another</Typography>
                    </Box>
                    <Box sx={{display:"flex", marginLeft:"490px"}}>
                        <EmailIcon sx={{color:"#6E39CB"}}/>
                        <Typography sx={{fontSize:"12.64px", fontStyle:"Regular", fontWeight:400, color:"#6E39CB",margin:"3px"}}>Send invites</Typography>
                    </Box>
                </Box>
                </Grid>
                
            </Box>
            <Divider sx={{marginLeft:"30px", marginRight:"30px"}}/>
            <Box sx={{margin:"30px", width:"1101px",display:"flex", height:"489px"}}>
                <Box sx={{width:"264px", height:"71px", marginRight:"30px", marginTop:"6px"}}>
                    <Typography variant="h3" sx={{fontStyle:"Bold", fontSize:"22.73px", fontWeight:700}}>Team members</Typography>
                    <Typography sx={{fontSize:"12.64px", fontStyle:"Regular", fontWeight:400, color:"#89868D",marginTop:"10px"}}>Get your projects up and running faster by
inviting your team to collaborate.</Typography>
                </Box>
                <Box sx={{width:"805px", height:""}}>
                    <Box sx={{display:"flex",  width:"61px", height:"18px", marginBottom:"12px"}}>
                        <CheckBox sx={{color:"#89868D"}}/><Typography sx={{fontSize:"12.64px", fontStyle:"Regular", fontWeight:400, color:"#89868D",marginTop:"3px", marginLeft:"10px"}}>Name</Typography>
                    </Box>
                    <Divider/>
                    <Box sx={{display:"flex", justifyContent:"space-between",}}>
                        <Box sx={{display:"flex"}}><CheckBox sx={{color:"#89868D", marginTop:"20px"}}/>
                        <Box sx={{display:"flex",marginTop:"3px", marginLeft:"10px"}}><img src={Oliva} alt="oli" style={{width:"28px", height:"28px",marginTop:"15px", marginRight:"10px"}}></img>
                        <Box sx={{margin:"8px"}}>
                            <Typography>Oliva Rhye</Typography>
                            <Typography sx={{fontSize:"12.64px", fontStyle:"Regular", fontWeight:400, color:"#89868D",}}>Oliva@gmail.com</Typography></Box>
                        </Box></Box>
                        <Box sx={{display:"flex",marginTop:"20px"}}>
                            <Typography sx={{marginRight:"15px",fontSize:"14.22px", color:"#89868D"}}>Admin</Typography>
                            <Typography sx={{marginRight:"15px",fontSize:"14.22px", color:"#89868D"}}>Delete</Typography>
                            <Typography sx={{color:"#6E39CB", fontSize:"14.22px",}}>Edit</Typography>
                        </Box>
                    </Box>
                    <Divider/>
                    <Box sx={{display:"flex", justifyContent:"space-between"}}>
                       <Box display={"flex"}> <CheckBox sx={{color:"#89868D", marginTop:"20px"}}/>
                        <Box sx={{display:"flex",marginTop:"3px", marginLeft:"10px"}}><img src={Phoenix} alt="oli" style={{width:"28px", height:"28px",marginTop:"15px", marginRight:"10px"}}></img>
                           <Box sx={{margin:"8px"}}> <Typography>Phoenix Baker</Typography>
                            <Typography sx={{fontSize:"12.64px", fontStyle:"Regular", fontWeight:400, color:"#89868D",}}>phoneix@gmail.com</Typography>
                        </Box></Box></Box>
                       <Box sx={{display:"flex",marginTop:"20px"}}>
                            <Typography sx={{marginRight:"15px",fontSize:"14.22px", color:"#89868D"}}>Admin</Typography>
                            <Typography sx={{marginRight:"15px",fontSize:"14.22px", color:"#89868D"}}>Delete</Typography>
                            <Typography sx={{color:"#6E39CB", fontSize:"14.22px",}}>Edit</Typography>
                        </Box>
                    </Box>
                    <Divider/>
                    <Box sx={{display:"flex", justifyContent:"space-between"}}>
                        <Box sx={{display:"flex"}}><CheckBox sx={{color:"#89868D", marginTop:"20px"}}/>
                        <Box sx={{display:"flex",marginTop:"3px", marginLeft:"10px"}}><img src={Lana} alt="oli" style={{width:"28px", height:"28px",marginTop:"15px", marginRight:"10px"}}></img>
                           <Box sx={{margin:"8px"}}> <Typography>Lana Steiner</Typography>
                            <Typography sx={{fontSize:"12.64px", fontStyle:"Regular", fontWeight:400, color:"#89868D",}}>Lana@gmail.com</Typography>
                        </Box></Box></Box>
                        <Box sx={{display:"flex",marginTop:"20px"}}>
                            <Typography sx={{marginRight:"15px",fontSize:"14.22px", color:"#89868D"}}>Admin</Typography>
                            <Typography sx={{marginRight:"15px",fontSize:"14.22px", color:"#89868D"}}>Delete</Typography>
                            <Typography sx={{color:"#6E39CB", fontSize:"14.22px",}}>Edit</Typography>
                        </Box>
                    </Box>
                    <Divider/>
                    <Box sx={{display:"flex", justifyContent:"space-between"}}>
                       <Box sx={{display:"flex"}}> <CheckBox sx={{color:"#89868D", marginTop:"20px"}}/>
                        <Box sx={{display:"flex",marginTop:"3px", marginLeft:"10px"}}><img src={Demi} alt="oli" style={{width:"28px", height:"28px",marginTop:"15px", marginRight:"10px"}}></img>
                           <Box sx={{margin:"8px"}}> <Typography>Demi Wikinson</Typography>
                            <Typography sx={{fontSize:"12.64px", fontStyle:"Regular", fontWeight:400, color:"#89868D",}}>Demi@gmail.com</Typography>
                        </Box></Box></Box>
                        <Box sx={{display:"flex",marginTop:"20px"}}>
                            <Typography sx={{marginRight:"15px",fontSize:"14.22px", color:"#89868D"}}>Admin</Typography>
                            <Typography sx={{marginRight:"15px",fontSize:"14.22px", color:"#89868D"}}>Delete</Typography>
                            <Typography sx={{color:"#6E39CB", fontSize:"14.22px",}}>Edit</Typography>
                        </Box>
                    </Box>
                    <Divider/>
                    <Box sx={{display:"flex", justifyContent:"space-between"}}>
                        <Box sx={{display:"flex"}}><CheckBox sx={{color:"#89868D", marginTop:"20px"}}/>
                        <Box sx={{display:"flex",marginTop:"3px", marginLeft:"10px"}}><img src={Candice} alt="oli" style={{width:"28px", height:"28px",marginTop:"15px", marginRight:"10px"}}></img>
                          <Box sx={{margin:"8px"}}>  <Typography>Candice Wu</Typography>
                            <Typography sx={{fontSize:"12.64px", fontStyle:"Regular", fontWeight:400, color:"#89868D",}}>Candice@gmail.com</Typography>
                        </Box></Box></Box>
                        <Box sx={{display:"flex",marginTop:"20px"}}>
                            <Typography sx={{marginRight:"15px", fontSize:"14.22px", color:"#89868D"}}>Admin</Typography>
                            <Typography sx={{marginRight:"15px", fontSize:"14.22px", color:"#89868D"}}>Delete</Typography>
                            <Typography sx={{color:"#6E39CB", fontSize:"14.22px",}}>Edit</Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Card>
        </Paper>
   </Box>
    )
  }