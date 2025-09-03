import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Leftbar from './components/Leftbar/Leftbar'
import Rightbar from './components/Rightbar/Rightbar'
import { Outlet } from 'react-router-dom'
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'
function Layout() {
  const queryClient = new QueryClient()
  return (
    <QueryClientProvider client={queryClient}>
    <div className='theme-dark'>
        <div>
            <Navbar/>
        </div>
        <div className='flex'>
            <Leftbar/>
            <div style={{flex:6}}>
            <Outlet/>
            </div>
            <Rightbar/>
        </div>
    </div>
    </QueryClientProvider>
  )
}

export default Layout
