import React, { Component } from 'react'
import './state2.css';
 class State2 extends Component {
     constructor() {
      super()
    
      this.state = {
         chanel: "this is hibr media in this chanel you do different things that you want to do",
      };
    }
    Message() {
        this.setState({
            chanel: "if you want you can use different media other than hibr media",
        });
    }
  render() {
   
    return (
      <div>
         <h1>{this.state.chanel}</h1>
         <button className='btn' onClick={()=> this.Message}>change here</button>
      </div>
    )
  }
}

export default State2