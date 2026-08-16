import { useState } from "react";

function HideAndShow(){
    const [display, setDisplay] = useState(true);
    
    return(
        <div>
            <h6>hide and display the value </h6>
            <button onClick={()=>setDisplay(!display)}>chnage</button>
            {
                display ? <h2>Hello rohit</h2>:null
            }
        </div>
    )
}
export default HideAndShow;