import { useDispatch, useSelector } from "react-redux";

const ReduxExample = () => 
{
    const count = useSelector((state) => state.count)
    const dispatch = useDispatch()

    return (
        <div>
            <h1>Redux Example</h1>
            <br/>
            Count: {count}
            <br/>
            <button onClick={()=>{
                dispatch({
                    type: "INCREMENT",
                    payload: 1
                });
            }}>Increment by 1</button>
            <br/>
            <button onClick={()=>{
                dispatch({
                    type: "INCREMENT",
                    payload: 5
                });
            }}>Increment by 5</button>
            <br/>
            <button onClick={()=>{
                dispatch({
                    type: "DECREMENT",
                    payload: 1
                });
            }}>Decrement</button>
        </div>
    )
}
export default ReduxExample
