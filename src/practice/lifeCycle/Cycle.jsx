import { useState } from "react"
import ArchiveCycle from "./ArchiveCycle";

function Cycle() {
    const [count, setCount] = useState(0);
    const [data, setData] = useState(0);
    const [display, setDisplay] = useState(false);


    return (
        <div>

            <h1>React Life Cycle </h1>
            {
                display?<ArchiveCycle count={count} />:null
            }
            <button onClick={() => setCount(count + 1)}>counter {count}</button>
            <button onClick={() => setData(data + 1)}> data {data}</button>
            <br />
            <button onClick={()=>setDisplay(!display)}>Toggle</button>
        </div>
    )
}
export default Cycle;