import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from "react-router-dom";
import './index.css';
import router from './routes';
import UserProvider from './providers/userProvider';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render( 
    <React.StrictMode >
        <UserProvider>
         <RouterProvider router = {router}/> 
        </UserProvider>
    </React.StrictMode >
);