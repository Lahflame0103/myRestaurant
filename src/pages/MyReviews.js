import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Alert, Modal, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { getUserReviews, updateReview, deleteReview } from '../services/api';

function MyReviews() {
  const { currentUser } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [editRating, setEditRating] = useState(5);
  const [editComment, setEditComment] = useState('');
  const [editLoading, setEditLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      fetchMyReviews();
    }
  }, [currentUser]);

  const fetchMyReviews = async () => {
    try {
      const userReviews = await getUserReviews(currentUser.uid);
      setReviews(userReviews);
    } catch (error) {
      setError('Failed to fetch your reviews: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await deleteReview(reviewId);
        setReviews(reviews.filter(review => review.id !== reviewId));
        setError('');
      } catch (error) {
        setError('Failed to delete review: ' + error.message);
      }
    }
  };

  const handleEditReview = (review) => {
    setEditingReview(review);
    setEditRating(review.rating);
    setEditComment(review.comment);
    setShowEditModal(true);
  };

  const handleUpdateReview = async (e) => {
    e.preventDefault();
    if (!editComment.trim()) {
      setError('Please write a review comment');
      return;
    }

    try {
      setEditLoading(true);
      await updateReview(editingReview.id, {
        rating: editRating,
        comment: editComment.trim()
      });
      
      // Update the local state
      setReviews(reviews.map(review => 
        review.id === editingReview.id 
          ? { ...review, rating: editRating, comment: editComment.trim(), updatedAt: new Date() }
          : review
      ));
      
      setShowEditModal(false);
      setEditingReview(null);
      setError('');
    } catch (error) {
      setError('Failed to update review: ' + error.message);
    } finally {
      setEditLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown date';
    
    try {
      if (timestamp.toDate) {
        return timestamp.toDate().toLocaleDateString();
      } else if (timestamp instanceof Date) {
        return timestamp.toLocaleDateString();
      } else if (typeof timestamp === 'string') {
        return new Date(timestamp).toLocaleDateString();
      } else {
        return 'Recent';
      }
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'Recent';
    }
  };

  if (!currentUser) {
    return (
      <Container className="py-5">
        <Alert variant="warning" className="text-center">
          <h4>Please Log In</h4>
          <p>You need to be logged in to view your reviews.</p>
          <Button as={Link} to="/login" variant="primary">
            Log In
          </Button>
        </Alert>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row>
        <Col>
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-dark mb-3">My Reviews</h1>
            <p className="lead text-muted">Manage your restaurant reviews</p>
          </div>
          
          {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
          
          {reviews.length === 0 ? (
            <Card className="text-center">
              <Card.Body className="py-5">
                <div className="empty-state">
                  <div className="display-1 mb-3">📝</div>
                  <h4>No Reviews Yet</h4>
                  <p className="text-muted mb-4">You haven't written any reviews yet. Start sharing your dining experiences!</p>
                  <Button as={Link} to="/restaurants" variant="primary" size="lg">
                    Browse Restaurants
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ) : (
            <Row>
              {reviews.map(review => (
                <Col lg={6} key={review.id} className="mb-4">
                  <Card className="review-card h-100">
                    <Card.Body>
                      <div className="d-flex align-items-start mb-3">
                        {review.restaurantImage && (
                          <img 
                            src={review.restaurantImage} 
                            alt={review.restaurantName}
                            className="rounded me-3"
                            style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                          />
                        )}
                        <div className="flex-grow-1">
                          <h5 className="text-dark mb-2">
                            <Link 
                              to={`/restaurant/${review.restaurantId}`} 
                              className="text-decoration-none text-dark"
                            >
                              {review.restaurantName}
                            </Link>
                          </h5>
                          <div className="text-warning mb-2">
                            {'⭐'.repeat(review.rating)}
                            <span className="text-muted ms-2">({review.rating}/5)</span>
                          </div>
                          <p className="text-dark mb-3">{review.comment}</p>
                          <small className="text-muted">
                            Reviewed on {formatDate(review.createdAt)}
                            {review.updatedAt && review.updatedAt !== review.createdAt && (
                              <span> • (Edited)</span>
                            )}
                          </small>
                        </div>
                      </div>
                      <div className="d-flex gap-2 mt-3">
                        <Button 
                          as={Link}
                          to={`/restaurant/${review.restaurantId}`}
                          variant="outline-primary"
                          size="sm"
                          className="flex-fill"
                        >
                          View Restaurant
                        </Button>
                        <Button 
                          variant="outline-secondary"
                          size="sm"
                          onClick={() => handleEditReview(review)}
                        >
                          Edit
                        </Button>
                        <Button 
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDeleteReview(review.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Col>
      </Row>

      {/* Edit Review Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit Review</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleUpdateReview}>
          <Modal.Body>
            {editingReview && (
              <div className="mb-3">
                <p className="fw-bold">Editing review for: {editingReview.restaurantName}</p>
              </div>
            )}
            <Form.Group className="mb-3">
              <Form.Label>Rating</Form.Label>
              <div className="d-flex align-items-center">
                {[1, 2, 3, 4, 5].map(star => (
                  <Button
                    key={star}
                    type="button"
                    variant={star <= editRating ? 'warning' : 'outline-warning'}
                    className="me-2 rounded-circle"
                    style={{ width: '45px', height: '45px' }}
                    onClick={() => setEditRating(star)}
                  >
                    ⭐
                  </Button>
                ))}
                <span className="ms-3 fw-bold">
                  {editRating} out of 5
                </span>
              </div>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Your Review</Form.Label>
              <Form.Control
                as="textarea"
                rows={6}
                value={editComment}
                onChange={(e) => setEditComment(e.target.value)}
                placeholder="Share your experience..."
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button 
              variant="secondary" 
              onClick={() => setShowEditModal(false)}
              disabled={editLoading}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="primary" 
              disabled={editLoading}
            >
              {editLoading ? 'Updating...' : 'Update Review'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
}

export default MyReviews;