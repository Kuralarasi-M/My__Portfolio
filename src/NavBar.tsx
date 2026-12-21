import { Container, Nav, Navbar } from "react-bootstrap";
import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { EASE_SMOOTH } from "./animations";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/education", label: "Education" },
  { to: "/skill", label: "Skill" },
  { to: "/project", label: "Project" },
  { to: "/intern", label: "Experience" },
  { to: "/contact", label: "Contact" },
];

const NavBar = () => {
  const { pathname } = useLocation();

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE_SMOOTH }}
    >
      <Navbar expand="lg" className="navbar-custom">
        <Container>
          <Navbar.Brand as={NavLink} to="/" end>
            Portfolio
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              {NAV_ITEMS.map((item) => {
                const isActive = item.end ? pathname === item.to : pathname.startsWith(item.to);
                return (
                  <motion.div
                    key={item.to}
                    whileHover={{ y: -1 }}
                    transition={{ duration: 0.15 }}
                    className="nav-link-wrap"
                  >
                    <Nav.Link as={NavLink} to={item.to} end={item.end}>
                      {item.label}
                    </Nav.Link>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        className="nav-active-indicator"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </motion.div>
                );
              })}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </motion.header>
  );
};

export default NavBar;
