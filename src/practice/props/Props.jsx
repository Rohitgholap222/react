
import PropsPassing from "./Propspassing"
function Props(){
    const userData = {
    name : "rohit",
    age : 23,
    email : "rohit@gmail.com"
  }

  const userData1 = {
    name : "rohit",
    age  : 67,
    email : "rakesh@gail.com"
  }
  return (
    <>
      <PropsPassing data={userData} />
  
      <PropsPassing data={userData1} />
    </>
  )
}
export default Props;