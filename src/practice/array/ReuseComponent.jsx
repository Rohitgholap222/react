import User from "./User"

function ReuseComponent(){
    const users = [
         {
            id : 1,
            name : "rohit",
            email : "Rohit@gmail.com",
            age : 23
        },
        {
            id : 2,
            name : "rohan",
            email : "Rohan@gmail.com",
            age : 25
        },
        {
            id : 3,
            name : "rohan",
            email : "Rohan@gmail.com",
            age : 89
        },
         {
            id : 4,
            name : "harsh",
            email : "harsh@gmail.com",
            age : 35
        }
    ]
    return(
        <div>
            <h1>Reuse Component</h1>
            {
                users.map((user)=>(
                    <div key={user.id}>
                        <User user={user}/>
                    </div>
                ))
            }
        </div>
    )
}
export  default ReuseComponent;