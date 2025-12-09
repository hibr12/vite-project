import React, { Component } from 'react'
import './state.css';
 class State extends Component {
    constructor() {
      super()
    
      this.state = {
         chanel: "subscribe HIR MEDIA",
      };
    }
     changeMessage() {
        this.setState ({
            chanel: "thanks for subscribed",
        });
    }
  render() {
    return (

      <div>
       <h1>{this.state.chanel}</h1>
       <button className='buttun' onClick={() => this.changeMessage()}>click here</button>
      </div>
    )
  }
}

export default State