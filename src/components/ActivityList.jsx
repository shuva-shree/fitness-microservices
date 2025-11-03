import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom'; // Use 'react-router-dom'
import { Card, CardContent, Grid, Typography, Box, CircularProgress, Alert } from '@mui/material';
import { getActivities } from '../services/api';
import { getActivityColor, getActivityIcon, formatActivityType, formatDate } from '../utils/ActivityUtils';
import { useNavigate } from 'react-router';
import { Icon } from '@mui/material';

const ActivityList = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchActivities = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getActivities();
      console.log('API Response:', response.data);
      setActivities(response.data);
    } catch (error) {
      console.error("Failed to fetch activities:", error);
      setError("Failed to load activities. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  // Add loading state
  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <CircularProgress />
      </Box>
    );
  }

  // Add error state
  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    );
  }

  // Add empty state
  if (activities.length === 0) {
    return (
      <Box textAlign="center" py={4}>
        <Typography variant="h6" color="text.secondary">
          No activities found
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Start tracking your first activity!
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={4} sx={{
    width: '100%',
    margin: 0,
    columnCount: 3,
    flexWrap: 'wrap' // Force wrapping
  }}> {/* Reduced spacing for better fit */}
  {console.log("Sorted Activities:",activities)}
      {activities.sort((a, b) => b.createdAt - a.createdAt)
      .map((activity) => (
        <Grid item xs={12} sm={6} md={2} lg={3} key={activity.id} sx={{
        display: 'flex',
        flexBasis: 'content' // Prevent flex growth
      }}> {/* Better responsive breakpoints */}
          <Card 
            sx={{
              cursor: 'pointer',
              height: '100%',
              minWidth: '250px',
            //   minHeight:'200px', // Ensure consistent height
              transition: 'all 0.2s ease',
              '&:hover': {
                transform: 'translateY(-2px)', // Better hover effect
                boxShadow: 4
              },
              borderLeft: `4px solid ${getActivityColor(activity.type)}`
            }}
            onClick={() => navigate(`/activities/${activity.id}`)}
          >
            <CardContent>
              {/* Activity Header with Icon */}
              <Box display="flex" alignItems="center" mb={2}>
                <Box sx={{ color: getActivityColor(activity.type), mr: 1 }}>
                  {getActivityIcon(activity.type)}
                </Box>
                <Typography 
                  variant="h6" 
                  sx={{ 
                    color: getActivityColor(activity.type),
                    fontWeight: 'bold'
                  }}
                >
                  {formatActivityType(activity.type)}
                </Typography>
              </Box>
              
              {/* Activity Details */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Duration:
                </Typography>
                <Typography variant="body2" fontWeight="bold">
                  {activity.duration} min
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Calories:
                </Typography>
                <Typography variant="body2" fontWeight="bold" color="error.main">
                  {activity.caloriesBurned}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Steps:
                </Typography>
                <Typography variant="body2" fontWeight="bold" color="error.main">
                  {activity.caloriesBurned}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Distance:
                </Typography>
                <Typography variant="body2" fontWeight="bold" color="error.main">
                  {activity.caloriesBurned}
                </Typography>
              </Box>

              {/* Date if available */}
              {activity.date && (
                <Typography variant="caption" color="text.disabled" sx={{ mt: 1, display: 'block' }}>
                  {formatDate(activity.date)}
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default ActivityList;