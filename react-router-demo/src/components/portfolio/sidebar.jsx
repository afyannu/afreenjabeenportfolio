import React ,{useState,useEffect}from "react";
import {NavLink} from "react-router-dom";
function Side() {
  const [index, setIndex] = useState(0);
  const [fade,setFade]=useState(true);
    const texts = [
    "MERN Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Programmer"
  ];
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false)
      setTimeout(()=>{
setIndex((prevIndex) => (prevIndex + 1) % texts.length);
setFade(true)
},300);
    }, 2000);
    return () => 
      clearInterval(interval);
  }, [texts.length]);
  
  return (
    <div className="cmn">
      <div className="div2">
  <a href="https://www.whatsapp.com/" ><i className="fa-brands fa-square-whatsapp" id="i2"></i></a><br />
   <a href="https://www.instagram.com/"><i className="fa-brands fa-square-instagram" id="i3"></i></a><br />
    <a href="https://www.gmail.com/"><i className="fa-solid fa-envelope"id="i4"></i></a><br />
    <a href="https://www.github.com/"><i className="fa-brands fa-github" id="i5"></i></a><br />
    <a href="https://www.linkedin.com/"><i className="fa-brands fa-linkedin" id="i6"></i></a><br />
    </div>
    <div className="div1">
   <img src="/img1/Afreen.jpeg" className="img1"alt="..." width={"150px"} height={"150px"}/><br />
   <h1 className="hdd1">AFREEN JABEEN</h1><br />
   <p className={`fade ${fade ? "show" : "hide"}`}>{texts[index]}</p><br />
   <p className="p2">Phone no:+919600451786</p><br />
   <p className="p2">Mail Id:afreen07@gmail.com</p><br /><br /><br />
   <button><a href="\Afreen-Resume.pdf" download className="dwld"> Download Resume</a></button>
   <p className="footer">&copy;&nbsp;2025 All rights reserved.</p>
    </div>
    <div className="div3">
     <NavLink to ="/" id="nav"><i class="fa-solid fa-house" id="i12" ></i>Home</NavLink><br />
      <NavLink to ="/about" id="nav"><i class="fa-solid fa-user" id="i7"></i>About</NavLink><br />
      <NavLink to="/skills" id="nav"><i class="fa-solid fa-user-graduate" id="i8"></i>Graduation</NavLink><br />
      <NavLink to="/projects" id="nav"><i class="fa-solid fa-file" id="i9"></i>Projects</NavLink><br />
      <NavLink to="/certification" id="nav"> <i class="fa-solid fa-certificate" id="i10"></i>Certficates</NavLink><br />
      <NavLink to="/contact" id="nav"><i class="fa-solid fa-message" id="i11"></i>Contact</NavLink><br />
    </div>
        </div>
  );
}

export default Side