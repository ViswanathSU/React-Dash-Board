import { Button, Card, CardContent, Grid, Paper, TextField, Typography, Box } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
export function Media(){
    return(
    <Card sx={{width:"750px", height:"376px",borderRadius:"8px", ml:"250px"}}>
        <Typography variant="h4"sx={{fontSize:"20.25px", fontStyle:"Medium", fontWeight:500,textAlign:"center", marginTop:"30px"}}>Media</Typography>
        <Box
                      sx={{
                        border: "2px dashed #aaa",
                        borderRadius: 2,
                        width:"560px",
                        height: "200px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "#DBDCDE",
                        marginTop:"20px",
                        marginLeft:"100px"
                      }}
                    >
                      <CloudUploadIcon sx={{ mb: 1, width:"64px", height:"64px",color: "#6E39CB"}} />
                      <Typography fontWeight={600}>Drop your image here or Browse</Typography>
                      <Typography color="text.secondary" fontSize={13}>
                        Support: JPG, JPEG, PNG
                      </Typography>
                    </Box>
            <Button variant="contained" sx={{marginTop:"20px", marginLeft:"620px", width:"100px", height:"32px", bgcolor:"#6E39CB"}}>Next</Button>
    </Card>
    )
}