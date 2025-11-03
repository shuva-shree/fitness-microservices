import ResponsiveAppBar from '../components/AppBar'
import React from 'react'
import TemporaryDrawer from '../components/SideDrawer';
import { Box, Toolbar } from '@mui/material';
import TrackActivity  from '../components/TrackActivity';
import ActivityCard from '../components/ActivityCard';
import { ScheduleList } from '../components/ScheduleList';
import { GoalList } from '../components/GoalList';
import BarsDataset from '../components/AnalyticsDashboard';
 const HomePage = () => {
  return (
    <div style={{background:'#eceaeaff'}}>
         <Box sx={{ display: 'flex' }}>
            <TemporaryDrawer/>
            
            {/* <Toolbar/> */}
            <Box component="main" sx={{ flexGrow: 1,marginLeft: '240px' }}>
                <ResponsiveAppBar/>
                {/* Toolbar for proper spacing under AppBar */}
                {/* <Toolbar /> */}
                <Box sx={{ 
        display: 'flex', 
        height: 'calc(100vh - 64px)',
        flexDirection: 'row'
    }}>
                <Box sx={{ 
                flex: '2', // This takes 2/3 of the space
                display: 'flex', 
                flexDirection: 'column',
                maxHeight: '100%', 
                overflow: 'auto', 
                padding: '20px'
            }}>
                <TrackActivity />
                <ActivityCard />
                <BarsDataset/>
                </Box>
            
            {/* 1/3 Section - Right side */}
                <Box sx={{ 
                    flex: '1', // This takes 1/3 of the space
                    flexDirection: 'row',
                    maxHeight: '100%',
                    overflow: 'auto'
                }}>
                    <ScheduleList />
                    <GoalList/>
                </Box>
                </Box>
            </Box>
        </Box>
    </div>
  )
}
export default HomePage;