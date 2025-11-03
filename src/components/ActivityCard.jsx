import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';

const cards = [
  {
    id: 1,
    title: 'Workout',
    description: '4hrs',
    icon: FitnessCenterIcon,
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    id: 2,
    title: 'Calories',
    description: '1800 kcl',
    icon: WhatshotIcon,
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    id: 3,
    title: 'Steps',
    description: '5000 steps',
    icon: DirectionsRunIcon,
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
];

function SelectActionCard() {
  const [selectedCard, setSelectedCard] = React.useState(null);
  
  return (
    <Box
      sx={{
        width: '100%',
        height: '35%',
        display: 'grid',
        marginTop: '20px',
        marginLeft: '20px',
        borderRadius: 10,
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(200px, 100%), 1fr))',
        gap: 3,
      }}
    >
      {cards.map((card) => (
        <Card key={card.id} sx={{ borderRadius: '10px' }}>
          <CardActionArea
            onClick={() => setSelectedCard(card.id)}
            data-active={selectedCard === card.id ? true : undefined}
            sx={{
              height: '100%',
              // Default state (not active)
              background: card.color,
              color: 'white',
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: 'action.hover',
                transform: 'translateY(-2px)',
              },
              // Active state
              '&[data-active]': {
                background: card.color, // Use 'background' instead of 'backgroundColor'
                color: 'white',
                transform: 'translateY(-4px)',
                boxShadow: 4,
                '&:hover': {
                  background: card.color,
                  opacity: 0.9,
                  transform: 'translateY(-5px)',
                },
                '& .MuiTypography-body2': {
                  color: 'rgba(255, 255, 255, 0.8)',
                }
              },
            }}
          >
            <CardContent 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center'
              }}
            >
              <card.icon sx={{ fontSize: 40, mb: 2 }} />
              <Typography variant="h5" component="div" gutterBottom>
                {card.title}
              </Typography>
              <Typography variant="body2">
                {card.description}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      ))}
    </Box>
  );
}

export default SelectActionCard;