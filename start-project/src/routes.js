import { createBrowserRouter } from "react-router-dom";
import Personal from './pages/Personal';
import Home from './pages/Home';
import Address from './pages/Address';
import Finish from './pages/Finish';

const router = createBrowserRouter([

    {
        path: "/", 
        element: <Home /> 
    },
    {
        path: "/Personal", 
        element: <Personal /> 
    },
    {
        path: "/Address", 
        element: <Address /> 
    },
    {
        path: "/Finish", 
        element: <Finish /> 
    }

])

export default router