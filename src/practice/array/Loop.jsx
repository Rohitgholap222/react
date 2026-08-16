function Loop(){
    const userData = [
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
            age : 25
        }
    ]
    return(
        <div>
            <h3>Looping on array uaing the map function</h3>
            <table border={4}>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        userData.map((user)=>(
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.age}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default Loop;