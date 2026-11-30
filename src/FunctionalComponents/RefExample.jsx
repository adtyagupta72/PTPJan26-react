import { useEffect, useRef, useState } from "react"

// const RefExample = ()=>
// {
//     let count = 0
//     const [myCount, setMyCount] = useState(0)
//     console.log("count before return: ", count)
//     return (<div>
//         <h1>
//             Ref Example
//         </h1>
//         <br/>
//         Count: {count}
//         <br/>
//         <button onClick={()=>{
//             count = count+1
//             console.log("Count: ", count)
//             console.log("My Count: ", myCount)
//             }}>
//                 Increment
//         </button>
//         <br/>
//         My Count: {myCount}
//         <br/>
//         <button onClick={()=>{
//             setMyCount(myCount+1)   //Asynchronous call
//             console.log("Count: ", count)
//             console.log("My Count: ", myCount)
//             }}>
//                 Increment My Count
//         </button>
//     </div>)
// }

// const RefExample =  () => 
// {
//     const [countRenders, setCountRenders] = useState(0)
//     const [tempCount, setTempCount] = useState(0)
//     useEffect(()=>{
//         // setCountRenders(countRenders+1)
//     })
//     return (<div>
//         <h1>
//             Ref Example
//         </h1>
//         <button onClick={()=>setTempCount(tempCount+1)}>Increment</button>
//     </div>)
// }

const RefExample =  () => 
{
    // const [countRenders, setCountRenders] = useState(0)
    const countRenders = useRef(0)
    const [tempCount, setTempCount] = useState(0)
    useEffect(()=>{
        // setCountRenders(countRenders+1)
        countRenders.current += 1
    })
    return (<div>
        <h1>
            Ref Example
        </h1>
        <br/>
        Render count: {countRenders.current}
        <br/>
        <button onClick={()=>setTempCount(tempCount+1)}>Increment</button>
    </div>)
}
export default RefExample
