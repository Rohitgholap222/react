function AddUser({setUser}){
    return(
        <div>
            <h2>Add User</h2>
            <input type="text" onChange={(event)=>setUser(event.target.value)} placeholder="enter user" />
        </div>
    )
}

export default AddUser