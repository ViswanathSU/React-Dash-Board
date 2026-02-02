import {
  Box,
  Toolbar,
  Typography,
  TextField,
  Card,
  Stack,
  InputAdornment,
  Button,
  Divider,
  Paper, Grid} from "@mui/material";
  import SearchIcon from "@mui/icons-material/Search";
import Oliva from "./profilepics/Oliva.png";
import Demi from "./profilepics/Demi.png";
import Lana from "./profilepics/Lana.png";
import Phoenix from "./profilepics/Phoenix.png";
import Candice from "./profilepics/Candice.png";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Ic_logo from "./profilepics/Ic.png";
import Adobe from "./profilepics/Adobe.png";
import Linkedin from "./profilepics/Linkedin.png";
import Photoshop from "./profilepics/Photoshop.png";
import Slack from "./profilepics/Slack.png";
  export function ProfileProjects(){
    return(
        <Paper>
            <Stack
          direction="row"
          alignItems="center"
          sx={{ marginLeft: "15px", mt: "26px" }}
        >
          <Typography sx={{ color: "#6E39CB", fontSize: 24, fontWeight: 600 }}>
            Profile/All Projects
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

        <Card>
          <Box>
            <Box>
              <Box>
                profile pic
              </Box>
              <Box>
                <Typography>Sayo Kravits</Typography>
                <Typography>Public Relations</Typography>
              </Box>
            </Box>
            <Box>
              <Button>App</Button>
              <Button>Message</Button>
              <Button>Settings</Button>
            </Box>
          </Box>
          <Card sx={{width:"1102px", height:"947px", marginLeft:"30px", borderRadius:"8px", marginTop:"30px"}}> 
            <Typography sx={{width:"1102px", height:"70px",marginLeft:"20px", marginTop:"20px"}}>
              Some of Our Awesome projects
            </Typography>
            <Box>
              <Grid container>
              <Grid items sx={{marginLeft:"30px", marginRight:"60px"}}>
              <Card sx={{width:"300px", height:"200px"}}>
                <Box>
                  <Box sx={{display:"flex", width:"260px", height:"40px", justifyContent:"space-between", margin:"8px"}}>
                  <Box display={"flex"} sx={{width:"132px", height:"40px"}}><Box sx={{width:"40px", height:"40px", bgcolor:"#FFDAE3", alignContent:"center",borderRadius:"12px"}}><img src={Ic_logo} style={{marginLeft:"15px",}}></img></Box>
                    <Box display={"flex"}>
                      <Box sx={{marginLeft:"2px"}}>
                        <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"14.22px"}}>Design tools</Typography>
                        <Box sx={{width:"72px", height:"16px", display:"flex"}}>
                          <img src={Phoenix} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Oliva} style={{objectFit:"cover",  width:"16px", height:"16px"}}/>
                          <img src={Demi} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Candice} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                          <img src={Lana} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                        </Box>
                      </Box>   
                    </Box>
                  </Box>
                  <MoreVertIcon sx={{marginTop:"10px",color:"#89868D"}}/>
                  </Box>
                  <Box>
                    <Typography sx={{marginLeft:"10px", marginTop:"16px",fontWeight:400, fontStyle:"Regular",fontSize:"12.64px", color:"#89868D"}}>Constantly growing. We’re constantly making mistakes from which we learn and improve</Typography>
                    <Divider sx={{margin:"10px"}}/>
                    <Box sx={{display:"flex", justifyContent:"space-between", margin:"10px"}}>
                    <Box sx={{width:"52px", height:"30px",}}>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>10</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Participants</Typography>
                    </Box>
                    <Box>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>02.08.22</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Due date</Typography>
                    </Box>
                    </Box>
                  </Box>
                </Box>
              </Card>
              </Grid>
              <Grid items sx={{marginLeft:"10px", marginRight:"60px"}}>
              <Card sx={{width:"300px", height:"200px"}}>
                <Box>
                  <Box sx={{display:"flex", width:"260px", height:"40px", justifyContent:"space-between", margin:"8px"}}>
                  <Box display={"flex"} sx={{width:"132px", height:"40px"}}><Box sx={{width:"40px", height:"40px", bgcolor:"#E2F9FF", alignContent:"center",borderRadius:"12px"}}><img src={Photoshop} style={{marginLeft:"15px",}}></img></Box>
                    <Box display={"flex"}>
                      <Box sx={{marginLeft:"2px"}}>
                        <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"14.22px"}}>Premium Support</Typography>
                        <Box sx={{width:"72px", height:"16px", display:"flex"}}>
                          <img src={Phoenix} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Oliva} style={{objectFit:"cover",  width:"16px", height:"16px"}}/>
                          <img src={Demi} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Candice} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                          <img src={Lana} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                        </Box>
                      </Box>
                      
                    </Box>
                    
                  </Box>
                  <MoreVertIcon sx={{marginTop:"10px",color:"#89868D"}}/>
                  </Box>
                  <Box>
                    <Typography sx={{marginLeft:"10px", marginTop:"16px",fontWeight:400, fontStyle:"Regular",fontSize:"12.64px", color:"#89868D"}}>Pink is obviously a better color. Everyone born confident and everything taken away.</Typography>
                    <Divider sx={{margin:"10px"}}/>
                    <Box sx={{display:"flex", justifyContent:"space-between", margin:"10px"}}>
                    <Box sx={{width:"52px", height:"30px",}}>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>23</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Participants</Typography>
                    </Box>
                    <Box>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>07.08.22</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Due date</Typography>
                    </Box>
                    </Box>
                  </Box>
                </Box>
              </Card>
              </Grid>
              <Grid items>
              <Card sx={{width:"300px", height:"200px"}}>
                <Box>
                  <Box sx={{display:"flex", width:"260px", height:"40px", justifyContent:"space-between", margin:"8px"}}>
                  <Box display={"flex"} sx={{width:"132px", height:"40px"}}><Box sx={{width:"40px", height:"40px", bgcolor:"#FFDAE3", alignContent:"center",borderRadius:"12px"}}><img src={Slack} style={{marginLeft:"15px",}}></img></Box>
                    <Box display={"flex"}>
                      <Box sx={{marginLeft:"2px"}}>
                        <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"14.22px"}}>Slack Bot</Typography>
                        <Box sx={{width:"72px", height:"16px", display:"flex"}}>
                          <img src={Phoenix} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Oliva} style={{objectFit:"cover",  width:"16px", height:"16px"}}/>
                          <img src={Demi} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Candice} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                          <img src={Lana} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                        </Box>
                      </Box>
                      
                    </Box>
                    
                  </Box>
                  <MoreVertIcon sx={{marginTop:"10px",color:"#89868D"}}/>
                  </Box>
                  <Box>
                    <Typography sx={{marginLeft:"10px", marginTop:"16px",fontWeight:400, fontStyle:"Regular",fontSize:"12.64px", color:"#89868D"}}>If everything I did failed which it dosen’t I
think that it actually succeeds.</Typography>
                    <Divider sx={{margin:"10px"}}/>
                    <Box sx={{display:"flex", justifyContent:"space-between", margin:"10px"}}>
                    <Box sx={{width:"52px", height:"30px",}}>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>11</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Participants</Typography>
                    </Box>
                    <Box>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>10.08.22</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Due date</Typography>
                    </Box>
                    </Box>
                  </Box>
                </Box>
              </Card>
              </Grid>
              <Grid items sx={{marginLeft:"30px", marginRight:"60px", marginTop:"25px"}}>
              <Card sx={{width:"300px", height:"200px"}}>
                <Box>
                  <Box sx={{display:"flex", width:"260px", height:"40px", justifyContent:"space-between", margin:"8px"}}>
                  <Box display={"flex"} sx={{width:"132px", height:"40px"}}><Box sx={{width:"40px", height:"40px", bgcolor:"#3467C2", alignContent:"center",borderRadius:"12px"}}><img src={Linkedin} style={{marginLeft:"15px",}}></img></Box>
                    <Box display={"flex"}>
                      <Box sx={{marginLeft:"2px"}}>
                        <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"14.22px"}}>Developer First</Typography>
                        <Box sx={{width:"72px", height:"16px", display:"flex"}}>
                          <img src={Phoenix} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Oliva} style={{objectFit:"cover",  width:"16px", height:"16px"}}/>
                          <img src={Demi} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Candice} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                          <img src={Lana} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                        </Box>
                      </Box>
                      
                    </Box>
                    
                  </Box>
                  <MoreVertIcon sx={{marginTop:"10px",color:"#89868D"}}/>
                  </Box>
                  <Box>
                    <Typography sx={{marginLeft:"10px", marginTop:"16px",fontWeight:400, fontStyle:"Regular",fontSize:"12.64px", color:"#89868D"}}>For standing out. But the time is now to be okay to be the greatest you.</Typography>
                    <Divider sx={{margin:"10px"}}/>
                    <Box sx={{display:"flex", justifyContent:"space-between", margin:"10px"}}>
                    <Box sx={{width:"52px", height:"30px",}}>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>30</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Participants</Typography>
                    </Box>
                    <Box>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>20.08.22</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Due date</Typography>
                    </Box>
                    </Box>
                  </Box>
                </Box>
              </Card>
              </Grid>
              <Grid items sx={{marginLeft:"10px", marginRight:"60px", marginTop:"25px"}}>
              <Card sx={{width:"300px", height:"200px"}}>
                <Box>
                  <Box sx={{display:"flex", width:"260px", height:"40px", justifyContent:"space-between", margin:"8px"}}>
                  <Box display={"flex"} sx={{width:"132px", height:"40px"}}><Box sx={{width:"40px", height:"40px", bgcolor:"#FFDCA6", alignContent:"center",borderRadius:"12px"}}><img src={Adobe} style={{marginLeft:"15px",}}></img></Box>
                    <Box display={"flex"}>
                      <Box sx={{marginLeft:"2px"}}>
                        <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"14.22px"}}>Looking great</Typography>
                        <Box sx={{width:"72px", height:"16px", display:"flex"}}>
                          <img src={Phoenix} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Oliva} style={{objectFit:"cover",  width:"16px", height:"16px"}}/>
                          <img src={Demi} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Candice} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                          <img src={Lana} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                        </Box>
                      </Box>
                      
                    </Box>
                    
                  </Box>
                  <MoreVertIcon sx={{marginTop:"10px",color:"#89868D"}}/>
                  </Box>
                  <Box>
                    <Typography sx={{marginLeft:"10px", marginTop:"16px",fontWeight:400, fontStyle:"Regular",fontSize:"12.64px", color:"#89868D"}}>You have the opportunity to play this game of life you need to appreciate every moment.</Typography>
                    <Divider sx={{margin:"10px"}}/>
                    <Box sx={{display:"flex", justifyContent:"space-between", margin:"10px"}}>
                    <Box sx={{width:"52px", height:"30px",}}>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>30</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Participants</Typography>
                    </Box>
                    <Box>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>02.08.22</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Due date</Typography>
                    </Box>
                    </Box>
                  </Box>
                </Box>
              </Card>
              </Grid>
              <Grid items sx={{ marginTop:"25px"}}>
              <Card sx={{width:"300px", height:"200px"}}>
                <Box>
                  <Box sx={{display:"flex", width:"260px", height:"40px", justifyContent:"space-between", margin:"8px"}}>
                  <Box display={"flex"} sx={{width:"132px", height:"40px"}}><Box sx={{width:"40px", height:"40px", bgcolor:"#E2F9FF", alignContent:"center",borderRadius:"12px"}}><img src={Photoshop} style={{marginLeft:"15px",}}></img></Box>
                    <Box display={"flex"}>
                      <Box sx={{marginLeft:"2px"}}>
                        <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"14.22px"}}>Premium Support</Typography>
                        <Box sx={{width:"72px", height:"16px", display:"flex"}}>
                          <img src={Phoenix} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Oliva} style={{objectFit:"cover",  width:"16px", height:"16px"}}/>
                          <img src={Demi} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Candice} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                          <img src={Lana} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                        </Box>
                      </Box>
                      
                    </Box>
                    
                  </Box>
                  <MoreVertIcon sx={{marginTop:"10px",color:"#89868D"}}/>
                  </Box>
                  <Box>
                    <Typography sx={{marginLeft:"10px", marginTop:"16px",fontWeight:400, fontStyle:"Regular",fontSize:"12.64px", color:"#89868D"}}>Pink is obviously a better color. Everyone born confident and everything taken away.</Typography>
                    <Divider sx={{margin:"10px"}}/>
                    <Box sx={{display:"flex", justifyContent:"space-between", margin:"10px"}}>
                    <Box sx={{width:"52px", height:"30px",}}>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>10</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Participants</Typography>
                    </Box>
                    <Box>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>02.08.22</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Due date</Typography>
                    </Box>
                    </Box>
                  </Box>
                </Box>
              </Card>
              </Grid>
              <Grid items sx={{marginLeft:"30px", marginRight:"60px", marginTop:"25px"}}>
              <Card sx={{width:"300px", height:"200px"}}>
                <Box>
                  <Box sx={{display:"flex", width:"260px", height:"40px", justifyContent:"space-between", margin:"8px"}}>
                  <Box display={"flex"} sx={{width:"132px", height:"40px"}}><Box sx={{width:"40px", height:"40px", bgcolor:"#FFDCA6", alignContent:"center",borderRadius:"12px"}}><img src={Adobe} style={{marginLeft:"15px",}}></img></Box>
                  <Box display={"flex"}>
                      <Box sx={{marginLeft:"2px"}}>
                        <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"14.22px"}}>Looking great</Typography>
                        <Box sx={{width:"72px", height:"16px", display:"flex"}}>
                          <img src={Phoenix} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Oliva} style={{objectFit:"cover",  width:"16px", height:"16px"}}/>
                          <img src={Demi} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Candice} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                          <img src={Lana} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                        </Box>
                      </Box>
                      
                    </Box>
                    
                  </Box>
                  <MoreVertIcon sx={{marginTop:"10px",color:"#89868D"}}/>
                  </Box>
                  <Box>
                    <Typography sx={{marginLeft:"10px", marginTop:"16px",fontWeight:400, fontStyle:"Regular",fontSize:"12.64px", color:"#89868D"}}>You have the opportunity to play this game of life you need to appreciate every moment.</Typography>
                    <Divider sx={{margin:"10px"}}/>
                    <Box sx={{display:"flex", justifyContent:"space-between", margin:"10px"}}>
                    <Box sx={{width:"52px", height:"30px",}}>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>30</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Participants</Typography>
                    </Box>
                    <Box>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>20.08.22</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Due date</Typography>
                    </Box>
                    </Box>
                  </Box>
                </Box>
              </Card>
              </Grid>
              <Grid items sx={{marginLeft:"10px", marginRight:"60px", marginTop:"25px"}}>
              <Card sx={{width:"300px", height:"200px"}}>
                <Box>
                  <Box sx={{display:"flex", width:"260px", height:"40px", justifyContent:"space-between", margin:"8px"}}>
                  <Box display={"flex"} sx={{width:"132px", height:"40px"}}><Box sx={{width:"40px", height:"40px", bgcolor:"#FFDAE3", alignContent:"center",borderRadius:"12px"}}><img src={Ic_logo} style={{marginLeft:"15px",}}></img></Box>
                    <Box display={"flex"}>
                      <Box sx={{marginLeft:"2px"}}>
                        <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"14.22px"}}>Design tools</Typography>
                        <Box sx={{width:"72px", height:"16px", display:"flex"}}>
                          <img src={Phoenix} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Oliva} style={{objectFit:"cover",  width:"16px", height:"16px", position:"left"}}/>
                          <img src={Demi} style={{objectFit:"cover", width:"16px", height:"16px"}}/>
                          <img src={Candice} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                          <img src={Lana} style={{objectFit:"cover", width:"16px", height:"16px" }}/>
                        </Box>
                      </Box>
                      
                    </Box>
                    
                  </Box>
                  <MoreVertIcon sx={{marginTop:"10px",color:"#89868D"}}/>
                  </Box>
                  <Box>
                    <Typography sx={{marginLeft:"10px", marginTop:"16px",fontWeight:400, fontStyle:"Regular",fontSize:"12.64px", color:"#89868D"}}>Constantly growing. We’re constantly making mistakes from which we learn and improve</Typography>
                    <Divider sx={{margin:"10px"}}/>
                    <Box sx={{display:"flex", justifyContent:"space-between", margin:"10px"}}>
                    <Box sx={{width:"52px", height:"30px",}}>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>10</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Participants</Typography>
                    </Box>
                    <Box>
                      <Typography sx={{fontSize:"12.64px", fontWeight:400, fontStyle:"Regular"}}>02.08.22</Typography>
                      <Typography sx={{fontWeight:400, fontStyle:"Regular",fontSize:"10px", color:"#89868D"}}>Due date</Typography>
                    </Box>
                    </Box>
                  </Box>
                </Box>
              </Card>
              </Grid>
              <Grid items sx={{marginTop:"25px"}}>
              <Card sx={{width:"300px", height:"200px", textAlign:"center"}}>
                <Typography>New Project</Typography>
              </Card>
              </Grid>
              </Grid>
            </Box>
          </Card>
        </Card>
        </Paper>
    )
  }