import { useReducer } from 'react'

type Action = { type: "increment" } | { type: "decrement" };

export default function Ex7() {
    const [state, dispatch] = useReducer(
        (state: { count: number }, action: Action) => {
        switch (action.type) {
            case "increment":
                return { count: state.count + 1 };
            case "decrement":
                return { count: state.count - 1 };
            default:
                return state;
    }},{ count: 0 });

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Số đếm: {state.count}</h2>
            <button onClick={() => dispatch({ type: "increment" })} style={{ margin: "5px", padding: "10px" }}>Tăng</button>
            <button onClick={() => dispatch({ type: "decrement" })} style={{ margin: "5px", padding: "10px" }}>Giảm</button>
        </div>
    )
}
