import react, { useState } from "react";
import { motion } from "framer-motion";
function Contact()
{
    const[inp1,setInp1]=useState("");
    const[inp2,setInp2]=useState("");
    function sub()
    {
     alert("Message submitted successfully");
    setInp1="";
    setInp2="";
    }
    return(
        <>
        <motion.div
      initial={{ opacity: 0, x:600 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -600 }}
      transition={{ duration: 0.5,ease:"easeIn" }}>
        <div className="div5">
            <div className="div6">
            <h2 className="head3">Contact</h2><br />
            <form action="">
            <input type="text" name="" id="inp1" placeholder="Your Name" /><br />
            <input type="email" name="" id="inp2" placeholder="Your Mail Id" /><br /><br />
            <textarea name="" id="" placeholder="Enter Message"></textarea><br />
            <button type="submit" onClick={sub} id="subm">Submit</button></form>
            </div>
        </div>
            </motion.div>
        </>
       )
}
export default Contact