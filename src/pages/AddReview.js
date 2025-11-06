import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Form, Button, Card, Alert, Row, Col } from 'react-bootstrap'; // Added Row and Col imports
import { useAuth } from '../contexts/AuthContext';
import { createReview, getRestaurant } from '../services/api';

function AddReview() {
  const { restaurantId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [restaurant, setRestaurant] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    fetchRestaurant();
  }, [currentUser, navigate, restaurantId]);

  const fetchRestaurant = async () => {
    try {
      const data = await getRestaurant(restaurantId);
      setRestaurant(data);
    } catch (error) {
      setError('Failed to fetch restaurant details');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!comment.trim()) {
      setError('Please write a review comment');
      setLoading(false);
      return;
    }

    try {
      await createReview({
        restaurantId,
        userId: currentUser.uid,
        userName: currentUser.email,
        rating,
        comment: comment.trim()
      });
      navigate(`/restaurant/${restaurantId}`);
    } catch (error) {
      setError('Failed to submit review: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!restaurant) {
    return (
      <Container className="py-4">
        <Alert variant="info">Loading restaurant details...</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow">
            <Card.Header className="bg-primary text-white">
              <h4 className="mb-0">Write a Review for {restaurant.name}</h4>
            </Card.Header>
            <Card.Body className="p-4">
              {error && <Alert variant="danger">{error}</Alert>}
              
              <div className="mb-4">
                <p className="text-muted mb-2">You're reviewing:</p>
                <h5 className="text-dark">{restaurant.name}</h5>
                <p className="text-muted mb-0">{restaurant.cuisine} • {restaurant.address}</p>
              </div>
              
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">Your Rating</Form.Label>
                  <div className="d-flex align-items-center">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Button
                        key={star}
                        type="button"
                        variant={star <= rating ? 'warning' : 'outline-warning'}
                        className="me-2 rounded-circle"
                        style={{ width: '45px', height: '45px' }}
                        onClick={() => setRating(star)}
                      >
                        ⭐
                      </Button>
                    ))}
                    <span className="ms-3 fw-bold text-dark">
                      {rating} out of 5
                    </span>
                  </div>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">Your Review</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={6}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience at this restaurant... What did you like? What could be improved? How was the service and food quality?"
                    required
                    className="border-0 bg-light"
                    style={{ resize: 'vertical' }}
                  />
                  <Form.Text className="text-muted">
                    Be honest and detailed about your experience. Your review will help other customers.
                  </Form.Text>
                </Form.Group>

                <div className="d-flex gap-3">
                  <Button 
                    variant="outline-secondary" 
                    onClick={() => navigate(`/restaurant/${restaurantId}`)}
                    className="flex-fill"
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    variant="primary" 
                    disabled={loading}
                    className="flex-fill"
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Submitting...
                      </>
                    ) : (
                      'Submit Review'
                    )}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default AddReview;