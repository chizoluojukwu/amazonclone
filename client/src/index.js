import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router-dom';

// react-redux
import { Provider } from "react-redux"
import { store } from './store/configureStore.js';

import './index.css';
import App from './App';
import { StateProvider } from "./reducer/StateProvider"
import reducer, { initialState } from "./reducer/basket"


ReactDOM.render(
  <BrowserRouter>
  <Provider store={store}>
    <StateProvider reducer={reducer} initialState={initialState}>
      <App />
    </StateProvider>
  </Provider>
  </BrowserRouter>,
  document.getElementById('root')
)