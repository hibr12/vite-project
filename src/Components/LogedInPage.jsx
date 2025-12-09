import React, { Component } from 'react'

 class LogedInPage extends Component {
    constructor() {
      super()
    
      this.state = {
        name: "hibru",
        department: "computer science",
        fcaulity: "computting",
      };
    }
    componentWillUnmount (){
        alert("you are succefully loged out");
    }
  render() {
    return (
      <div className='login'>
        <h1>loged in page</h1>
        <h3>{this.state.name}</h3>
        <h3>{this.state.department}</h3>
        <h3>{this.state.fcaulity}</h3>
      </div>
    )
  }
}

export default LogedInPage