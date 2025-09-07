import React ,{useState}from "react";
import Themecntxt from "./themecntxt1";
import Toolbar from "./toolbar";
function Theme()
{
    const[theme,setTheme]=useState("light")
    return(
        <Themecntxt.Provider value={{theme,setTheme}}>
            <Toolbar/>
        </Themecntxt.Provider>
    )
}
export default Theme