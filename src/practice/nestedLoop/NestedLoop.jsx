const NestedLoop = ()=>{

    const collegeData=[
        {
            name:"UIT",
            courses:["CSE","IT","ECE"],
            city : "pune",
            student : [
                {
                    name : "rohit",
                    age : 20,
                    course: "CSE",                    
                },
                {
                    name : "harsh",
                    age : 20,
                    course: "IT",                    
                },
                {
                    name : "mohit",
                    age : 20,
                    course: "ECE",                    
                }
            ]
        },
        {
            name:"MIT",
            courses:["BCE","MECH"],
            city : "mumbai",
            student : [
                {
                    name : "yogesh",
                    age : 23,
                    course: "BCE",                    
                },
                {
                    name : "mayur",
                    age : 24,
                    course: "MECH",                    
                },
                {
                    name : "akash",
                    age : 22,
                    course: "BCE",                    
                }
            ]
        },
        {
            name:"ABC",
            courses:["FY"],
            city : "delhi",
            student : [
                {
                    name : "raj",
                    age : 19,
                    course : "FY"
                },
                {
                    name : "amit",
                    age : 18,
                    course : "FY"
                }
            ]
        }
    ]
    return(
        <div>
            {
                collegeData.map((college, index) =>{
                    return(
                    <div key={index}>
                        <h3>College Name : {college.name}</h3>
                        <ol>
                                <h4>Course List : {college.courses.map((value, index)=>{
                                    return(
                                        <h6 key={index}>
                                            {value}
                                        </h6>
                                    )
                                })}</h4>

                                <h4>
                                    City : {college.city}
                                </h4>

                                <h4>
                                    Student List: {college.student.map((student, index)=>{
                                        return(
                                            <h6 key={index}>
                                                {student}
                                            </h6>
                                        )
                                    })}
                                </h4>
                            
                        </ol>
                    </div>
                    )
                })
            }
        </div>
    )
}
export default NestedLoop;