import { Container, Row, Col } from 'react-bootstrap';

const About = () => {
  return (
    <section className="about full-screen d-lg-flex justify-content-center align-items-center" id="about">
      <Container>
        <Row>
          <Col lg={7} md={12} xs={12} className="d-flex align-items-center">
            <div className="about-text">
              <small className="small-text">Welcome to <span className="mobile-block">my portfolio website!</span></small>
              <h1 className="animated animated-text">
                <span className="mr-2">Hey folks, I'm</span>
                <div className="animated-info">
                  <span className="animated-item">Jaowad</span>
                  <span className="animated-item">Web Designer</span>
                  <span className="animated-item">Software Developer</span>
                </div>
              </h1>

              <p>Building a successful product is a challenge. I am highly energetic in user experience design, interfaces and web development.</p>

              <div className="custom-btn-group mt-4">
                <a href="/Hossain, Jaowad Resume.pdf" className="btn mr-lg-2 custom-btn" target="_blank" rel="noopener noreferrer">
                  Download Resume
                </a>
                <a href="#contact" className="btn custom-btn custom-btn-bg custom-btn-link">Get in Touch</a>
              </div>
            </div>
          </Col>

          <Col lg={5} md={12} xs={12}>
            <div className="about-image svg">
              {/* Ensure this image exists in public/images/undraw/ */}
              <img src="/images/undraw/undraw_software_engineer_lvl5.svg" className="img-fluid" alt="Software Engineer Illustration" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;