import React from 'react';
import * as ReactDOM from 'react-dom';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router-dom';


// react-redux
import { Provider } from "react-redux"
import { store } from './store/configureStore.js';

import './index.css';
import App from './App';

ReactDOM.render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById('root')
)
