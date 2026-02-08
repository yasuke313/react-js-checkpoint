import React from 'react';
// Import Bootstrap components from react-bootstrap library
import { Navbar, Nav, Container, Card, Button } from 'react-bootstrap';
// Import Bootstrap CSS for styling
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    // React.Fragment allows grouping multiple elements without adding extra DOM nodes
    <React.Fragment>
      {/* Main app container with className "App" as required */}
      <div className="App">
        {/* Bootstrap Navbar component - dark theme, expands on large screens */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            {/* Navbar brand/logo that links to home */}
            <Navbar.Brand href="#home">React Bootstrap App</Navbar.Brand>
            {/* Toggle button for mobile navigation */}
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            {/* Collapsible navigation menu */}
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#features">Features</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Bootstrap Container for responsive layout with top margin */}
        <Container className="mt-4">
          {/* Main heading with Bootstrap text-center and margin-bottom classes */}
          <h1 className="text-center mb-4">Welcome to React Bootstrap</h1>
          
          {/* Bootstrap row for creating card grid layout */}
          <div className="row">
            {/* First card - takes 4 columns on medium screens and up */}
            <div className="col-md-4 mb-4">
              <Card>
                {/* Card image at the top */}
                <Card.Img variant="top" src="https://via.placeholder.com/300x200" />
                <Card.Body>
                  {/* Card title */}
                  <Card.Title>Card One</Card.Title>
                  {/* Card description text */}
                  <Card.Text>
                    This is the first card component using React Bootstrap. It demonstrates how to create beautiful card layouts.
                  </Card.Text>
                  {/* Primary colored button */}
                  <Button variant="primary">Learn More</Button>
                </Card.Body>
              </Card>
            </div>

            {/* Second card - same layout structure */}
            <div className="col-md-4 mb-4">
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x200" />
                <Card.Body>
                  <Card.Title>Card Two</Card.Title>
                  <Card.Text>
                    This is the second card component. React Bootstrap makes it easy to create responsive and stylish components.
                  </Card.Text>
                  {/* Success colored button */}
                  <Button variant="success">Learn More</Button>
                </Card.Body>
              </Card>
            </div>

            {/* Third card - same layout structure */}
            <div className="col-md-4 mb-4">
              <Card>
                <Card.Img variant="top" src="https://via.placeholder.com/300x200" />
                <Card.Body>
                  <Card.Title>Card Three</Card.Title>
                  <Card.Text>
                    This is the third card component. You can customize these cards with different colors, sizes, and content.
                  </Card.Text>
                  {/* Info colored button */}
                  <Button variant="info">Learn More</Button>
                </Card.Body>
              </Card>
            </div>
          </div>
        </Container>
      </div>
    </React.Fragment>
  );
}

export default App;