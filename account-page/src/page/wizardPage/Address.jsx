import { Button, Card, CardContent, Grid, Paper, TextField, Typography, Box } from "@mui/material";

export function Address(){
    return(
    <Card sx={{width:"750px", height:"405px", marginLeft:"332px"}}>
        <CardContent>
            <Box sx={{display:"flex", flexDirection:"column", justifyContent:"center", width:"418px", height:"73px", marginBottom:"30px", marginLeft:"150px", textAlign:"center"}}>
            <Typography variant="h4" sx={{fontSize:"20.25px", fontStyle:"Medium", fontWeight:500,marginBottom:"10px"}}>Are you living in nice area?</Typography>
            <Typography sx={{fontSize:"14.22px", fontStyle:"Regular", fontWeight:"400",}}>One thing I love about the later sunsets is the chance to go for a walk
through the neighborhood woods before dinner</Typography>
            </Box>
            <Grid container sx={{marginLeft:"20px"}}>
                <Grid items sx={{marginRight:"10px", mb:"20px"}}>
                    <Typography sx={{fontSize:"14.22px",fontStyle:"Regular", fontWeight:"400",}}>Street name</Typography>
                    <TextField placeholder="Soft" disabled="true" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                </Grid>
                <Grid items sx={{mb:"20px"}}>
                    <Typography sx={{fontSize:"14.22px",fontStyle:"Regular", fontWeight:"400"}}>Street no</Typography>
                    <TextField placeholder="197" disabled="true" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                </Grid>
                <Grid items sx={{marginRight:"10px", mb:"20px"}}>
                    <Typography sx={{fontSize:"14.22px",fontStyle:"Regular", fontWeight:"400"}}>City</Typography>
                    <TextField placeholder="Berlin" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                </Grid>
                <Grid items >
                    <Typography sx={{fontSize:"14.22px",fontStyle:"Regular", fontWeight:"400"}}>Country</Typography>
                    <TextField placeholder="Germany" disabled="true" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                </Grid>
            </Grid>
            <Box sx={{marginTop:"10px", width:"100%",marginLeft:"20px"}}><Button variant="contained" sx={{marginLeft:"569px",textTransform:"none", width:"100px", height:"32px", bgcolor:"#6E39CB"}} >Send</Button></Box>
        </CardContent>
    </Card>
    )
}