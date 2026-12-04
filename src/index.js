import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import MyCustomComponent from './MyCustomComponent';
import MyFunctionalComp from './MyFunctionalComp';
import Parent from './PassingData/Parent';
import Forms from './ReactFormExample/Forms';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navigation from './RouterExample/Navigation';
import Home from './RouterExample/Home';
import Login from './RouterExample/Login';
import SignUp from './RouterExample/SignUp';
import CompA from './FunctionalComponents/CompA';
import Student from './FunctionalComponents/Student';
import StudentTest from './FunctionalComponents/StudentTest';
import UseEffectExample from './FunctionalComponents/UseEffectExample';
import PropDrillingExample from './FunctionalComponents/PropDrillingExample';
import RefExample from './FunctionalComponents/RefExample';
import RefExample1 from './FunctionalComponents/RefExample1';
import RefExample2 from './FunctionalComponents/RefExample2';
import ReducerExample from './FunctionalComponents/ReducerExample';
import Memoization from './FunctionalComponents/Memoization';
import CustomHook from './FunctionalComponents/CustomHook';
import ReduxExample from './ReduxExample/ReduxExample';
import { Provider } from 'react-redux';
import {store} from './ReduxExample/store';

// {/* <App color="green" size="11" onClickEvent={ ()=>{
    //   console.log("This is the onClickEvent of App!!!")
    // } }/> */}
    // {/* <MyCustomComponent/> */}
    // {/* <MyFunctionalComp/> */}
    // <div><div/>
    // <React.StrictMode>
    // <Parent/>
    // <Forms/>
  // </React.StrictMode>
const root = ReactDOM.createRoot(document.getElementById('root'));

const myClickFunction = () =>
  {
    console.log("The function is clicked from child to parent!!")
  }

const sendDataFromChild = (message) =>
{
  console.log("Data received in Parent: ", message)
}

root.render(
  // <BrowserRouter>
  //     <Routes>
  //       <Route path="/" element={<Navigation />}>
  //         <Route index element={<Home />} />
  //         <Route path="/login" element={<Login />} />
  //         <Route path="/signup" element={<SignUp />} />
  //         <Route path="/functionalComponent" element={<CompA/>}/>
  //       </Route>
  //     </Routes>
  // </BrowserRouter>
  // <CompA color="red" backgroundColor="yellow" onClick={myClickFunction} sendData={sendDataFromChild}/>
  // <Student/>
  // <UseEffectExample/>
  // <PropDrillingExample/>
  // <RefExample/>
  // <RefExample1/>
  // <RefExample2/>
  // <ReducerExample/>
  // <Memoization/>
  // <div>
  //   <CustomHook/>
  //   <hr/>
  //   <CompA/>
  // </div>
  <Provider store={store}>
    <ReduxExample/>
  </Provider>
);