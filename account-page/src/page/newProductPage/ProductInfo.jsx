import { Button, Card, CardContent, Grid, Paper, TextField, Typography, Box } from "@mui/material";
export function ProductInfo()
{
    return(
        <Card sx={{width:"750px", height:"461px", borderRadius:"8px", ml:"250px", }}>
            <Typography variant="h4"sx={{fontSize:"20.25px", fontStyle:"Medium", fontWeight:500,textAlign:"center", marginTop:"30px"}}>Product Information</Typography>
            <Grid container sx={{marginLeft:"30px", marginTop:"30px"}}>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>Name</Typography>
                    <TextField placeholder="Off-White" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                </Grid>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>Weight</Typography>
                    <TextField placeholder="42" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                </Grid>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>Sizes</Typography>
                    <TextField placeholder="Large" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                </Grid>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>Category</Typography>
                    <TextField placeholder="Clothing" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                </Grid>
                <Grid items sx={{marginRight:"30px", marginBottom:"30px"}}>
                    <Typography sx={{fontWeight:400, fontSize:"14.22px", fontStyle:"Regular"}}>Description</Typography>
                    <TextField placeholder="Some initial bold text" sx={{width:"330px", height:"46px", borderRadius:"8px"}}></TextField>
                </Grid>
            </Grid>
            <Button variant="contained" sx={{marginTop:"20px", marginLeft:"620px", width:"100px", height:"32px", bgcolor:"#6E39CB"}}>Next</Button>
        </Card>
    )
}