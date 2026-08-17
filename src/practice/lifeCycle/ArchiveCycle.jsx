import { useEffect } from "react";

function ArchiveCycle({count}){
    useEffect(()=>{
        console.log("Mounting Phase done !!");
        
    },[])

    useEffect(()=>{
        console.log("Updating phase of life cycle done $$");
        
    },[count]);

    useEffect(()=>{
        return()=>{
            console.log("unmounting phase of life cycle Done");
        }
    },[]);
    return(
        <div>
            <h2>{count}</h2>
            <h2>Rohit Gholap</h2>
                        
        </div>
    )
}
export default ArchiveCycle;