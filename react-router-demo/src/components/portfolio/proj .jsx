 import React from "react";
import { motion } from "framer-motion";
function Projects()
{
return(
    <motion.div
          initial={{ opacity: 0, y: 600 }}
          animate={{ opacity: 1,y: 0 }}
          exit={{ opacity: 0, y: -600 }}
          transition={{ duration: 0.5,ease:"easeIn" }}>
        <div className="div10">
            <h1 className="hd3">My Projects</h1><br /><br />
          <h2 className="hd5">BCA Project:</h2> <br /> <p className="p6">Exam Hall Allocation System — (ASP.NET, C#, SQL Server) Developed a web-based application to automate exam hall allocation and seat assignments for students. Implemented features like dynamic seat planning, invigilator management, and role-based dashboards. Improved accuracy and reduced manual scheduling time by 60%, resulting in efficient exam management.</p>
        <br /> 
        <h2 className="hd5">MERN Stack Projects:</h2><br />
        <ul style={{listStyleType:"square"}} className="p6">
          <li>Designed and developed a fully responsive garden-themed website using HTML, CSS, JavaScript, and Bootstrap, enhancing user engagement with an intuitive and visually appealing interface. <br />
        </li><br /> 
        <li> Additionally, built a dynamic personal portfolio website using React and React Router, enabling seamless navigation and showcasing projects effectively.
</li> </ul><br />
</div>
          </motion.div>
)
}
export default Projects;