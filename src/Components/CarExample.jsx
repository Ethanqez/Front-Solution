import {Button, Card, CardActionArea, CardActions, CardContent, CardMedia, Typography} from "@mui/material"

export default function CarExample() {
    return (
        <Card
        sx={{transition:"0.2s", "&:hover": {transform: "scale(1.032)"}}}>
            <CardActionArea>
                <CardMedia component="img" 
            image="https://placehold.co/1000x200"
            height="200"
            alt="Cualquier wbda" 
            />
            <CardContent>
                <Typography variant="h5">Card Title</Typography>
                <Typography component="p" variant="body2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum sit optio illo placeat dolorem itaque voluptas repellendus tempore, excepturi incidunt sint dolorum. Esse aspernatur hic eligendi saepe! Ipsa, deserunt delectus!</Typography>
            </CardContent>
            </CardActionArea>
            
            <CardActions>
                <Button variant="contained">Add</Button>
                <Button color="error">Remove</Button>
            </CardActions>
        </Card>
    )
}