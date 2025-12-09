import React, { Component } from 'react'

 class NormalState extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         name: "hibru",
         age: 22,
         faculty: this.props.faculty,
         shcoolname: "addis ababa university",
         department: "computer science",

      };
    }
  render() {

    return (
      <div>
        <h1>this is about the state variable</h1>
        <h2>name: {this.state.name}</h2>
        <h2>age: {this.state.age}</h2>
        <h2>faculty: {this.state.faculty}</h2>
        <h2>school name: {this.state.shcoolname}</h2>
        <h2>department: {this.state.department}</h2>
      </div>
    )
  }
}

export default NormalState