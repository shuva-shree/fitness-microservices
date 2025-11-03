import AccessTimeIcon from '@mui/icons-material/AccessTime';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovement';
import PoolIcon from '@mui/icons-material/Pool';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import DirectionsWalkIcon from '@mui/icons-material/DirectionsWalk';
// Helper function to get activity color
const getActivityColor = (type) => {
  const colors = {
    RUNNING: '#ff6b6b',
    WALKING: '#4ecdc4',
    CYCLING: '#45b7d1',
    SWIMMING: '#96ceb4',
    WEIGHT_TRAINING: '#feca57',
    YOGA: '#ff9ff3'
  };
  return colors[type] || '#778ca3';
};

// Helper function to get activity icon
const getActivityIcon = (type) => {
  const icons = {
    RUNNING: <DirectionsRunIcon sx={{ color: getActivityColor(type) }} />,
    WALKING: <DirectionsWalkIcon sx={{ color: getActivityColor(type) }} />,
    CYCLING: <DirectionsBikeIcon sx={{ color: getActivityColor(type) }} />,
    SWIMMING: <PoolIcon sx={{ color: getActivityColor(type) }} />,
    WEIGHT_TRAINING: <FitnessCenterIcon sx={{ color: getActivityColor(type) }} />,
    YOGA: <SelfImprovementIcon sx={{ color: getActivityColor(type) }} />
  };
  return icons[type] || <FitnessCenterIcon sx={{ color: getActivityColor(type) }} />;
};

// Helper function to format activity type
const formatActivityType = (type) => {
  return type.charAt(0) + type.slice(1).toLowerCase().replace('_', ' ');
};

// Helper function to format date
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export {
  getActivityColor,
  getActivityIcon,
  formatActivityType,
  formatDate
};