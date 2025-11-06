import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert, Row, Col } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  // Pre-defined test accounts for development
  const testAccounts = [
    { email: 'test@example.com', password: 'password123' },
    { email: 'user@example.com', password: 'password123' },
    { email: 'demo@example.com', password: 'password123' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/');
    } catch (error) {
      if (error.code === 'auth/operation-not-allowed') {
        setError('Email/password login is disabled. Please use one of the test accounts.');
      } else {
        setError('Failed to log in: ' + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const useTestAccount = (testAccount) => {
    setEmail(testAccount.email);
    setPassword(testAccount.password);
  };

  return (
    <Container className="py-5" style={{ minHeight: '80vh' }}>
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow">
            <Card.Body className="p-4">
              <h2 className="text-center mb-4">Log In</h2>
              
              {/* Test Accounts for Development */}
              <Alert variant="info" className="mb-4">
                <h6>Development Test Accounts:</h6>
                <p className="mb-2">Use these credentials to test the app:</p>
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
                <Form.Group className="mb-4">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Enter your password"
                  />
                </Form.Group>
                <Button 
                  disabled={loading} 
                  className="w-100 py-2" 
                  type="submit"
                  variant="primary"
                  size="lg"
                >
                  {loading ? 'Logging In...' : 'Log In'}
                </Button>
              </Form>
              <div className="text-center mt-3">
                <Link to="/signup" className="text-decoration-none">
                  Need an account? Sign up
                </Link>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;