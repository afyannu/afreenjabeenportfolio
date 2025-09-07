import React from "react";
import { motion } from "framer-motion";
function Certification()
{
    return(
        <motion.div
      initial={{ opacity: 0, xy: 600 }}
      animate={{ opacity: 1,xy: 0 }}
          exit={{ opacity: 0, xy: -600 }}
          transition={{ duration: 0.5,ease:"easeIn"}}>
       <div className="div11">
                <div className="div14">
                <div className="div12">
                    <div className="sam4">
        <div className="sam1">
            <div><h3 className="hd61">Certification: </h3></div>
        <div><p className="p7">Generative AI Tools—Live Workshop</p></div></div>
        <div className="sam2">
<div><h3 className="hd6">Issuer: </h3></div>
<div><p className="p7">Skill Nation</p></div></div>
<div className="sam3">
<div><h3 className="hd6">Date: </h3></div>
<div><p className="p7">January-2025</p></div></div>
<div><h3 className="hd6">Description:</h3></div>
<div><p className="p7">Completed a comprehensive Skill Nation workshop on Generative AI, covering tools like ChatGPT, MidJourney, DALL·E, and other AI-powered platforms.Acquired practical knowledge on integrating AI into workflows for content creation, automation,and data-driven insights.</p>
       </div></div></div>
       <div className="div13">
        <div className="div15">
        <h3 className="hd6">Certification:</h3>
 <p className="p7">Seminar on Git, GitHub, and GitLab</p>
<h3 className="hd6">Issuer:</h3>
 <p className="p7">Innovel</p>
 <h3 className="hd6">Date:</h3>
 <p className="p7">September 2025</p>
 <h3 className="hd6">Description:</h3>
 <p className="p7">Successfully attended a comprehensive seminar conducted by Innovel, focused on version control systems and collaboration platforms.
Gained hands-on experience and in-depth understanding of: <br />
<ul>
<li>Setting up and managing Git repositories efficiently.</li>
<li>Utilizing GitHub and GitLab for effective project collaboration.</li>
<li>Implementing best practices for version control and workflow management.</li>
</ul></p>
       </div>
       </div>
       </div></div>

          </motion.div>
    )
}
export default Certification;