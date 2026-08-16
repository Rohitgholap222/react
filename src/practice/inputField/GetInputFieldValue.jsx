import { useState } from "react";

function GetInputFieldValue(){
    const [val, setVal] = useState("Rohit");
    function handleInput(event){
        setVal(event.target.value);
    };

    function handleClear(){
        setVal("");
    }
    return(
        <div>
            <h2>Get input Value</h2>
            <input type="text" value={val} onChange = {handleInput} />
            <p>{val}</p>
            <button onClick={handleClear}>click Me to clear value</button>

        </div>
    )
}
export default GetInputFieldValue;