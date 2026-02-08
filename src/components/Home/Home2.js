import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I'm a results-oriented Full Stack Developer specializing in the
              MERN stack, with a passion for building scalable web applications
              that solve real-world problems.
              <br />
              <br />
              I'm proficient in
              <i>
                <b className="purple">
                  {" "}
                  JavaScript, TypeScript, C++, and Python{" "}
                </b>
              </i>
              — with strong expertise in modern web development technologies.
              <br />
              <br />
              My key areas of focus include developing
              <i>
                <b className="purple">
                  {" "}
                  Full Stack Web Applications, RESTful APIs,{" "}
                </b>
              </i>
              and implementing secure authentication systems with JWT and real-time functionality.
              <br />
              <br />
              I love building projects with
              <b className="purple"> Node.js and Express.js </b> for robust backends, combined with{" "}
              <i>
                <b className="purple">React.js</b> and{" "}
                <b className="purple">MongoDB</b>
              </i>
              {" "}to create complete, production-ready applications.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
