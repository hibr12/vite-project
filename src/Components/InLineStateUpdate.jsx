import React, { Component } from 'react'
import './InLineStateUpdate.css';
 class InLineStateUpdate extends Component {
    constructor() {
      super()
    
      this.state = {
         count: 0,
        
      }
    }
    
    
  render() {
    return (
    
      <div className= {`${this.props.bgcolor}`}>
        <h1 id='lesson'>This is inline state update component</h1>
        <button onClick={()=>this.setState({count:this.state.count+1})}>count { this.state.count}</button>
      </div>
    )
  }
}

export default InLineStateUpdate