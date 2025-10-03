import React, { useEffect, useMemo, useState } from "react";
import './App.css'; 
import Memo from "../hooks/Memo";

function App(){

    const [count, setCount] = useState(0)


    useEffect(()=>{
        console.log("hi")
    }, [count]);

    const memoiz = useMemo(()=>{
        console.log("Тяжелый расчет")
        let num = 0
        for (let i = 0; i < 10000000; i++){
            num += i 
        }
        return num
    }, [count]); // Пересчет только при измнении count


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
        <Memo />
        </>
    )
}

export default App