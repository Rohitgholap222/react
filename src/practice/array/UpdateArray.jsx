import { useState } from "react"

function UpdateArray(){
    const[data, setData] = useState([
        'rohit','ishan','kali'
    ]);
    return(
        <div>
            <h2>Update array data</h2>
            {
                data.map((item, index)=>(
                    <h3 key={index}>{item}</h3>
                ))
            }
        </div>
    )
}
export default UpdateArray