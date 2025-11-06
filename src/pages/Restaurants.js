import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Spinner, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getRestaurants } from '../services/api';

function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [cuisineFilter, setCuisineFilter] = useState('');

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const data = await getRestaurants();
      setRestaurants(data);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         restaurant.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCuisine = !cuisineFilter || restaurant.cuisine === cuisineFilter;
    return matchesSearch && matchesCuisine;
  });

  const cuisines = [...new Set(restaurants.map(r => r.cuisine))];

  if (loading) {
    return (
      <Container className="text-center py-5">
        <div className="loading-spinner">
          <Spinner animation="border" variant="primary" />
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      {/* Header */}
      <Row className="mb-5">
        <Col>
          <div className="text-center mb-4">
            <h1 className="display-4 fw-bold text-dark mb-3">Discover Restaurants</h1>
            <p className="lead text-muted">Find the perfect place for your next meal</p>
          </div>
        </Col>
      </Row>

      {/* Search and Filter */}
      <Row className="mb-4">
        <Col md={6}>
          <Form.Group>
            <Form.Control
              type="text"
              placeholder="🔍 Search restaurants, cuisines, or descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              size="lg"
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Select
            value={cuisineFilter}
            onChange={(e) => setCuisineFilter(e.target.value)}
            size="lg"
          >
            <option value="">All Cuisines</option>
            {cuisines.map(cuisine => (
              <option key={cuisine} value={cuisine}>{cuisine}</option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      {/* Restaurants Grid */}
      <Row>
        {filteredRestaurants.map(restaurant => (
          <Col key={restaurant.id} xl={4} lg={6} className="mb-4">
            <Card className="restaurant-card h-100 fade-in">
              <div className="position-relative">
                <Card.Img 
                  variant="top" 
                  src={restaurant.image} 
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                {restaurant.featured && (
                  <div className="featured-badge">Featured</div>
                )}
                <Badge bg="primary" className="position-absolute bottom-0 start-0 m-3 cuisine-badge">
                  {restaurant.cuisine}
                </Badge>
              </div>
              <Card.Body className="d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <Card.Title className="h5 flex-grow-1">{restaurant.name}</Card.Title>
                  <div className="text-warning ms-2">
                    <span className="rating-stars">⭐ {restaurant.rating}</span>
                  </div>
                </div>
                
                <Card.Text className="text-muted small mb-2">
                  {restaurant.address}
                </Card.Text>
                
                <Card.Text className="text-muted small mb-3 flex-grow-1">
                  {restaurant.description}
                </Card.Text>
                
                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <div className="price-level">
                    {'$'.repeat(restaurant.priceLevel)}
                  </div>
                  <Button 
                    as={Link} 
                    to={`/restaurant/${restaurant.id}`} 
                    variant="primary"
                    size="sm"
                  >
                    View Details
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {filteredRestaurants.length === 0 && (
        <Row>
          <Col className="text-center py-5">
            <div className="empty-state">
              <div className="display-1 mb-3">🍽️</div>
              <h4>No restaurants found</h4>
              <p className="text-muted">Try adjusting your search or filter criteria</p>
              <Button 
                variant="outline-primary" 
                onClick={() => {
                  setSearchTerm('');
                  setCuisineFilter('');
                }}
              >
                Clear Filters
              </Button>
            </div>
          </Col>
        </Row>
      )}
    </Container>
  );
}

export default Restaurants;