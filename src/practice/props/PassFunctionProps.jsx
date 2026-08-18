import User from "./User";

function PassFunctionProps(){
    const displayName = (name ) =>{
        alert(name + " display name function called")
    }

    const getUser= ()=>{
        alert("Get user function called !!")
    }
    return(
        <div>
            <User displayName={displayName} name="sahil" getUser={getUser}/>
            <User displayName={displayName} name="rohit" getUser={getUser}/>

        </div>
    )
}

export default PassFunctionProps