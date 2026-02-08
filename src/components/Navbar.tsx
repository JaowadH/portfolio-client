import { Navbar, Nav, Container } from 'react-bootstrap';
import { useState, useEffect } from 'react';

const Navigation = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Toggle Dark Mode
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('dark-mode');
  };

  return (
    <Navbar expand="sm" variant={isDarkMode ? 'dark' : 'light'}>
      <Container>
        <Navbar.Brand href="/">
          <i className='uil uil-user'></i> Jaowad
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarNav">
          <span className="navbar-toggler-icon"></span>
          <span className="navbar-toggler-icon"></span>
          <span className="navbar-toggler-icon"></span>
        </Navbar.Toggle>

        <Navbar.Collapse id="navbarNav">
          <Nav className="mx-auto">
            <Nav.Link href="#about"><span data-hover="About">About</span></Nav.Link>
            <Nav.Link href="#project"><span data-hover="Projects">Projects</span></Nav.Link>
            <Nav.Link href="#resume"><span data-hover="Resume">Resume</span></Nav.Link>
            <Nav.Link href="#contact"><span data-hover="Contact">Contact</span></Nav.Link>
          </Nav>

          <Nav className="ml-lg-auto">
            <div className="ml-lg-4">
              <div 
                className="color-mode d-lg-flex justify-content-center align-items-center" 
                onClick={toggleTheme}
                style={{cursor: 'pointer'}}
              >
                <i className={isDarkMode ? "color-mode-icon active" : "color-mode-icon"}></i>
                Color mode
              </div>
            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;