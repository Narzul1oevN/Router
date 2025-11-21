import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from './Layout/Layout';
import { RouterProvider } from 'react-router';
import Firts from './pages/firstPage';
import Second from './pages/secondPage';
import ThirdPage from './pages/thirdPage';

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Firts />
        },
        {
          path: "learnItPage",
          element: <Second />
        },
        {
          path:"/singe/:id",
          element: <ThirdPage/>
        }
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
