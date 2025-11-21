import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>

        {/* headr */}
      <div style={{width:"100%", height:"50px", display:"flex", justifyContent:"space-evenly", alignItems:"center"}}>
          <h1>Headr</h1>
          <Link to={"/"}>first</Link>
          <Link to={"/learnItPage"}>second</Link>
          <h1>cart</h1>
      </div>

      <Outlet/>
    </div>
  )
}

export default Layout
