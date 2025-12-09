import React, { Component } from 'react'
import './UpdatedState.css';
 class UpdatedState2 extends Component {
    constructor() {
      super()
    
      this.state = {
         value: 0,
      };
    }
    increamentValue=()=>{
        this.setState({
            value: this.state.value + 1,
        });
    }
    decreamentvalue=()=>{
        this.setState({
            value: this.state.value - 1,
        });
    }
    resetvalue=()=>{
        this.setState({
            value: 0,
        });
    }
  render() {
    let initialText= "even";
    let updatedText= "odd";
    let displayText= this.state.value%2==0 ? initialText :updatedText ;

    return (
      <div className='updatedState2'>
        <h1>this is about updated state component two</h1> 
        <h2>{this.state.value}</h2>
        <button onClick={this.increamentValue}>increament</button>
        <button onClick={this.decreamentvalue}>decreament</button>
        <button onClick={this.resetvalue}>reset</button>
        <h1>{displayText}</h1>
      </div>
    )
  }
}

export default UpdatedState2