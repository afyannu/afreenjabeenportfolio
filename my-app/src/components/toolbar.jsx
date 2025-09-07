import react,{useContext} from "react";
import Themecntxt from "./themecntxt1";
function Toolbar()
{
    const[theme,setTheme]=useContext(Themecntxt)
    return(
        <div style={{backgroundColor:theme==="light"?"white":"black",color:theme==="light"?"black":"white",height:"100vh",textAlign:"center"}}>
         <h1>Theme:{theme}</h1>
         <button onClick={()=>setTheme(theme==="light"?"dark":"light")}>Toggle theme</button>

        </div>
    )
}
export default Toolbar