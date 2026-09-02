import { useActionState } from "react";

function UseActionState() {

    const handleSubmit = async (previosData, formData) => {
        const name = formData.get('name')
        const password = formData.get('password')



        await new Promise(res => setTimeout(res, 2000))
        console.log("HandleSubmit function called = ", name, " ,", password);
        if (name && password) {
            return { messege: "Data Submitted", name, password }
        }
        else {
            return { error: "failed , please fill data", name, password }
        }
    }
    const [data, action, pending] = useActionState(handleSubmit, undefined);
    return (
        <div>
            <h2>UseActionState form</h2>
            <form action={action}>
                <input type="text" placeholder="enter name" name="name" />
                <br /><br />

                <input type="password" placeholder="enter password" name="password" />
                <br /><br />
                <button disabled={pending} >submit </button>
            </form>
            {
                data?.error && <span style={{color:"red"}}>{data?.error}</span>
            }
            {
                data?.messege && <span style={{color:"green"}}>{data?.messege}</span>
            }

            <h3>Name : {data?.name}</h3>
            <h3>Password : {data?.password}</h3>
        </div>
    )
}
export default UseActionState;