import { useEffect, useState } from "react";

function SideEffect() {
    const [counter, setCounter] = useState(0);

    function useCall() {
        console.log("use call function called !!");
    }
    // useCall();

    useEffect(()=>{
        useCall();
    }, []);
    return (
        <div>
            <h2>useEffect Tutorial</h2>
            <button onClick={()=>setCounter(counter + 1)}>counter :{counter}</button>
        </div>
    )
}

export default SideEffect;