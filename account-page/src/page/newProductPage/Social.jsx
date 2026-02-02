import { Button, Card, CardContent, Grid, Paper, TextField, Typography, Box } from "@mui/material";

export function Social()
{
    return(
        <Card sx={{width:"750px", height:"461px",borderRadius:"8px", ml:"250px"}}>
            <Typography variant="h4"sx={{fontSize:"20.25px", fontStyle:"Medium", fontWeight:500,textAlign:"center", marginTop:"30px"}}>Social</Typography>
            <Grid container sx={{marginLeft:"30px", marginTop:"30px"}}>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Box>
                        <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>Facebook Account</Typography>
                        <TextField placeholder="@warner" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                    </Box>
                </Grid>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Box>
                        <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>Instagram Account</Typography>
                        <TextField placeholder="@warner" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                    </Box>
                </Grid>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Box>
                        <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>LinkedIn Account</Typography>
                        <TextField placeholder="@warner" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                    </Box>
                </Grid>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Box>
                        <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>Dribble Account</Typography>
                        <TextField placeholder="@warner" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                    </Box>
                </Grid>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Box>
                        <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>Behance Account</Typography>
                        <TextField placeholder="@warner" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                    </Box>
                </Grid>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Box>
                        <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>UI8 Account</Typography>
                        <TextField placeholder="@warner" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                    </Box>
                </Grid>
            </Grid>
            <Button variant="contained" sx={{marginTop:"20px", marginLeft:"620px", width:"100px", height:"32px", bgcolor:"#6E39CB"}}>Next</Button>
        </Card>
    )
}