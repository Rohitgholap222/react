import { useReducer, useRef } from "react";

function UncontrolledByDom() {

    const userRef = useRef();
    const passwordRef = useRef();

    const handlerSubmit = (event) => {
        event.preventDefault();
        const username = document.querySelector("#username").value;

        const password = document.querySelector("#password").value;
        console.log("handlerSubmit",username, password);

    }

    const handlerSubmitRef = () =>{
        event.preventDefault();
        const user = userRef.current.value;
        const passowrd = passwordRef.current.value;
        console.log("handlerSubmitRef", user,passowrd);
    }

    return (
        <div>
            <h2>Uncontrolled Component !!</h2>

            <form action="" onSubmit={handlerSubmit}>
                <input type="text" id="username" placeholder="Enter name " />
                <br /><br />
                <input type="password" id="password" placeholder="Enter password" />
                <br /><br />

                <button>Submit</button>
            </form>

            <hr />
            <div>
                <h2>Uncontrolled Component using the useRef </h2>

                <form action="" onSubmit={handlerSubmitRef}>
                    <input type="text" ref={userRef} placeholder="Enter name " />
                    <br /><br />
                    <input type="password" ref={passwordRef} placeholder="Enter password" />
                    <br /><br />

                    <button>Submit with ref</button>
                </form>
            </div>
        </div>
    )
}

export default UncontrolledByDom;