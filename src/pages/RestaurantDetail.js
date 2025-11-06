import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Spinner, Alert, Badge } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { getRestaurant, getRestaurantReviews, createReview, deleteReview } from '../services/api';

function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [restaurant, setRestaurant] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    console.log('🎯 RestaurantDetail mounted with ID:', id);
    fetchRestaurantData();
  }, [id]);

  const fetchRestaurantData = async () => {
    try {
      console.log('🔄 fetchRestaurantData called for ID:', id);
      console.log('📊 ID type:', typeof id, 'Value:', id);
      
      const restaurantData = await getRestaurant(id);
      console.log('🏨 Restaurant data:', restaurantData);
      
      const reviewsData = await getRestaurantReviews(id);
      console.log('📝 Reviews data received:', reviewsData);
      console.log('📊 Number of reviews:', reviewsData.length);
      
      setRestaurant(restaurantData);
      setReviews(reviewsData);
    } catch (error) {
      console.error('❌ Error fetching data:', error);
      setError('Failed to fetch restaurant data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await deleteReview(reviewId);
        // Refresh reviews after deletion
        const reviewsData = await getRestaurantReviews(id);
        setReviews(reviewsData);
        setError('');
      } catch (error) {
        setError('Failed to delete review: ' + error.message);
      }
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown date';
    
    try {
      if (timestamp.toDate) {
        // Firestore timestamp
        return timestamp.toDate().toLocaleDateString();
      } else if (timestamp instanceof Date) {
        // JavaScript Date object
        return timestamp.toLocaleDateString();
      } else if (typeof timestamp === 'string') {
        // ISO string
        return new Date(timestamp).toLocaleDateString();
      } else {
        // Fallback
        return 'Recent';
      }
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'Recent';
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <div className="mt-3">
          <p>Loading restaurant details...</p>
          <p className="text-muted small">Restaurant ID: {id}</p>
        </div>
      </Container>
    );
  }

  if (error && !restaurant) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <h4>Restaurant Not Found</h4>
          <p>{error}</p>
          <Button as={Link} to="/restaurants" variant="primary">
            Back to Restaurants
          </Button>
        </Alert>
      </Container>
    );
  }

  if (!restaurant) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <h4>Restaurant Not Found</h4>
          <p>The restaurant you're looking for doesn't exist.</p>
          <Button as={Link} to="/restaurants" variant="primary">
            Back to Restaurants
          </Button>
        </Alert>
      </Container>
    );
  }

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : 'No ratings yet';

  return (
    <Container className="py-4">
      {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
      
      {/* Debug Info */}
      <Alert variant="info" className="mb-3">
        <strong>Debug Info:</strong><br />
        Restaurant ID: {id} | Type: {typeof id}<br />
        Reviews Count: {reviews.length}<br />
        Current User: {currentUser?.email}
      </Alert>

      {/* Restaurant Header */}
      <Row className="mb-4">
        <Col md={6}>
          <img 
            src={restaurant.image} 
            alt={restaurant.name}
            className="img-fluid rounded shadow w-100"
            style={{ height: '300px', objectFit: 'cover' }}
          />
        </Col>
        <Col md={6}>
          <div className="d-flex align-items-start justify-content-between mb-3">
            <div>
              <h1 className="mb-2">{restaurant.name}</h1>
              <Badge bg="secondary" className="mb-2">{restaurant.cuisine}</Badge>
            </div>
            <div className="text-end">
              <div className="h4 text-warning mb-1">⭐ {averageRating}</div>
              <small className="text-muted">({reviews.length} reviews)</small>
            </div>
          </div>
          
          <div className="mb-3">
            <p className="text-muted mb-1">
              <strong>📍 Address:</strong> {restaurant.address}
            </p>
            <p className="text-muted mb-1">
              <strong>📞 Phone:</strong> {restaurant.phone || 'Not available'}
            </p>
            <p className="text-muted mb-1">
              <strong>🕒 Hours:</strong> {restaurant.hours || 'Not specified'}
            </p>
            <p className="text-muted">
              <strong>💰 Price Level:</strong> {'$'.repeat(restaurant.priceLevel)}
            </p>
          </div>

          {restaurant.description && (
            <p className="text-dark mb-4">{restaurant.description}</p>
          )}
          
          <div className="d-flex gap-2">
            {currentUser ? (
              <Button 
                as={Link} 
                to={`/add-review/${id}`}
                variant="primary"
                size="lg"
              >
                Write a Review
              </Button>
            ) : (
              <Alert variant="info" className="mb-0">
                <Link to="/login" className="text-decoration-none fw-bold">
                  Log in
                </Link> to write a review for this restaurant.
              </Alert>
            )}
            <Button 
              variant="outline-secondary" 
              onClick={fetchRestaurantData}
              size="sm"
            >
              Refresh Data
            </Button>
          </div>
        </Col>
      </Row>

      {/* Reviews Section */}
      <Row>
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3>Customer Reviews ({reviews.length})</h3>
            <Button 
              variant="outline-primary" 
              size="sm"
              onClick={fetchRestaurantData}
            >
              Refresh Reviews
            </Button>
          </div>
          
          {reviews.length === 0 ? (
            <Card>
              <Card.Body className="text-center py-5">
                <h5>No reviews yet</h5>
                <p>Be the first to review this restaurant!</p>
                {currentUser ? (
                  <Button as={Link} to={`/add-review/${id}`} variant="primary">
                    Write First Review
                  </Button>
                ) : (
                  <Button as={Link} to="/login" variant="primary">
                    Login to Review
                  </Button>
                )}
              </Card.Body>
            </Card>
          ) : (
            reviews.map(review => (
              <Card key={review.id} className="mb-3">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div className="flex-grow-1">
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <h6 className="mb-1 text-dark fw-bold">{review.userName || 'Anonymous User'}</h6>
                          <div className="text-warning mb-2">
                            {'⭐'.repeat(review.rating)}
                            <span className="text-muted ms-2">({review.rating}/5)</span>
                          </div>
                        </div>
                        <div className="text-end">
                          <small className="text-muted d-block">
                            {formatDate(review.createdAt)}
                          </small>
                          {currentUser && currentUser.uid === review.userId && (
                            <Button 
                              variant="outline-danger" 
                              size="sm" 
                              className="mt-1"
                              onClick={() => handleDeleteReview(review.id)}
                            >
                              Delete
                            </Button>
                          )}
                        </div>
                      </div>
                      <p className="mb-0 text-dark mt-2">{review.comment}</p>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            ))
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default RestaurantDetail;