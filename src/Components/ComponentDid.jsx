import React, { Component } from 'react'
import './ComponentDid.css';
 class ComponentDid extends Component {
    constructor() {
      super()
    
      this.state = {
         
         age: 20,
      }
    }
    increament=()=>{
        this.setState({
          age:   30,
        })
    }
    componentDidMount() {
        console.log("component did mount called");
    }

    componentDidUpdate() {
        document.title="componentdidupdate";
       console.log("component did update")
    }
  render() {
    let {bgcolor}=this.props;
    return (
      <div className={`lesson ${bgcolor}`}>
        <h1>this is about component did mount and component did update</h1>
        <h1>{this.state.age}</h1>
         <button onClick={this.increament}>change</button>
      </div>
    )
  }
}

export default ComponentDid