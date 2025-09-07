import React,{useState} from "react";
function Theme1()
{
    const[theme,setTheme]=useState("light")
    return(
        <div style={{backgroundColor:theme==="light"?"white":"black", color:theme==="light"?"black":"white",height:"100vh",textAlign:"center"}}>
            <h1>Theme:{theme}</h1>
         <button onClick={()=>setTheme(theme==="light"?"dark":"light")}>change theme</button>
        </div>
    )
}
export default Theme1