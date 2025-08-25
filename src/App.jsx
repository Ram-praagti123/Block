import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Homepage from './componet/Pages/Homepage'
import Navbar from './componet/Navbar/Navbar';
import Home from './componet/Home/Home';
import Post from './componet/Explor-Post/Post';
import Createpost from './componet/Create-post/Createpost';
import Postmodel from './componet/Create-post/Postmodel';
import Layout from './componet/Pages/Layout/Layout';
import Login from './componet/login/Login'
import Pagenotfound from './componet/Pagenotfound';
import PriveRouter from './componet/Pages/PriveRouter'; 
import Detailspage from './componet/Pages/Detailspage';

  
function App() {
  const router = createBrowserRouter([{
    path:'/', element:<PriveRouter><Layout/></PriveRouter>,
    children:[
       { path: '/', element: <Homepage/> }, 
       {path:'/post',element:<Post/>},
        {path:'/Createpost',element:<Createpost/>},
         {path:'/Postmodel',element:<Postmodel/>},
          {path:'/Postmodel',element:<Postmodel/>},
           {path:'/*',element:<Pagenotfound/>},
           {path:'/details/:id',element:<Detailspage/>},

    ]
  }, {path:'/login',element:<Login/>}]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App


