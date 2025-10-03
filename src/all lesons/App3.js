import React, { useState } from "react";
import './App.css'; 

function App(){

    const [count, setCount] = useState(0)

    const increment = function(){
        setCount(count + 1)
    }

    const subtraction = function(){
        setCount(count - 1)
    }

    const multiplicationByTwo = function(){
        setCount(count * 2)
    }

    const reset = function(){
        setCount(0)
    }



    return(
        <>
        <div>
            <h1 className="count">Счетчик: {count}</h1>
            <div>
            <button onClick={increment}> Увеличить</button>
            <button onClick={subtraction}> Уменьшить</button>
            <button onClick={multiplicationByTwo}> Умножить на 2</button>
            <button onClick={reset}> Сброс</button>
            </div>
            

        </div>
        </>
    )
}

export default App