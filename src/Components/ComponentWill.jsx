import React, { Component } from 'react'
import LogedInPage from './Components/LogedInPage.jsx';
 class ComponentWill extends Component {
    constructor() {
      super()
    
      this.state = {
         show: false,
      };
    }
    //<LogedInPage/>:<LogedInPage/>
    changeShow=()=>{
        this.setState({
            show: !this.state.show,
        });
    }
  render() {
    
    return (
      <div>
        <h1>logedinpage</h1>
        <h2>{this.state.show?<LogedInPage/>:<LogedInPage/>}</h2>
        <button onClick={this.changeShow}>{this.state.show?"log in":"log out"}</button>
      </div>
    )
  }
}

export default ComponentWill