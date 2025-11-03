
import React, { use } from 'react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';

import { getActivityDetails } from '../services/api';

import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ScheduleIcon from '@mui/icons-material/Schedule';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import SecurityIcon from '@mui/icons-material/Security';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

// Import other Material-UI components
import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  Divider, 
  Grid, 
  Paper, 
  Stack 
} from '@mui/material';

const ActivityDetails = () => {

    const id = useParams();
    const [activity,setActivity] = useState(null);
    const[recommendation, setRecommendation] = useState(null);


    useEffect(() => {
        const fetchActivityDetails = async() => {
            try{
                console.log("id_____",id.id);
                const response = await getActivityDetails(id.id);
                console.log("Activity Details Response:", response.data);
                setActivity(response.data);
                setRecommendation(response.data.recommendation);
            }catch(error){
                console.error("Failed to fetch activity details:", error);
            }
        }
        fetchActivityDetails();
    },[id]);  
    
    console.log("Activity State:", activity);
    // if(!activity){  
    //     return <div>Loading...</div>;
    // }


  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto', my: 2 }}>
  {/* Activity Details Card */}
  <Card 
    sx={{ 
      mb: 3, 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      borderRadius: 3,
      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.15)'
      }
    }}
  >
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <FitnessCenterIcon sx={{ mr: 2, fontSize: 32 }} />
        <Typography variant="h5" fontWeight="bold">
          Activity Details
        </Typography>
      </Box>
      
      {activity && (
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={4}>
            <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
              <AccessTimeIcon sx={{ mb: 1, opacity: 0.8 }} />
              <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>TYPE</Typography>
              <Typography variant="h6" fontWeight="bold">{activity.type}</Typography>
            </Box>
          </Grid>
          
          <Grid item xs={12} sm={4}>
            <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
              <ScheduleIcon sx={{ mb: 1, opacity: 0.8 }} />
              <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>DURATION</Typography>
              <Typography variant="h6" fontWeight="bold">{activity.duration} minutes</Typography>
            </Box>
          </Grid>
          
          <Grid item xs={12} sm={4}>
            <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
              <LocalFireDepartmentIcon sx={{ mb: 1, opacity: 0.8 }} />
              <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>CALORIES</Typography>
              <Typography variant="h6" fontWeight="bold">{activity.caloriesBurned}</Typography>
            </Box>
          </Grid>
        </Grid>
      )}
    </CardContent>
  </Card>

  {/* AI Recommendation Card */}
  {recommendation && (
    <Card 
      sx={{ 
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        color: 'white',
        borderRadius: 3,
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.15)'
        }
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <AutoAwesomeIcon sx={{ mr: 2, fontSize: 32 }} />
          <Typography variant="h5" fontWeight="bold">
            AI Recommendation
          </Typography>
        </Box>

        {/* Analysis Section */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <AnalyticsIcon sx={{ mr: 1 }} />
            <Typography variant="h6" fontWeight="600">Performance Analysis</Typography>
          </Box>
          <Paper 
            sx={{ 
              p: 2, 
              bgcolor: 'rgba(255,255,255,0.1)', 
              borderRadius: 2,
              border: '1px solid rgba(255,255,255,0.2)'
            }}
          >
            <Typography paragraph sx={{ mb: 0, lineHeight: 1.6 }}>
              {activity.recommendation}
            </Typography>
          </Paper>
        </Box>

        <Divider sx={{ my: 3, bgcolor: 'rgba(255,255,255,0.3)' }} />

        {/* Improvements Section */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <TrendingUpIcon sx={{ mr: 1 }} />
            <Typography variant="h6" fontWeight="600">Areas for Improvement</Typography>
          </Box>
          <Stack spacing={1}>
            {activity?.improvements?.map((improvement, index) => (
              <Paper 
                key={index}
                sx={{ 
                  p: 2, 
                  bgcolor: 'rgba(255,255,255,0.1)', 
                  borderRadius: 2,
                  border: '1px solid rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'flex-start'
                }}
              >
                <CheckCircleOutlineIcon sx={{ mr: 1, mt: 0.25, fontSize: 18, opacity: 0.8 }} />
                <Typography sx={{ lineHeight: 1.6 }}>{improvement}</Typography>
              </Paper>
            ))}
          </Stack>
        </Box>

        <Divider sx={{ my: 3, bgcolor: 'rgba(255,255,255,0.3)' }} />

        {/* Suggestions Section */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <LightbulbIcon sx={{ mr: 1 }} />
            <Typography variant="h6" fontWeight="600">Personalized Suggestions</Typography>
          </Box>
          <Stack spacing={1}>
            {activity?.suggestions?.map((suggestion, index) => (
              <Paper 
                key={index}
                sx={{ 
                  p: 2, 
                  bgcolor: 'rgba(255,255,255,0.1)', 
                  borderRadius: 2,
                  border: '1px solid rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'flex-start'
                }}
              >
                <StarBorderIcon sx={{ mr: 1, mt: 0.25, fontSize: 18, opacity: 0.8 }} />
                <Typography sx={{ lineHeight: 1.6 }}>{suggestion}</Typography>
              </Paper>
            ))}
          </Stack>
        </Box>

        <Divider sx={{ my: 3, bgcolor: 'rgba(255,255,255,0.3)' }} />

        {/* Safety Guidelines Section */}
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <SecurityIcon sx={{ mr: 1 }} />
            <Typography variant="h6" fontWeight="600">Safety Guidelines</Typography>
          </Box>
          <Stack spacing={1}>
            {activity?.safety?.map((safety, index) => (
              <Paper 
                key={index}
                sx={{ 
                  p: 2, 
                  bgcolor: 'rgba(255,255,255,0.1)', 
                  borderRadius: 2,
                  border: '1px solid rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'flex-start'
                }}
              >
                <WarningAmberIcon sx={{ mr: 1, mt: 0.25, fontSize: 18, opacity: 0.8 }} />
                <Typography sx={{ lineHeight: 1.6 }}>{safety}</Typography>
              </Paper>
            ))}
          </Stack>
        </Box>
      </CardContent>
    </Card>
  )}
</Box>
  )
}

export default ActivityDetails;