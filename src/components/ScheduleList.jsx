import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';

const schedule = [
  {
    id: 1,
    day: 'Monday',
    workoutType: 'Stretch',
    time: '8:00 AM',
    icon: <FitnessCenterIcon />,
    color: 'primary.main'
  },
  {
    id: 2,
    day: 'Tuesday',
    workoutType: 'Pilates',
    time: '8:00 AM',
    icon: <WhatshotIcon />,
    color: 'error.main'
  },
  {
    id: 3,
    day: 'Wednesday',
    workoutType: 'Yoga',
    time: '8:00 AM',
    icon: <DirectionsRunIcon />,
    color: 'success.main'
  },
];

export const ScheduleList = () => {
  return (
    <Box sx={{ p: 2 }}>
        <h2 style={{color:'grey'}}>My Schedule</h2>
      <List sx={{ width: '100%', background: 'linear-gradient(135deg, #ecbcf1ff 0%, #f5a1acff 100%)', borderRadius:'10px' }}>
        {schedule.map((item) => (
          <ListItem key={item.id} sx={{margin: '5px 10px', // Add space between items
          borderRadius: '8px'}}> 
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: item.color }}>
                {item.icon}
              </Avatar>
            </ListItemAvatar>
            <ListItemText 
              primary={item.day} 
              secondary={
                <React.Fragment>
                  <span style={{ display: 'block' }}>{item.workoutType}</span>
                  <span style={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                    {item.time}
                  </span>
                </React.Fragment>
              } 
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}