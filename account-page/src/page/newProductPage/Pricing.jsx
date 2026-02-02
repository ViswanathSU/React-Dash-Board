import { Button, Card, CardContent, Grid, Paper, TextField, Typography, Box } from "@mui/material";
export function Pricing()
{
    return(
        <Card sx={{width:"750px", height:"376px",borderRadius:"8px", ml:"250px"}}>
            <Typography variant="h4"sx={{fontSize:"20.25px", fontStyle:"Medium", fontWeight:500,textAlign:"center", marginTop:"30px"}}>Pricing</Typography>
            <Grid container sx={{marginLeft:"30px", marginTop:"30px"}}>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>Price</Typography>
                    <TextField placeholder="$100" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                </Grid>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>Currency</Typography>
                    <TextField placeholder="USD" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                </Grid>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>SKU</Typography>
                    <TextField placeholder="829672639" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                </Grid>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>Tags</Typography>
                    <TextField placeholder="In stock" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                </Grid>
            </Grid>
            <Button variant="contained" sx={{marginTop:"20px", marginLeft:"620px", width:"100px", height:"32px", bgcolor:"#6E39CB"}}>Next</Button>
        </Card>
    )
}