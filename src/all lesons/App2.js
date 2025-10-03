import React from "react"; 

class Counter extends React.Component{

state = {
    count: 0,
}

increment = () => {
    this.setState({ count: this.state.count + 1 })
}

subtraction = () =>{
    this.setState({count: this.state.count - 1})
}

multiplicationByTwo = () =>{
    this.setState({count: this.state.count * 2})
}

divisionByTwo = () =>{
    this.setState({count: this.state.count / 2})
}

reset = () => {
    this.setState({count: 0})
}
    render(){
        return(
            <>
                <div>
                    <h2> Счетчик: {this.state.count}</h2>
                    <button onClick={this.increment}>Увеличить</button>
                    <button onClick={this.subtraction}>Уменьшить</button>
                    <button onClick={this.multiplicationByTwo}> Умножить на 2</button>
                    <button onClick={this.divisionByTwo}> Поделить на 2</button>
                    <button onClick={this.reset}>СБРОС</button>

                </div>
            </>
        )
    }
}

export default Counter