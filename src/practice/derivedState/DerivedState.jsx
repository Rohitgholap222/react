import { useState } from "react"

function DerivedState() {
    const [users, setUsers] = useState([]);
    const [user, setUser] = useState('');

    function handleAddUser() {
        setUsers([...users, user])
    }
    const total = users.length;                     //drived state
    const lastUser = users[users.length - 1];                        //drived state
    const uniqueUser = [...new Set(users)].length; //drived state
    return (
        <div>
            <h2>Total users : {total}</h2>
            <h2>Last User :{lastUser}</h2>
            <h2>Uniquie user : {uniqueUser}</h2>
            <input type="text" onChange={(event) => { setUser(event.target.value) }}
                placeholder="Enter users..." />

            <button onClick={handleAddUser}>add user</button>
            {
                users.map((item, index)=>{
                    return(<h4 key={index}>{item}</h4>)
                })
            }
        </div>
    )
}

export default DerivedState;