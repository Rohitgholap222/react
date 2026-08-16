import { useState } from "react"
function ChangeState(){
    const colors = ["red","black","green","blue"];
    const [color, setColor] = useState(colors[0]);
    const handleChange = ()=>{
        setColor(colors[Math.floor(Math.random()*4)]);
    }
    return(
        <div>
            <h1>State tutorial</h1>
            <button onClick={handleChange}>Chnage the color</button>
            <h2>
                color name is {color}
            </h2>
        </div>
    )
}
export default ChangeState;