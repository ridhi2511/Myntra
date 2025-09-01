// import React from 'react'
import { useDispatch, useSelector } from 'react-redux';


const ConnectedComponent = () => {
    const count = useSelector((state) => state.count);
    const dispatch = useDispatch();
    const increment = () => dispatch({ type: 'INCREMENT' });
    const decrement = () => dispatch({ type: 'DECREMENT' });
    const reset = () => dispatch({ type: 'RESET' });
    return (
        <div>
            <h1>Connected Component</h1>
            <p>Count: {count}</p>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}

export default ConnectedComponent
