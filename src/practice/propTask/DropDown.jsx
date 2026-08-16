import { useState } from "react";
import Clock from "./Clock";

const DropDown = ()=>{
    const [color, setColor] = useState("green");

    return(
        <div>
            <select style={{width:"100px"}} onChange={(e)=>setColor(e.target.value)}>
                <option style={{color:color}} value="green">green</option>
                <option style={{color:color}} value="blue">blue</option>
                <option style={{color:color}} value="red">red</option>
                <option style={{color:color}} value="yellow">yellow</option>
                <option style={{color:color}} value="pink">pink</option>
                <option style={{color:color}} value="orange">orange</option>
            </select>

            <Clock color={color} />
        </div>
    )
}
export default DropDown;