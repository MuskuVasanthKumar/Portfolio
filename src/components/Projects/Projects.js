import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import Heart from "../../Assets/Projects/Heart.png";
import Weather_Forecast from "../../Assets/Projects/Weather_Forecast.png";
import Prescripto from "../../Assets/Projects/Prescripto.png";
import Edusity from "../../Assets/Projects/Edusity.png";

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
              imgPath={Prescripto}
              isBlog={false}
              title="Prescripto"
              description="Doctor Appointment Booking Website built with React.js, Node.js, Express, and MongoDB. Provides features for patients to book appointments, manage prescriptions, and track medical history, while doctors can manage schedules, view patient details, and update records in real-time."
              ghLink="https://github.com/MuskuVasanthKumar/Prescripto"
              demoLink="https://prescripto-frontend-4uh7.onrender.com/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Edusity}
              isBlog={false}
              title="Edusity"
              description="Educational Website developed using React.js with a responsive interface across all devices. Integrated Web3Forms API for secure, spam-protected form submissions to ensure smooth communication and enhanced user trust."
              ghLink="https://github.com/MuskuVasanthKumar/Edusity"
              demoLink="https://webedusity.netlify.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Weather_Forecast}
              isBlog={false}
              title="Weather Forecast"
              description="Dynamic Weather Application built with HTML, CSS, and JavaScript. Features a fully responsive UI with real-time weather updates and accurate forecasts by integrating a live Weather API."
              ghLink="https://github.com/MuskuVasanthKumar/Weather-Forecast"
              demoLink=""              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Heart}
              isBlog={false}
              title="Heart Failure Prediction"
              description="Machine Learning Project that predicts the likelihood of heart failure using patient health data. Built with Python, Pandas, and Scikit-learn, featuring data preprocessing, model training, and evaluation to deliver accurate predictions and insights for healthcare decision-making."
              ghLink="https://github.com/MuskuVasanthKumar/Heart-failure-prediction"
              demoLink=""
            />
          </Col>

          {/* <Col md={4} className="project-card">
            <ProjectCard
              imgPath={suicide}
              isBlog={false}
              title="Ai For Social Good"
              description="Using 'Natural Launguage Processing' for the detection of suicide-related posts and user's suicide ideation in cyberspace  and thus helping in sucide prevention."
              ghLink="https://github.com/soumyajit4419/AI_For_Social_Good"
              // demoLink="https://www.youtube.com/watch?v=dQw4w9WgXcQ&ab_channel=RickAstley" <--------Please include a demo link here
            />
          </Col> */}
{/* 
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotion}
              isBlog={false}
              title="Face Recognition and Emotion Detection"
              description="Trained a CNN classifier using 'FER-2013 dataset' with Keras and tensorflow backened. The classifier sucessfully predicted the various types of emotions of human. And the highest accuracy obtained with the model was 60.1%.
              Then used Open-CV to detect the face in an image and then pass the face to the classifer to predict the emotion of a person."
              ghLink="https://github.com/soumyajit4419/Face_And_Emotion_Detection"
              // demoLink="https://blogs.soumya-jit.tech/"      <--------Please include a demo link here 
            />
          </Col> */}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
