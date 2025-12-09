 /*
 import React from "react";

const SudentName = (props) => {
    let {name,age,sex}=this.props;
    return ( 
        <div className="stuname">
           <p>name:{name}</p>
           <p>age: {age} </p>
           <p>sex: {sex} </p>
        </div>
     );
}
 
export default SudentName;




import React from 'react'

function Sudentname(props) {
    let {name,age,sex}=this.props
  return (
    <div className= "stuname" >
         <p>name:{name}</p>
           <p>age: {age} </p>
           <p>sex: {sex} </p>
    </div>
  )
}

export default Sudentname
*/
import React, { Component } from 'react'
import './props.css';
export default class Sudentname extends Component {
  render() {
    let {name,age,sex,bgcolor}=this.props
    return (
      <div className= {`stuname ${bgcolor}`} >
         <p>name:{name}</p>
           <p>age: {age} </p>
           <p>sex: {sex} </p>
    </div>
    )
  }
}


