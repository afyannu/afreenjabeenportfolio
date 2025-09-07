import React,{useRef} from "react";
function Ref()
{
    const inpRef=useRef(null)
    const handlefocus=()=>
    {
        inpRef.current.focus()
    }
    return(
        <div style={{textAlign:"center",marginTop:"50px"}}>
            <input type="text" placeholder="Enter name" ref={inpRef} /><br />
            <button  onClick={handlefocus}>focus</button>
        </div>
    )
}
export default Ref