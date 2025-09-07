import React from "react";
import { motion } from "framer-motion";
function About()
{
    return(
        <motion.div
      initial={{ opacity: 0, x: 600 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -600 }}
      transition={{ duration: 0.5,ease :"easeIn"}}>
        <div className="div7">
        <h1>About Me</h1>
        <img src="/img1/Afreen1.jpg" alt="" className="img2"width={"150px"} height={"180px"}/>
        <p className="p3">A BCA student and a full-stack MERN developer. I specialize in building dynamic,responsive,and user-friendly web application.
</p>
<p className="p3">I’m deeply passionate about learning new technologies and applying them to solve real-world problems. My approach to development combines clean code, best practices, and creative solutions to deliver projects that are not only functional but also scalable and visually appealing.I enjoy working on projects that challenge me and help me grow, and I’m always eager to contribute to innovative and collaborative environments.</p>
        </div>
        </motion.div>
    )
}
export default About