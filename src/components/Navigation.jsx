import React from 'react'
import { Container, Form, Nav, Navbar } from 'react-bootstrap';

const Navigation = ({ setFilterTitle }) => {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">Movie App</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#features">Movies</Nav.Link>
          <Nav.Link href="#pricing">TV Shows</Nav.Link>
        </Nav>
        <Form.Control
        onChange={(e) => setFilterTitle(e.target.value)}
          className="w-25"
          type="text"
          placeholder="Filter by movie's title"
        />
      </Container>
    </Navbar>
  );
};

export default Navigation