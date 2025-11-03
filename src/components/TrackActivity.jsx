

import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { useNavigate } from 'react-router';
import { colors } from '@mui/material';



export default function TrackActivity() {
    const navigate = useNavigate();
 const handleClick = () => {
    navigate('/activities'); // Navigate to ActivityForm page
  };

  return (
    <React.Fragment >
      <CssBaseline />
      {/* <Container  sx={{border:'2px', borderRadius:'20px', marginTop:'20px'}} > */}
        <Box sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
            height: '160px' ,padding:'2px', 
            paddingRight:0,paddingLeft:'50px',
            marginLeft:'20px',
            borderRadius:'20px'}} 
            onClick={handleClick}>
            <h2 style={{ color: 'white' }}>Track Your Daily Activities</h2>
            <p style={{ color: 'white' }}>Log your workouts, monitor your progress, and stay motivated on your fitness journey!</p>
        </Box>

      {/* </Container> */}

    
    </React.Fragment>
  );
}
