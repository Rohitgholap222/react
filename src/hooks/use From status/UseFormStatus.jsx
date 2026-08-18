import { useFormStatus } from "react-dom";

function UseFormStatus() {
    const HandleUpdate = async () => {
        await new Promise(res => setTimeout(res, 5000));
        console.log("function called");
    }

    function CustomerForm() {
        const { pending } = useFormStatus();
        return (
            <div>
                <input type="text" placeholder="enter name" />
                <br /><br />

                <input type="password" placeholder="enter passowrd" />
                <br /><br />

                <button disabled={pending}> {pending ? "submitting..." : "submit"} </button>
            </div>
        )
    }
    return (
        <div>
            <h1>UseFormStatus Hook in react Form</h1>
            <form action={HandleUpdate}>
                <CustomerForm />
            </form>
        </div>
    )
}

export default UseFormStatus
