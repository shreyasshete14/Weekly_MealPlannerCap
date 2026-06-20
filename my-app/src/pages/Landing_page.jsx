import '../land.css';
import { Link } from "react-router-dom"; 
import React from 'react';
import { 
  Container, 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Grid, 
  Card, 
  CardMedia, 
  CardContent, 
  CardActions,
  TextField,
  Box,
  Paper
} from '@mui/material';
import { 
  Facebook as FacebookIcon, 
  Twitter as TwitterIcon, 
  Instagram as InstagramIcon 
} from '@mui/icons-material';

const LandingPage = () => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Navbar - Unchanged */}
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar>
          <Typography 
            variant="h4" 
            sx={{ 
              flexGrow: 1, 
              fontWeight: 'bold', 
              color: '#2e7d32' 
            }}
          >
            HealthyMeal
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button color="inherit">Home</Button>
            <Button color="inherit">Browse Meals</Button>
            <Button color="inherit">Meal Plans</Button>
            <Button color="inherit">Nutrition</Button>
            <Button variant="contained" color="success" component={Link} to="/login" >Sign In</Button>
            <Button variant="outlined" color="success" component={Link} to="/Signup" >Register</Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Hero Section - Unchanged */}
      <Box 
        sx={{ 
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(./public//images//pic1.jpg)', 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white',
          textAlign: 'center',
          py: 10
        }}
      >
        <Container maxWidth="md">
          <Typography 
            variant="h2" 
            gutterBottom 
            sx={{ fontWeight: 'bold', color: 'white' }}
          >
            Your Personalized Meal Plan for a Healthier Life
          </Typography>
          <Button 
            variant="contained" 
            color="success" 
            size="large" 
            sx={{ mt: 3 }}
          >
            Get Started Today
          </Button>
        </Container>
      </Box>

      {/* Meal Categories - Updated */}
      <Container sx={{ py: 6 }}>
        <Typography 
          variant="h4" 
          align="center" 
          gutterBottom 
          sx={{ fontWeight: 'bold', mb: 4 }}
        >
          Explore Meal Categories
        </Typography>
        <Grid container spacing={4}>
          {[
            { 
              title: 'Vegan Meals', 
              description: 'Plant-based goodness for a balanced diet.',
              image: './public//images//vegan.png'
            },
            { 
              title: 'Keto Friendly', 
              description: 'Low-carb, high-fat meals to fuel your body.',
              image: './public//images//images.jpeg'
            },
            { 
              title: 'Gluten-Free', 
              description: 'Delicious and healthy gluten-free options.',
              image: './public//images//glut.jpg'
            },
            { 
              title: 'Vegetarian', 
              description: 'Nutritious vegetarian meals to support your lifestyle.',
              image: './public//images//veg.jpg'
            }
          ].map((category, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card 
                sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  transition: 'transform 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'scale(1.05)'
                  }
                }}
              >
                <CardMedia
                  component="img"
                  sx={{
                    height: 250,
                    objectFit: 'cover'
                  }}
                  image={category.image}
                  alt={category.title}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography 
                    gutterBottom 
                    variant="h5" 
                    component="div" 
                    sx={{ 
                      fontWeight: 'bold', 
                      color: '#2e7d32' 
                    }}
                  >
                    {category.title}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    color="text.secondary"
                    sx={{ fontFamily: 'Roboto, sans-serif' }}
                  >
                    {category.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Testimonials - Updated */}
      <Box sx={{ backgroundColor: '#f0f4f0', py: 6 }}>
        <Container>
          <Typography 
            variant="h4" 
            align="center" 
            gutterBottom 
            sx={{ 
              fontWeight: 'bold', 
              mb: 4, 
              color: '#2e7d32' 
            }}
          >
            What Our Users Say
          </Typography>
          <Grid container spacing={4}>
            {[
              { 
                name: 'Alex Johnson', 
                quote: 'This meal plan has completely transformed my lifestyle! I feel healthier and more energetic than ever before.',
                image: './public//images//user1.jpg',
                profession: 'Fitness Enthusiast'
              },
              { 
                name: 'Sarah Williams', 
                quote: 'Delicious meals that perfectly align with my dietary needs. The variety is incredible and keeps me motivated!',
                image: './public//images//user2.jpeg',
                profession: 'Nutritionist'
              },
              { 
                name: 'Michael Brown', 
                quote: 'Super easy to follow, great variety, and the meal plans have helped me achieve my health goals effortlessly.',
                image: './public//images//user3.jpeg',
                profession: 'Busy Professional'
              }
            ].map((testimonial, index) => (
              <Grid item xs={12} sm={4} key={index}>
                <Card 
                  sx={{ 
                    textAlign: 'center', 
                    p: 3, 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
                    transition: 'transform 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-10px)'
                    }
                  }}
                >
                  <CardMedia
                    component="img"
                    sx={{ 
                      width: 120, 
                      height: 120, 
                      borderRadius: '50%', 
                      margin: '0 auto 20px',
                      border: '4px solid #2e7d32'
                    }}
                    image={testimonial.image}
                    alt={testimonial.name}
                  />
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      fontStyle: 'italic', 
                      mb: 2, 
                      flexGrow: 1,
                      fontFamily: 'Georgia, serif',
                      color: '#333'
                    }}
                  >
                    "{testimonial.quote}"
                  </Typography>
                  <Box>
                    <Typography 
                      variant="subtitle1" 
                      sx={{ 
                        fontWeight: 'bold', 
                        color: '#2e7d32' 
                      }}
                    >
                      {testimonial.name}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      color="text.secondary"
                    >
                      {testimonial.profession}
                    </Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Footer - Unchanged */}
      <Box component="footer" sx={{ backgroundColor: '#2e7d32', color: 'white', py: 6 }}>
        <Container>
          <Grid container spacing={4}>
            <Grid item xs={12} sm={3}>
              <Typography variant="h6" gutterBottom>Quick Links</Typography>
              {['Home', 'Browse Meals', 'Meal Plans', 'Nutrition'].map((link, index) => (
                <Button key={index} color="inherit" sx={{ display: 'block', textAlign: 'left' }}>
                  {link}
                </Button>
              ))}
            </Grid>
            <Grid item xs={12} sm={3}>
              <Typography variant="h6" gutterBottom>Support</Typography>
              {['FAQs', 'Contact Us', 'Privacy Policy'].map((link, index) => (
                <Button key={index} color="inherit" sx={{ display: 'block', textAlign: 'left' }}>
                  {link}
                </Button>
              ))}
            </Grid>
            <Grid item xs={12} sm={3}>
              <Typography variant="h6" gutterBottom>Follow Us</Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <FacebookIcon />
                <TwitterIcon />
                <InstagramIcon />
              </Box>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Typography variant="h6" gutterBottom>Newsletter</Typography>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Enter your email"
                sx={{ 
                  backgroundColor: 'white', 
                  borderRadius: 1, 
                  mb: 2 
                }}
                InputProps={{
                  endAdornment: (
                    <Button 
                      variant="contained" 
                      color="primary" 
                      sx={{ ml: 1 }}
                    >
                      Subscribe
                    </Button>
                  )
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;