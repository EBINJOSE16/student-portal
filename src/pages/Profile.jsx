import React from "react";
import { Row, Col, Card, Form, Button, Image, Tab, Tabs } from "react-bootstrap";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "./Profile.css";

const Profile = () => {
  return (
    <div>

      <Row className="g-4">

     {/* Left Profile Card */}
<Col md={4}>
  <Card className="profile-card text-center p-4">

    {/* Profile Image */}
    <div className="profile-image-wrapper">
      <Image
        src="https://randomuser.me/api/portraits/men/32.jpg"
        roundedCircle
        width="130"
        className="profile-img"
      />
    </div>

    {/* Details Under Photo */}
    <div className="profile-details">
      <h4 className="student-name">Ankit Sharma</h4>

      <p className="mb-1">Register No: 20CS11078</p>
      <p className="mb-1">B.Tech - Computer Science</p>
      <p className="mb-1">Semester: 5</p>
      <p className="advisor-text">Academic Advisor: Dr. Meera Nair</p>

      <Button className="edit-btn">
        Edit Profile
      </Button>

      <div className="contact-info">
        <p><FaPhone className="me-2" /> +91 9876543210</p>
        <p><FaEnvelope className="me-2" /> ankitsharma@email.com</p>
        <p><FaMapMarkerAlt className="me-2" /> 123, MG Road, Bangalore</p>
      </div>
    </div>

  </Card>
</Col>
        {/* Right Info Section */}
        <Col md={8}>
          <Card className="p-4 info-card">
            <Tabs defaultActiveKey="personal" className="mb-3">

              {/* Personal Info Tab */}
              <Tab eventKey="personal" title="Personal Info">
                <Row>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control defaultValue="Ankit Sharma" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>DOB</Form.Label>
                      <Form.Control defaultValue="10 May 2003" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Gender</Form.Label>
                      <Form.Control defaultValue="Male" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Blood Group</Form.Label>
                      <Form.Control defaultValue="B+" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Department</Form.Label>
                      <Form.Control defaultValue="Computer Science" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Admission Year</Form.Label>
                      <Form.Control defaultValue="2020" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Present Address</Form.Label>
                      <Form.Control defaultValue="123, MG Road, Bangalore" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Local Guardian</Form.Label>
                      <Form.Control defaultValue="Amit Sharma" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Guardian Contact</Form.Label>
                      <Form.Control defaultValue="+91 9023456789" />
                    </Form.Group>
                  </Col>

                </Row>
              </Tab>

              {/* Academic Info Tab */}
               <Tab eventKey="academic" title="Academic Info">
                <Row>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control defaultValue="Ankit Sharma" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Rank</Form.Label>
                      <Form.Control defaultValue="1st" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Department</Form.Label>
                      <Form.Control defaultValue="Computer Science" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Admission Year</Form.Label>
                      <Form.Control defaultValue="2020" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Current Semester</Form.Label>
                      <Form.Control defaultValue="5th" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Attendence %</Form.Label>
                      <Form.Control defaultValue="95%" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Assignments</Form.Label>
                      <Form.Control defaultValue="Submitted" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Projects</Form.Label>
                      <Form.Control defaultValue="Completed" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Student Status</Form.Label>
                      <Form.Control defaultValue="Active" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>CGPA</Form.Label>
                      <Form.Control defaultValue="8.5" />
                    </Form.Group>
                  </Col>

                </Row>
              </Tab>
            </Tabs>
          </Card>
        </Col>

      </Row>
    </div>
  );
};

export default Profile;