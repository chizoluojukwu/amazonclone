import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router-dom';

import './index.css';
import App from './App';
import { StateProvider } from "./reducer/StateProvider"
import reducer, { initialState } from "./reducer/reducer"

ReactDOM.render(
  <BrowserRouter>
    <StateProvider reducer={reducer} initialState={initialState}>
      <App />
    </StateProvider>
  </BrowserRouter>,
  document.getElementById('root')
)