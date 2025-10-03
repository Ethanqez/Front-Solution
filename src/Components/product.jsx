import styled from "@emotion/styled"
import { Button, Paper, Typography } from "@mui/material"
import { Box } from "@mui/system"

export default function product() {
        const Img = styled("img")({
            width: 200,
            height: "100%",
            objectFit: "cover",
            objectPoisition: "center"
        });

    return <Paper
    sx={{display:"flex", 
        alignItems:"center", 
        gap:2, 
        overflow:"hidden", 
        mt:5
    }}
    > 
        <Img src="https://via.placeholder.com/200" alt="La img ma insana"/> 
        <Box sx={{flexGrow:1, display:"grid", p:3, gap:2}}>
            <Typography variant="h4">Product Name</Typography>
            <Typography variant="body1">Product Description</Typography>
            <Button variant="contained">Add Card</Button>
        </Box>
        <Box 
        sx={{p:2}}
        component="p"> 
            $100.99
        </Box>
    </Paper>
}