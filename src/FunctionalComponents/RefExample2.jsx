import { useEffect, useRef, useState } from "react";

const RefExample2 = () => 
{
    const [inputValue, setInputValue] = useState("")
    const previousInputValue = useRef("");
    useEffect(()=>{
        previousInputValue.currrent = inputValue
    }, [inputValue])
    return (
        <div>
            <h1>
                Ref Example Problem 3
            </h1>
            <br/>
            <input placeholder="Start typing..." onChange={(e) => setInputValue(e.target.value)}/>
            {/* A */}
            <br/>
            Typed now: {inputValue}
            <br/>
            Typed Previously: {previousInputValue.currrent}
        </div>
    )
}
export default RefExample2
/*
Todo
- Add
- Update
- List
- Delete
- Complete

state => Reducer
Reducer => Operations functions for the state

{
    validation check
    Toast
    State update
    State update
    State update
    State update
}

{
    validation check
    Toast
    StateUpdate()
}

*/