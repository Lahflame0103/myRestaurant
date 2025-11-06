import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert, Row, Col } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  // Pre-defined test accounts for development
  const testAccounts = [
    { email: 'test@example.com', password: 'password123' },
    { email: 'user@example.com', password: 'password123' },
    { email: 'demo@example.com', password: 'password123' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      return setError('Passwords do not match');
    }

    if (password.length < 6) {
      return setError('Password should be at least 6 characters');
    }

    try {
      setError('');
      setLoading(true);
      await signup(email, password);
      navigate('/');
    } catch (error) {
      if (error.code === 'auth/operation-not-allowed') {
        setError('Email/password signup is disabled. Please use one of these test accounts to login instead: ' + 
          testAccounts.map(acc => `${acc.email} / ${acc.password}`).join(' OR '));
      } else {
        setError('Failed to create account: ' + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const useTestAccount = (testAccount) => {
    setEmail(testAccount.email);
    setPassword(testAccount.password);
    setConfirmPassword(testAccount.password);
  };

  return (
    <Container className="py-5" style={{ minHeight: '80vh' }}>
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow">
            <Card.Body className="p-4">
              <h2 className="text-center mb-4">Sign Up</h2>
              
              {/* Test Accounts for Development */}
              <Alert variant="info" className="mb-4">
                <h6>Development Note:</h6>
                <p className="mb-2">If signup fails, use these test accounts to login:</p>
                {testAccounts.map((account, index) => (
                  <div key={index} className="mb-1">
                    <strong>Email:</strong> {account.email} | 
                    <strong> Password:</strong> {account.password}
                    <Button 
                      variant="outline-primary" 
                      size="sm" 
                      className="ms-2"
                      onClick={() => useTestAccount(account)}
                    >
                      Use This
                    </Button>
                  </div>
                ))}
              </Alert>

              {error && <Alert variant="danger">{error}</Alert>}
              
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter your email"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Enter your password"
                  />
                  <Form.Text className="text-muted">
                    Password must be at least 6 characters long.
                  </Form.Text>
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    placeholder="Confirm your password"
                  />
                </Form.Group>
                <Button 
                  disabled={loading} 
                  className="w-100 py-2" 
                  type="submit"
                  variant="primary"
                  size="lg"
                >
                  {loading ? 'Creating Account...' : 'Sign Up'}
                </Button>
              </Form>
              <div className="text-center mt-3">
                <Link to="/login" className="text-decoration-none">
                  Already have an account? Log in
                </Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Signup;