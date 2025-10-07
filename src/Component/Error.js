import { useRouteError } from "react-router-dom"

function Error(){
    const err = useRouteError();
    console.log(err);
    return (
        <>
        <h1>{err.status}</h1>
        <h2>{err.statusText}</h2>
        <p>{err.data}</p>
        <img src="https://tse3.mm.bing.net/th/id/OIP.JdQDCk0yfJIn13wsXBcHpAHaEK?pid=Api&P=0&h=180"/>
        </>
    )
}
export default Error;