import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import { Toolbar } from '@mui/material';
import { QuestionMark, QuestionMarkOutlined } from '@mui/icons-material';
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded';

export default function TemporaryDrawer() {
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <List>
        {['Overview', 'Workout', 'Diet Plan', 'Goals','My Schedule',"Progress"].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {['Help', 'Logout'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <QuestionMarkOutlined /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <div>
      {/* <Button onClick={toggleDrawer(true)}>Open drawer</Button> */}
      <Drawer open={true} variant='permanent' sx={{
    '& .MuiDrawer-paper': {
      background: 'linear-gradient(135deg, #ecbcf1ff 0%, #f5a1acff 100%)',
      border: 'none',
      boxShadow: '4px 0 20px rgba(0,0,0,0.1)',
      width: 240,
      boxSizing: 'border-box',
      overflowX: 'hidden',
    }
  }}>
        <Toolbar/>
        {DrawerList}
      </Drawer>
    </div>
  );
}
