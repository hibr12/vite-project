import React, { Component } from 'react'
import './UpdatedState.css';
 class UpdatedState extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         name: "hirut",
         age: 22,
         faculty: this.props.faculty,
         shcoolname: "hawssa university",
         department: "software engineering",

      };
    }
    updateinfo=()=>{
        this.setState({
            name: "alem",
            age: 23,
            faculty: this.props.faculty,
            shcoolname: "addis ababa university",
            department: "mechanical engineering",
            bgcolor: "updateinfo2",
        });
    }
  render() {
    return (
      <div className={`updateinfo ${this.state.bgcolor}`}>
        <h1>this is about updated state component including the css with background color</h1>
        
        <h2>name: {this.state.name}</h2>
        <h2>age: {this.state.age}</h2>
        <h2>faculty: {this.state.faculty}</h2>
        <h2>school name: {this.state.shcoolname}</h2>
        <h2>department: {this.state.department}</h2>
        <button onClick={this.updateinfo}>update info</button>
      </div>
    )
  }
}

export default UpdatedState