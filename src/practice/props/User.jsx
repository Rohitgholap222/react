function User({displayName, name,getUser}){
    // const name = "rohit gholap"
    return(
        <div>
            <button onClick={() => displayName(name)}>click me to display name </button>
         
            <button onClick={getUser}>Get user </button>
        </div>
    )
}

export default User;