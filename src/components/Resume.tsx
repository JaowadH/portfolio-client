import { Container, Row, Col } from 'react-bootstrap';

const Resume = () => {
  return (
    <section className="resume py-5 d-lg-flex justify-content-center align-items-center" id="resume">
      <Container>
        <Row>
          <Col lg={6} xs={12}>
            <h2 className="mb-4">Experiences</h2>
            <div className="timeline">
              <div className="timeline-wrapper">
                <div className="timeline-yr"><span>2024</span></div>
                <div className="timeline-info">
                  <h3><span>Buyers Assistant</span><small>Pipers</small></h3>
                  <p>Contributed to procurement strategies, inventory management, and maintained vendor relations.</p>
                </div>
              </div>
              <div className="timeline-wrapper">
                <div className="timeline-yr"><span>2023</span></div>
                <div className="timeline-info">
                  <h3><span>Assistant Manager</span><small>Pipers</small></h3>
                  <p>Led daily store operations, supervised staff, and implemented customer service excellence.</p>
                </div>
              </div>
              <div className="timeline-wrapper">
                <div className="timeline-yr"><span>2019</span></div>
                <div className="timeline-info">
                  <h3><span>UI/UX Freelancer</span><small>Self-Employed</small></h3>
                  <p>Designed intuitive user interfaces and engaging user experiences for diverse client projects.</p>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={6} xs={12}>
            <h2 className="mb-4 mobile-mt-2">Education</h2>
            <div className="timeline">
              <div className="timeline-wrapper">
                <div className="timeline-yr"><span>2024</span></div>
                <div className="timeline-info">
                  <h3><span>Software Development</span><small>Keyin College</small></h3>
                  <p>Developing skills in full-stack development, modern frameworks, and software engineering principles.</p>
                </div>
              </div>
              <div className="timeline-wrapper">
                <div className="timeline-yr"><span>2019</span></div>
                <div className="timeline-info">
                  <h3><span>Bachelor of Business Administration</span><small>Memorial University of Newfoundland</small></h3>
                  <p>Focused on strategic management and marketing, gaining a strong foundation in business operations.</p>
                </div>
              </div>
              <div className="timeline-wrapper">
                <div className="timeline-yr"><span>2013</span></div>
                <div className="timeline-info">
                  <h3><span>High School Diploma</span><small>Notre Dame College</small></h3>
                  <p>Graduated with honors, active in extracurricular activities.</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Resume;