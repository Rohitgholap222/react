const User = (props) =>{
    return(
        <div style={{backgroundColor: "lightgreen", color: "black", textAlign: "center"}}>
            <h2>user Compenent</h2>
            <p>name: <span style={{color : "red"}}>{props.user.name}</span></p>
            <p>email: <span style={{color: "pink"}}> {props.user.email}</span></p>
            <p>age:<span style={{color: "blue"}}>{props.user.age}</span></p>
            <hr />
        </div>
    )
}
export default User;