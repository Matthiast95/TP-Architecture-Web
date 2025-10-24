import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createClient } from '@supabase/supabase-js';
import 'bootstrap/dist/css/bootstrap.min.css';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();


const supabaseUrl = 'https://msndkidyqfyrkqoawqaz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1zbmRraWR5cWZ5cmtxb2F3cWF6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5MTIxNTgsImV4cCI6MjA3NjQ4ODE1OH0.AMD2Z0wEhW0SCEAnBrV2corso1YxysWqYywhKmhBSQ8';
export const supabase = createClient ( supabaseUrl , supabaseKey );

