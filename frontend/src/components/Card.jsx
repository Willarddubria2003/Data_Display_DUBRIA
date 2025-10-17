import Profile from '../assets/profile.jpg'
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CardActions,
} from "@mui/material";

export default function CardDemo() {
  return (
    <Card sx={{ maxWidth: 375 }}>
      <CardMedia
        component="img"
        height="170"
        image={Profile}
        alt="Sample Product"
        sx={{
          objectFit: "contain"
        }}
      />

      <CardContent>
        <Typography gutterBottom variant="h5">
          Product Title
        </Typography>
        <Typography variant="body2" color="text.secondary">
          This is an example of a Material UI Card. It is commonly used to
          display product or profile details.
        </Typography>
      </CardContent>

      <CardActions>
        <Button size="small" variant="contained">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  );
}
