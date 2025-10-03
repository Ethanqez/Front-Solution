import { Box, List, ListItemIcon, ListItemText, ListItem, ListItemButton, Divider } from "@mui/material";

export default function NavListDrawe({ navArrayLinks }) {
    return (
        <Box sx={{ width: 250 }}>
            <Divider />
            <nav>
                <List>
                    {navArrayLinks.map(item => (
                        <ListItem disablePadding key={item.title}>
                            <ListItemButton component="a" href={item.path}>
                                <ListItemIcon>{item.icon}</ListItemIcon>
                                <ListItemText>{item.title}</ListItemText>
                            </ListItemButton>
                        </ListItem>
                    ))
                    }
                </List>
            </nav>
        </Box>
    );
}