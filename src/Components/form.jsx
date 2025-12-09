import React, { Component } from 'react'
import './form.css';
export default class Form extends Component {
  render() {
    let {bgcol}=this.props
    return (
      <div className={`form ${bgcol}` }>
        <form action="">
            Name:
            <input type="text" placeholder='enter name'/><br />
            Sex:
            male
            <input type="radio" name='sex' value="male" />
            female
            <input type="radio" name='sex' value="female" /><br />
            <input type="button" name='button' value= "button" />
        </form>
      </div>
    )
  }
}
