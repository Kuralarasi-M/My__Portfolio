import "./App.css";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Home from "./Home";
import Education from "./Education";
import Project from "./Project";
import Skill from "./Skill";
import NavBar from "./NavBar";
import Intern from "./Internship";
import Contact from "./Contact";
import Stars from "./Stars";
import Toggle from "./Toggle";
import { pageVariants } from "./animations";

function App() {
  const location = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <Stars />
      <Toggle />
      <NavBar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/education" element={<Education />} />
            <Route path="/project" element={<Project />} />
            <Route path="/skill" element={<Skill />} />
            <Route path="/intern" element={<Intern />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
    </MotionConfig>
  );
}

export default App;
