import { useEffect, useState } from "react";

const Clock = ({color})=>{
    const [date, setDate] = useState(new Date());
    
    useEffect(()=>{
        const id = setInterval(()=>setDate(new Date()),1000);
        return ()=>clearInterval(id)
    },[date]);
    return(
        <div>            
            <h2 style={{color:color}}>Current Date: {date.toLocaleString()}</h2>
        </div>
    )
}
export default Clock;