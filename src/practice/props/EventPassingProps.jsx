import { useState } from "react";

function EventPassingProps({name}){
    const [student, setStudent] = useState("Rohit");
    return(
        <div>
            <h4>Press button to chnage the value</h4>
            <button onClick={setStudent}>click me to update name</button>
            <h2>{student}</h2>
        </div>
    )
}
export default EventPassingProps;