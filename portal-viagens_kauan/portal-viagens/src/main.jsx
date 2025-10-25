import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import App from './App.jsx'
import Home from './pages/Home.jsx'
import Paris from './pages/Paris.jsx'
import Tokyo from './pages/Tokyo.jsx'
import NewYork from './pages/NewYork.jsx'
import Rio from './pages/Rio.jsx'
import Cairo from './pages/Cairo.jsx'
import Contact from './pages/Contact.jsx'

import './index.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, 
    children: [
      { path: "/", element: <Home /> },
      { path: "/paris", element: <Paris /> },
      { path: "/tokyo", element: <Tokyo /> },
      { path: "/new-york", element: <NewYork /> },
      { path: "/rio", element: <Rio /> },
      { path: "/cairo", element: <Cairo /> },
      { path: "/contato", element: <Contact /> },
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)