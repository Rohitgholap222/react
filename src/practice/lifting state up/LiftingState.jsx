import { useState } from "react";
import AddUser from "./AddUser";
import DisplayUser from "./DisplayUser";

function LiftingState(){
    const [user, setUser] = useState('');
    return(
        <div>
            <AddUser setUser={setUser}/>
            <hr />
            <DisplayUser user={user}/>
        </div>
    )
}

export default LiftingState