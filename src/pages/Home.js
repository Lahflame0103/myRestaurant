import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Home() {
  const { currentUser } = useAuth();

  const features = [
    {
      icon: '⭐',
      title: 'Authentic Reviews',
      description: 'Read genuine reviews from real customers who have experienced the restaurants firsthand.'
    },
    {
      icon: '🔍',
      title: 'Smart Discovery',
      description: 'Find perfect dining spots with our advanced search and filtering options.'
    },
    {
      icon: '💬',
      title: 'Share Experiences',
      description: 'Contribute to the community by sharing your own dining experiences and ratings.'
    },
    {
      icon: '🏆',
      title: 'Top Rated',
      description: 'Discover the highest rated restaurants based on community feedback.'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={8} className="mx-auto text-center">
              <h1 className="display-4 fw-bold mb-4 fade-in">
                Discover Amazing Restaurants
              </h1>
              <p className="lead mb-4 fade-in">
                Join our community of food lovers. Share your experiences, read authentic reviews, 
                and find your next favorite dining spot in Maseru.
              </p>
              <div className="fade-in">
                {!currentUser ? (
                  <div>
                    <Button as={Link} to="/signup" variant="light" size="lg" className="me-3 mb-2">
                      Get Started Free
                    </Button>
                    <Button as={Link} to="/restaurants" variant="outline-light" size="lg" className="mb-2">
                      Browse Restaurants
                    </Button>
                  </div>
                ) : (
                  <Button as={Link} to="/restaurants" variant="light" size="lg">
                    Explore Restaurants
                  </Button>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-white">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold text-dark mb-3">Why Choose TasteBud?</h2>
              <p className="lead text-muted">Everything you need to find your perfect dining experience</p>
            </Col>
          </Row>
          <Row>
            {features.map((feature, index) => (
              <Col lg={3} md={6} key={index} className="mb-4">
                <Card className="h-100 border-0 text-center feature-card">
                  <Card.Body className="p-4">
                    <div className="feature-icon display-4 mb-3">{feature.icon}</div>
                    <Card.Title className="h5 text-dark">{feature.title}</Card.Title>
                    <Card.Text className="text-muted">{feature.description}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-dark text-white">
        <Container>
          <Row className="text-center">
            <Col lg={8} className="mx-auto">
              <h3 className="h2 fw-bold mb-3">Ready to Explore?</h3>
              <p className="lead mb-4">
                Join thousands of food enthusiasts discovering and sharing their favorite restaurants.
              </p>
              <Button as={Link} to="/restaurants" variant="light" size="lg">
                Start Exploring Now
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default Home;