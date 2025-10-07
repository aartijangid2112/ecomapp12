import { useState } from "react";

function Login() {
    const [username, setUsername] = useState("aarti");
    const onSubmitHandler = (event) => {
        event.preventDefault();
        console.log(username);
    }

    const onChangeHandler = (event) => {
        setUsername(event.target.value)
        console.log(username);
    }
    return (
        <>
            <form onSubmit={onSubmitHandler}>
                <input type="text"
                    name="username"
                    onChange={onChangeHandler}
                    value={username}
                />
                <button>Submit</button>
            </form>
        </>
    )
}
export default Login;