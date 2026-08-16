import { useEffect, useState } from "react";

function SideEffect() {
    const [counter, setCounter] = useState(0);
    const [data, setData] = useState(0);

    useEffect(()=>{
        // useCall();
        counterData();
    }, [counter]);

    function useCall() {
        console.log("use call function called !!");
    }

    function counterData(){
        console.log("counter Function",counter);
    }
    
    // useCall();

    return (
        <div>
            <h2>useEffect Tutorial</h2>
            <button onClick={() => setCounter(counter + 1)}>counter :{counter}</button>

            <button onClick={()=> setData(data + 1)}>
                counter data : {data}
            </button>
        </div>
    )
}

export default SideEffect;