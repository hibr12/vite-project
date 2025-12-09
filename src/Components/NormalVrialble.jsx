import React, { Component } from 'react'

 class NormalVrialble extends Component {
  render() {
     let x=50;

    const increacmentNum=() =>{
        x=x+1;
        console.log(x);
        return x;
    }
      let z;
    let array=["apple","banana","mango","grape","orange","kiwi","peach","pear","plum","cherry","watermelon"];
    for(let i=0; i<array.length; i++){
         z=array[i];
    
    }
    

    const changeFruit= ()=>{
            for(let i=0; i<array.length; i++){
            z=z+array[i+1];
            
        }
      console.log(z);
            return z;
        
    }

    return (
      <div>
        <h1>normal variable example with out state</h1>
        <h2>{x}</h2>
        <h2>{z}</h2>
        <button onClick={increacmentNum}>increament</button>
        <button onClick={changeFruit}>change fruit</button>
      </div>
    )
  }
}

export default NormalVrialble