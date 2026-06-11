import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Intro from "./components/intro/Intro";
import Projects from "./components/Projects";
import ContactUs from "./components/ContactUs";
import AboutMe from "./components/AboutMe";

function App() {
  return (
    <BrowserRouter>
      <Navbar /> {/* Always visible */}

      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/home" element={<Intro />} />
        <Route path="/aboutme" element={<AboutMe />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contactus" element={<ContactUs />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;