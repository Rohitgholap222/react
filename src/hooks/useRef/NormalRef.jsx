import { useRef } from "react"
import FarwardRef from "./FarwardRef";

function NormalRef(){
    const inputRef = useRef("none");

    const updateRef=()=>{
        inputRef.current.value="rohit"
        inputRef.current.focus();
        inputRef.current.style.color="red";
    }
    return(
        <div>
            <input type="text" ref={inputRef} />
            <button onClick={updateRef}>upadte the input data</button>
            <hr />
            <FarwardRef />
        </div>
    )
}
export default NormalRef;