import { useEffect } from "react";

const PropSideEffect = ({count}) =>{

    function callOnce(){
        console.log("Call Once Function called successfully !!");
        
    }
    useEffect(()=>{
        callOnce();
    },[]);
    return(
        <div>
            <h1>Counter value : {count} </h1>
        </div>
    )
}
export default PropSideEffect;