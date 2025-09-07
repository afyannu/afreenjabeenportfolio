import React,{useState,useCallback} from "react";
function Callback()
{
    const[count,setCount]=useState(0)
    const[text,setText]=useState("")
    const incre=useCallback(()=>
    {
        setCount((prev)=>prev+1)
    },[])
    return(
        <div style={{textAlign:"center",marginTop:"50px"}}>
         <p>Count:{count}</p>
         <button onClick={incre}>Increase</button><br />
         <input type="text" placeholder="type..." value={text} onChange={(e)=>setText(e.target.value)}/>
         <p>you typed:{text}</p>
        </div>
    )
}
export default Callback