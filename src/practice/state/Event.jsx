function Event(){
    function EventCall(){
        confirm("Event Call from me !!")
    }

    function fruit(name){
        alert(name)
    }
    return(
        <div>
            <button onClick={EventCall}>click me developer</button>

            <button onClick={()=>fruit("12 pices of apple")}>Apple</button>

            {/* <button onClick={()=>fruit("10 pices of orange")}>Orange</button>

            <button onClick={()=>fruit("8 pices of mango")}>Mango</button> */}
        </div>
    )
}

export default Event;