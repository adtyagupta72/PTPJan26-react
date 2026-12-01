// import { useState } from "react";
// import Todos from "./Todos";

// const Memoization = () => 
// {
//     const [count, setCount] = useState(0);
//     const [todos, setTodos] = useState(["todo 1", "todo 2"]);

//     const increment = () => 
//     {
//         setCount((c) => c + 1)
//     }

//     const addTodo = ()=>        //CallBack Function for Todos
//     {
//         setTodos((t) => [...t, "New Todo"]);
//     }

//     return (
//         <>
//             <Todos todos={todos} addTodo={addTodo} />
//             <hr />
//             <div>
//                 Count: {count}
//                 <br/>
//                 <button onClick={increment}>+</button>
//             </div>
//         </>
//     );
// };
// export default Memoization


import { useCallback, useMemo, useState } from "react";
import Todos from "./Todos";

const Memoization = () => 
{
    console.log("Hello"); console.log("Hi")
    const [count, setCount] = useState(0);
    const [todos, setTodos] = useState(["todo 1", "todo 2"]);

    const calculation = useMemo(()=> expensiveCalculation(count), [count])        //=>

    const increment = () => 
    {
        setCount((c) => c + 1)
    }

    const addTodo = useCallback(()=>
    {
        setTodos((t) => [...t, "New Todo"]);
    }, [todos])

    return (
        <>
            <Todos todos={todos} addTodo={addTodo} />
            <hr />
            <div>
                Count: {count}
                <br/>
                <button onClick={increment}>+</button>
            </div>
            <h2>Expensive Calculation</h2>        {/*=> */}
            {calculation}                           {/*=> */}
        </>)
}

const expensiveCalculation = (num) => 
{
    console.log("Calculating...");
    for (let i = 0; i < 1000000000; i++) 
    {
        num += 1;
    }
    return num;
}

export default Memoization