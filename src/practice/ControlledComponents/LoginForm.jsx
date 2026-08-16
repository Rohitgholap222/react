import { useState } from "react";

function LoginForm(){
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");

    function handleClear(){
        setName("");
        setPassword("");
        setEmail("");
    }
    return(
        <div>
            <form action="">
                <input type="text" value={name} onChange = {(event)=>setName(event.target.value)} placeholder="Enter name" />
                <br /><br />
                <input type="password" value={password} onChange = {(event)=>setPassword(event.target.value)} placeholder="Enter password" />
                <br /><br />
                <input type="email" value={email} onChange = {(event)=>setEmail(event.target.value)} placeholder="enter Email" />
                <br /><br />
                <button>submit</button>

                <h3>{name}</h3>
                <h3>{password}</h3>
                <h3>{email}</h3>
                <button onClick= {handleClear}>clear</button>
            </form>
        </div>
    )
}


export default LoginForm;