import { Button, Card, CardContent, Grid, Paper, TextField, Typography, Box } from "@mui/material";
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
export function Account(){
    return(

    <Card sx={{width:"750px", height:"640px", marginLeft:"332px"}}>
        <CardContent>
            <Box sx={{display:"flex", flexDirection:"column", justifyContent:"center", width:"418px", height:"73px", marginBottom:"30px", marginLeft:"150px", textAlign:"center"}}>
                <Typography variant="h4" sx={{fontSize:"20.25px", fontStyle:"Medium", fontWeight:500,marginBottom:"10px"}}>What are you doing? (checkboxes)</Typography>
                <Typography sx={{fontSize:"14.22px", fontStyle:"Regular", fontWeight:"400",}}>Give us more detail about you. What do you enjoy doing in 
your spare time?</Typography>
            </Box>
            <Grid container sx={{marginTop:"30px", marginLeft:"153px", width:"445px", height:"445px"}}>
                <Card sx={{width:"129px", height:"120px", borderRadius:"8px", p:"20px", gap:"15px",display:"flex", flexDirection:"column"  }}>
                    <Box sx={{width:"30px", height:"30px", borderRadius:"10px", bgcolor:"#d2a9e0"}}><PeopleAltIcon sx={{color:"#6E39CB", marginTop:"4px",marginLeft:"4px"}}/></Box><Typography>Design</Typography>
                </Card>
                <Card sx={{width:"129px", height:"120px", borderRadius:"8px", p:"20px", gap:"15px",marginLeft:"20px",display:"flex", flexDirection:"column"}}>
                    <Box sx={{width:"30px", height:"30px", borderRadius:"10px", bgcolor:"#d2a9e0"}}><PeopleAltIcon sx={{color:"#6E39CB", marginTop:"4px",marginLeft:"4px"}}/></Box><Typography>Develop</Typography>
                </Card>
                <Card sx={{width:"129px", height:"120px", borderRadius:"8px", p:"20px", gap:"15px",marginLeft:"20px",display:"flex", flexDirection:"column"}}>
                    <Box sx={{width:"30px", height:"30px", borderRadius:"10px", bgcolor:"#d2a9e0"}}><PeopleAltIcon sx={{color:"#6E39CB", marginTop:"4px",marginLeft:"4px"}}/></Box><Typography>Code</Typography>
                </Card>
                <Card sx={{width:"129px", height:"120px", borderRadius:"8px", p:"20px", gap:"15px",}}>
                    <Box sx={{width:"30px", height:"30px", borderRadius:"10px", bgcolor:"#d2a9e0"}}><PeopleAltIcon sx={{color:"#6E39CB", marginTop:"4px",marginLeft:"4px"}}/></Box><Typography>Design</Typography>
                </Card>
                <Card sx={{width:"129px", height:"120px", borderRadius:"8px", p:"20px", gap:"15px",marginLeft:"20px",display:"flex", flexDirection:"column"}}>
                    <Box sx={{width:"30px", height:"30px", borderRadius:"10px", bgcolor:"#d2a9e0"}}><PeopleAltIcon sx={{color:"#6E39CB", marginTop:"4px",marginLeft:"4px"}}/></Box><Typography>Develop</Typography>
                </Card>
                <Card sx={{width:"129px", height:"120px", borderRadius:"8px", p:"20px", gap:"15px",marginLeft:"20px",display:"flex", flexDirection:"column"}}>
                    <Box sx={{width:"30px", height:"30px", borderRadius:"10px", bgcolor:"#d2a9e0"}}><PeopleAltIcon sx={{color:"#6E39CB", marginTop:"4px",marginLeft:"4px"}}/></Box><Typography>Code</Typography>
                </Card>
                <Card sx={{width:"129px", height:"120px", borderRadius:"8px", p:"20px", gap:"15px",display:"flex", flexDirection:"column"}}>
                    <Box sx={{width:"30px", height:"30px", borderRadius:"10px", bgcolor:"#d2a9e0"}}><PeopleAltIcon sx={{color:"#6E39CB", marginTop:"4px",marginLeft:"4px"}}/></Box><Typography>Design</Typography>
                </Card>
                <Card sx={{width:"129px", height:"120px", borderRadius:"8px", p:"20px", gap:"15px",marginLeft:"20px",display:"flex", flexDirection:"column"}}>
                    <Box sx={{width:"30px", height:"30px", borderRadius:"10px", bgcolor:"#d2a9e0"}}><PeopleAltIcon sx={{color:"#6E39CB", marginTop:"4px",marginLeft:"4px"}}/></Box><Typography>Develop</Typography>
                </Card>
                <Card sx={{width:"129px", height:"120px", borderRadius:"8px", p:"20px", gap:"15px",marginLeft:"20px",display:"flex", flexDirection:"column"}}>
                    <Box sx={{width:"30px", height:"30px", borderRadius:"10px", bgcolor:"#d2a9e0"}}><PeopleAltIcon sx={{color:"#6E39CB", marginTop:"4px",marginLeft:"4px"}}/></Box><Typography>Code</Typography>
                </Card>
            </Grid>
           <Box sx={{ mt: "20px", width: "100%" }}>
          <Button
            variant="contained"
            onClick={() => setStep("address")}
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