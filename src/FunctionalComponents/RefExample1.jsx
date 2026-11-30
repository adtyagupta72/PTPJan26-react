import { useRef } from "react"

const RefExample1 = () =>
{
    const username = useRef()
    const password = useRef()
    return (
        <div>
            <h1>
                Ref Example Problem 2
            </h1>
            {/* <form> */}
                <label>
                    Username:
                    <input placeholder="Username" ref={username}/>
                </label>
                <br/>
                <label>
                    Password:
                    <input type="password" placeholder="Password" ref={password}/>
                </label>
                <br/>
                <button onClick={()=>
                    {
                        console.log("Username: ", username.current.value)
                        console.log("Password: ", password.current.value)
                    }}>Login</button>
            {/* </form> */}
        </div>
    )
}
export default RefExample1