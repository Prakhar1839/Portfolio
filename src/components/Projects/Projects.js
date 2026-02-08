import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import chatify from "../../Assets/Projects/chatify.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Food Delivery Application"
              description="A full-stack MERN application with user authentication (Login/Signup), profile management, restaurant listings with menu display, cart functionality, and order placement. Features include real-time order updates, RESTful API integration, JWT-based authentication, and a scalable, well-structured codebase following best practices."
              ghLink="https://github.com/Prakhar1839"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
