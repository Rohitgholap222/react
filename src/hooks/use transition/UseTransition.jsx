import { useTransition } from "react";

function Usetransition(){
    const [pending, startTransition] = useTransition();

    const handleTransition = () =>{
        startTransition(async()=>{
            await new Promise(res=>(setTimeout(res, 5000)))
        })
    }

    return(
        <div>
            <h1>useTransition Hook in react </h1>
            <p style={{color:pending? "blue" : "black"}}>This Is Normal Text</p>
            <button onClick={handleTransition}>Click me</button>
            {
                pending? <img style={{width:"200px", height:"200px"}} src="https://cdn.dribbble.com/userupload/22076800/file/original-8e7ce77dec0edaf0105e8287038f6e60.gif" alt="" />:null
            }
        </div>
    )
}

export default Usetransition;