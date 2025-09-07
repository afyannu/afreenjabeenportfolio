import React from "react";
import { motion } from "framer-motion";
function Graduation()
{
    return(
        <motion.div
      initial={{ opacity: 0, z: 50 }}
      animate={{ opacity: 1, z: 0 }}
      exit={{ opacity: 0, z: -50 }}
      transition={{ duration: 0.5,ease:"easeIn"}}>
        <div className="div9">
        <h1 className="hd2">Graduation</h1><br />
        <p className="p5">A highly motivated and enthusiastic BCA graduate with a strong foundation in computer applications and programming. Currently pursuing MERN Stack Development to enhance expertise in MongoDB, Express.js, React.js, and Node.js for building dynamic, full-stack web applications. Passionate about developing innovative solutions, improving coding skills, and staying updated with the latest technologies.
Seeking opportunities to apply technical knowledge, work on real-world projects, and grow as a Full-Stack Web Developer.</p><br />
<div className="div8">
<p className="p4" id="p4">Front-End:<img src="/img1/html.png" alt="" width={"50px"} height={"50px"} /><img src="/img1/css.png"  width={"40px"} height={"50px"} />&nbsp;<img  src="/img1/js.png" width={"40px"} height={"50px"}/>&nbsp;<img  src="/img1/jq.png" width={"40px"} height={"50px"} />&nbsp;<img src="/img1/rct.png" width={"40px"} height={"50px"}/>&nbsp;<img src="/img1/btstrp.png"width={"40px"} height={"50px"}/><br /></p><br />
<p className="p4" id="p4">Back-End: <img src="/img1/node.png" alt="" width={"50px"} height={"50px"}/> <img src="/img1/exprs.png" alt="" width={"50px"} height={"50px"} /></p><br />
<p className="p4" id="p4">Database: <img src="/img1/mongo.png" alt="" width={"50px"} height={"50px"}/></p><br />
<p className="p4" id="p4">Tools: <img src="/img1/git.png" alt="" width={"40px"} height={"50px"}/> <img src="/img1/github.png" width={"40px"} height={"50px"} alt="" />
&nbsp;<img src="/img1/gitlab.png" alt="" width={"40px"} height={"50px"} /></p>
</div>
        </div>
        </motion.div>
    )
}
export default Graduation;