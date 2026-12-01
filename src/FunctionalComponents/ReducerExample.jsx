import { useReducer } from "react";

const reducer = (state, action) =>
{
    switch (action.type)
    {
        case "COMPLETE":
            return state.map((todo) =>
            {
                if (todo.id === action.id)
                {
                    return { ...todo, complete: !todo.complete };
                }
                else
                {
                    return todo;
                }
            });
        case "ADD":
            const newObj = {
                id: 4,
                title: "Todo 4",
                complete: false
            }
            return [...state,newObj ]
        default:
            return state;
    }
};

const ReducerExample = () => 
{
    const initialTodos = [
        {
            id: 1,
            title: "Todo 1",
            complete: false
        }, 
        {
            id: 2,
            title: "Todo 2",
            complete: false
        }, 
        {
            id: 3,
            title: "Todo 3",
            complete: false
        }
    ]
    const [todos, dispatch] = useReducer(reducer, initialTodos);
    const handleComplete = (todo) => 
    {
        dispatch(
            { 
                type: "COMPLETE", 
                id: todo.id 
            });
    };
    return (
        <div>
            <button onClick={()=>dispatch({type: "ADD"})}>Add</button>
            {todos.map((todo) => {
                    if(todo.complete)
                    {
                        return <div key={todo.id}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={todo.complete}
                                    onChange={() => handleComplete(todo)}
                                />
                                <s>{todo.title}</s>
                            </label>
                        </div>
                    }   
                    else
                    {
                        return <div key={todo.id}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={todo.complete}
                                    onChange={() => handleComplete(todo)}
                                />
                                {todo.title}
                            </label>
                        </div>
                    }
                })
            }
    </div>
    )
}
export default ReducerExample