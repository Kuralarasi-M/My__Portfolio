import { Card, CardImg, CardText, Col, Container, Row } from "react-bootstrap";
import "./index.css";
import school1 from "./assets/image/school-1.jpg";
import college from "./assets/image/college.jpg";
import { FaUserGraduate } from "react-icons/fa";
import { IoBook } from "react-icons/io5";
import {
  FaBookOpenReader,
  FaBuildingColumns,
  FaRankingStar,
  FaSchoolFlag,
} from "react-icons/fa6";
import { motion } from "framer-motion";
import { fadeUpItem, staggerContainer, VIEWPORT_CONFIG } from "./animations";

const Education = () => {
  return (
    <div className="glass-photo py-5">
      <Container>
        <motion.div
          variants={fadeUpItem}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="d-flex justify-content-center align-items-center w-100 mx-auto p-2 mb-4"
        >
          <h3 className="page-title">Education</h3>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <Row className="d-flex justify-content-center align-items-stretch g-4">
            <Col xs={11} md={5} lg={4}>
              <motion.div variants={fadeUpItem} className="h-100">
                <Card className="p-3 card-custom cardColor h-100">
                  <CardImg
                    src={college}
                    alt="Adhi College of Engineering and Technology"
                    loading="lazy"
                    decoding="async"
                    className="card-img-responsive mb-3"
                  />
                  <CardText>
                    <FaUserGraduate className="me-2 accent-icon" />
                    <b>B.E. Electronics and Communication Engineering</b>
                  </CardText>
                  <CardText>
                    <FaBuildingColumns className="me-2 accent-icon" />
                    Adhi College of Engineering and Technology
                  </CardText>
                  <CardText>
                    <FaBookOpenReader className="me-2 accent-icon" />
                    2021–2025
                  </CardText>
                  <CardText className="mb-0">
                    <FaRankingStar className="me-2 accent-icon" />
                    CGPA: <b>8.22/10</b>
                  </CardText>
                </Card>
              </motion.div>
            </Col>

            <Col xs={11} md={5} lg={4}>
              <motion.div variants={fadeUpItem} className="h-100">
                <Card className="p-3 card-custom cardColor h-100">
                  <CardImg
                    src={school1}
                    alt="Government Higher Secondary School"
                    loading="lazy"
                    decoding="async"
                    className="card-img-responsive mb-3"
                  />
                  <CardText>
                    <IoBook className="me-2 accent-icon" />
                    <b>HSC / 12th (2020 – 2021)</b>
                  </CardText>
                  <CardText>
                    <FaRankingStar className="me-2 accent-icon" />
                    Percentage: <b>88%</b>
                  </CardText>
                  <CardText>
                    <IoBook className="me-2 accent-icon" />
                    <b>SSLC / 10th (2018 – 2019)</b>
                  </CardText>
                  <CardText>
                    <FaRankingStar className="me-2 accent-icon" />
                    Percentage: <b>87%</b>
                  </CardText>
                  <CardText className="mb-0">
                    <FaSchoolFlag className="me-2 accent-icon" />
                    Government Higher Secondary School
                  </CardText>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </div>
  );
};

export default Education;
