import { createBrowserRouter } from 'react-router-dom'
import Layout from '../pages/Layout'
import Board from '../pages/Board'
import SignIn from '../pages/SignIn'
import SignUp from '../pages/SignUp'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Board />,
      },
      {
        path: 'signin',
        element: <SignIn />,
      },
      {
        path: 'signup',
        element: <SignUp />,
      },
    ],
  },
])
