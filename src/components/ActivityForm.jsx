import { Box, Button, CssBaseline, FormControl } from '@mui/material';
import React from 'react'
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { addActivity } from '../services/api';
import { Card, CardContent, Grid, Typography } from '@mui/material';
import { useNavigate } from 'react-router';
import { getActivityColor, getActivityIcon, formatActivityType, formatDate } from '../utils/ActivityUtils';

 const ActivityForm = ({onActivityAdded}) => {

    const[activity, setActivity] = React.useState({
        type:"RUNNING", duration:'', caloriesBurned:'',
        additionalMetrics:{}
    });

    const handleSubmit = async(event) => {
        event.preventDefault();
        try{
            await addActivity(activity);
            onActivityAdded();
            setActivity({
                type:"RUNNING", duration:'', caloriesBurned:'',
                additionalMetrics:{}
            });
        } catch (error){
            console.error("Failed to add activity:", error);
        }

    }
    const handleChange = (field, value) => {
  // Define which fields belong in additionalMetrics
  const additionalMetricsFields = ['steps', 'distance', 'heartRate', 'elevation']; // add others as needed
  
  if (additionalMetricsFields.includes(field)) {
    setActivity({
      ...activity,
      additionalMetrics: {
        ...activity.additionalMetrics,
        [field]: value
      }
    });
  } else {
    setActivity({
      ...activity,
      [field]: value
    });
  }
};

  return (
     <Card 
      elevation={3} 
      sx={{ 
        maxWidth: 800, 
        margin: '20px auto', 
        padding: 3,
        borderRadius: 2
      }}
    >
      <CardContent>
        <Typography 
          variant="h5" 
          component="h2" 
          gutterBottom 
          sx={{ 
            fontWeight: 'bold',
            color: '#d46fb6ff',
            textAlign: 'center',
            mb: 3
          }}
        >
          Add New Activity
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          {/* Activity Type */}
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel id="activity-type-label">Activity Type</InputLabel>
            <Select
              labelId="activity-type-label"
              value={activity.type}
              label="Activity Type"
              onChange={(event) => handleChange('type', event.target.value)}
            >
              <MenuItem value="RUNNING">Running</MenuItem>
              <MenuItem value="WALKING">Walking</MenuItem>
              <MenuItem value="CYCLING">Cycling</MenuItem>
              <MenuItem value="SWIMMING">Swimming</MenuItem>
              <MenuItem value="WEIGHT_TRAINING">Weight Training</MenuItem>
              <MenuItem value="YOGA">Yoga</MenuItem>
            </Select>
          </FormControl>

          <Grid container spacing={3}>
            {/* Duration */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Duration (minutes)"
                type="number"
                value={activity.duration}
                onChange={(event) => handleChange('duration', event.target.value)}
                inputProps={{ min: 1 }}
              />
            </Grid>

            {/* Calories Burned */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Calories Burned"
                type="number"
                value={activity.caloriesBurned}
                onChange={(event) => handleChange('caloriesBurned', event.target.value)}
                inputProps={{ min: 0 }}
              />
            </Grid>

            {/* Steps - Only show for running/walking */}
            {(activity.type === 'RUNNING' || activity.type === 'WALKING') && (
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Steps"
                  type="number"
                  value={activity.additionalMetrics.steps}
                  onChange={(event) => handleChange('steps', event.target.value)}
                  inputProps={{ min: 0 }}
                />
              </Grid>
            )}

            {/* Distance - Optional field */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Distance (km)"
                type="number"
                color='d46fb6ff'
                value={activity.additionalMetrics.distance || ''}
                onChange={(event) => handleChange('distance', event.target.value)}
                inputProps={{ min: 0, step: 0.1 }}
              />
            </Grid>
          </Grid>

          {/* Submit Button */}
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            color: '#d46fb6ff',
            mt: 4 
          }}>
            <Button 
              variant="contained" 
              type="submit"
              size="large"
              sx={{
                minWidth: 200,
                py: 1.5,
                fontSize: '1.1rem',
                backgroundColor: '#d46fb6ff',
                
              }}
            >
              Add Activity
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}
export default ActivityForm;