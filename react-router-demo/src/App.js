// import Nav from "./components/navbar";
// import About from "./components/about";
// import Skills from "./components/skills";
import{Route,Routes,BrowserRouter} from "react-router-dom";
import './App.css';
import Side from "./components/portfolio/sidebar";
import About from "./components/portfolio/about";
import Contact from "./components/portfolio/contact";
import Graduation from "./components/portfolio/grad";
import Projects from "./components/portfolio/proj ";
import Certification from "./components/portfolio/certifi";
function App() {
  return (
      // {/* <Nav/> */}
      // {/* <About/> */}
      // {/* <Skills/> */}
  
      <>
      <BrowserRouter>
          <div className="App">
            <Side/>
            <Routes>
            {/* <Route path="/" element={<Side/>}/> */}
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/skills" element={<Graduation />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/certification" element={<Certification />} />
            </Routes>
            </div>
</BrowserRouter>
</>
      
          
  );
}
export default App;
