import { useState } from "react"
import PropSideEffect from "./PropsSideEffect";

function PassPropsSideEffect(){

    const [count, setCount] = useState(0);
    
    return(
        <div>
            <PropSideEffect count={count}/>
            <button onClick={()=>setCount(count + 1)}>counter</button>
        </div>
    )
}
export default PassPropsSideEffect;
