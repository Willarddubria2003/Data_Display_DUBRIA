import {
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";

export default function ListDemo() {
  return (
    <List>
      <ListItem>
        <ListItemAvatar>
          <Avatar>
            <PersonIcon />
          </Avatar>
        </ListItemAvatar>
        <ListItemText primary="John Doe" secondary="Software Engineer" sx={{ color: "black"}}/>
      </ListItem>

      <ListItem>
        <ListItemAvatar>
          <Avatar>
            <PersonIcon />
          </Avatar>
        </ListItemAvatar>
        <ListItemText primary="Jane Smith" secondary="UI Designer" sx={{ color: "black"}}/>
      </ListItem>
    </List>
  );
}
