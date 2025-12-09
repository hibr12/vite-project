
import React from 'react';
import './App.css';
import Card from './components/Card.jsx';
import Sudentname from './Components/props.jsx';
import Form from './Components/form.jsx';
import State from './Components/state.jsx';
import State2 from './Components/state2.jsx';
import NormalVrialble from './Components/NormalVrialble.jsx';
import NormalState from './Components/NormalState.jsx';
import UpdatedState from './Components/UpdatedState.jsx';
import UpdatedState2 from './Components/UpdatedState2.jsx';
import InLineStateUpdate from './Components/InLineStateUpdate.jsx';
import ComponentDid from './Components/ComponentDid.jsx';
//import ComponentWill from './Components/Componentwill.jsx';


function App() {
 

  return (
    <>
    <section className="bussiness-card">
        <h1>bussiness card app using htnl and css</h1>
          <div className="card1">
            <h2>frontend developer</h2>
            <p>name: hibru</p>
            <p>phone number: 1234567890</p>
            <p>email: hibru@gmail.com</p>
          </div>
          <div className="card2">
            <h2>frontend developer</h2>
            <p>name: zelalem</p>
            <p>phone number: 355366457</p>
            <p>email: zelalem@gmail.com</p>
          </div>
          <div className="card3">
            <h2>frontend developer</h2>
            <p>name: getanew</p>
            <p>phone number: 223654312</p>
            <p>email: getanew@gmail.com</p>
           
          </div>
          
    </section>
    <div>
            <h2> another frontend developer using props</h2>
            <Card
            bcolor="card1"
            name="denekew" 
            number="59742374"
            email="denu@gmail.com"/>

            <Card
            bcolor="card2"
            name="demeke" 
            number="643468798"
            email="deme@gmail.com"/>
            <Card
            bcolor="card3"
            name="asnake" 
            number="476979237"
            email="asne@gmail.com"/>
     </div>
     <Sudentname
     name="menge"
     age="20"
     sex= "male"
     bgcolor= "stu1" />

     <Form bgcol= "form1" />
     <State/>
     <State2/>
     <NormalVrialble/>
     <NormalState faculty="computting" />
     <UpdatedState faculty="engineering" />
     <UpdatedState2/>
     <InLineStateUpdate bgcolor="color1"/>
     <ComponentDid bgcolor="color2"/>
     
     
    </>
  )
}

export default App
