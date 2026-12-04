let initialState = {
    "count": 0,
    todos: []
}
const reducer = (state = initialState, action) => 
{
    switch (action.type) 
    {
        case "INCREMENT":
            return {"count": state.count + action.payload}
        case "DECREMENT":
            return {"count": state.count - action.payload}
        default:
            return state
    }
};

export default reducer
