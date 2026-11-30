import { useEffect, useState } from "react"

const UseEffectExample = () =>
{
    const [temp, setTemp] = useState("")
    const [count, setCount] = useState(0)

    useEffect(()=>
        {
            console.log("The component is up!")
            setTimeout(() => {
                console.log("Guess What! The time is done!")
            }, 5000);
        }, [])
    
    useEffect(()=>
        {
            console.log("It looks like temp is updated now!")
        }, [temp])
        /*
        useEffect - with no dependency param => gets called on EACH render  => Updating component
        useEffect - with blank dependency param => gets called on first render only => mounting 
        */

    return (
        <div>
            <div>Hello Use Effect Hook!</div>
            <br/>
            Temp: {temp}
            <br/>
            <input id="tempID"/>
            <br/>
            <button onClick={()=>
                {
                    setTemp(document.getElementById("tempID").value)
                }}>Update state</button>
            <br/>
            Count: {count}
            <br/>
            <button onClick={()=>
                {
                    setCount(count+1)
                }}>Update count</button>
        </div>
    )
}
export default UseEffectExample
