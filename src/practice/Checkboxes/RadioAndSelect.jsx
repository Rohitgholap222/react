import { useState } from "react"

function RadioAndSelect() {
    const [gender, setGender] = useState("female");

    function handleChnage(event){
        setGender(event.target.value)
    }
    return(
        <>
        <h3>Radio buttons</h3>
        <h4>Select gender :</h4>
        <input type="radio" id="m" value="male" name="gender" onChange={handleChnage}/>
        <label htmlFor="m">Male</label>

        <input type="radio" id="f" value="female" name="gender" onChange={handleChnage}/>
        <label htmlFor="f">Female</label>  

        <h4> SLECTED GENDER : {gender} </h4> 
        <hr />

        <h4>Drop down</h4>
        <label htmlFor="brands">Choose Brands:</label>
        <select name="brands" id="brands">
        <option value="lenovo">Lenovo</option>
        <option value="hp">HP</option>
        <option value="asus">Asus</option>
        <option value="acer">Acer</option>
        </select>

        </>
    )
}
export default RadioAndSelect