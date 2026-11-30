import { createContext, useContext, useState } from "react"

const CountContext = createContext()

const PropDrillingExample = () =>
{
    const [count, setCount] = useState(0)
    return (
        <CountContext.Provider value={count}>
            <div style={{backgroundColor: "#27F2F5", height: "1000px"}}>
                <h1>
                    Parent component PropDrillingExample
                </h1>
                <br/>
                <button onClick={()=>setCount(count+1)}>Increment</button>
                <br/>
                <Component1 />
            </div>
        </CountContext.Provider>
    )
}

const Component1  = ()=>
{
    return (<div style={{backgroundColor: "#f53527", height: "900px", padding:"5px", margin:"5px"}}>
        <h2>
            Child Component1
        </h2>
            <br/>
            <Component2  />
    </div>)
}

const Component2  = ()=>
{
    return (<div style={{backgroundColor: "#27f55e", height: "800px", padding:"5px", margin:"5px"}}>
        <h2>
            Child Component2
        </h2>
            <br/>
            <Component3 />
    </div>)
}
const Component3  = ()=>
{
    return (<div style={{backgroundColor: "#d3f527", height: "600px", padding:"5px", margin:"5px"}}>
        <h2>
            Child Component3
        </h2>
            <br/>
            <Component4 />
    </div>)
}
const Component4  = ()=>
{
    return (<div style={{backgroundColor: "#dd27f5", height: "500px", padding:"5px", margin:"5px"}}>
        <h2>
            Child Component4
        </h2>
        
            <br/>
            <Component5 />
    </div>)
}
const Component5  = ()=>
{
    return (<div style={{backgroundColor: "#27f5e0", height: "400px", padding:"5px", margin:"5px"}}>
        <h2>
            Child Component5
        </h2>
            <br/>
            <Component6 />
    </div>)
}
const Component6  = ()=>
{
    const count = useContext(CountContext)
    return (<div style={{backgroundColor: "#f5a627", height: "100px", padding:"5px", margin:"5px"}}>
        <h2>
            Child Component6
        </h2>
        Count: {count}
        <br/>
    </div>)
}

export default PropDrillingExample
