import React, { Component } from 'react';
import './card.css';

export default class Card extends Component {
  render() {
    const { name, number, email,bcolor } = this.props;
    return (
       <div className={`container ${bcolor}`}>
            <h2>frontend developer</h2>
            <p>name: {name}</p>
            <p>number: {number}</p>
            <p>email:{email}</p>
          </div>
    )
  }
}

