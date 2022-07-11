import { Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';

import './App.css';
import Checkout from './components/checkout/Checkout';
import Header from './components/layout/Header';
import Home from './components/pages/Home';
import Login from './components/login/Login';
import { useInitialize } from "./hooks/useInitialize"

const App = () => {
  const initialize = useInitialize()
  useEffect(() => {
    initialize();
  }, [])
  return (
    <div className='app'>
      <Routes>
        {/* <Route path='/' element={<Header/>}/> */}
        <Route path='/' element={[<Header key={1}/>, <Home key={2} />]}/>
        <Route path='/checkout' element={[<Header key={1}/>, <Checkout key={2} />]} />
        <Route path='/login' element={[<Login />]} />        
      </Routes>
    </div>
  );
}

export default App;
