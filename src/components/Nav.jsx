import React from 'react'
import { NavLink } from 'react-router-dom';
 import logo from '../assets/logo-GdqARQRt.png';
import { route } from '../informationProject/Routes';
 

export default function Nav() {
  return (
    <>
   <nav className="navbar navbar-expand-lg bg-body-tertiary position-fixed w-100"data-bs-theme="dark">
  <div className="container">
     <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>

    <div className="collapse navbar-collapse justify-content-between " id="navbarText">
            <div>
                           <a className="navbar-brand" href="#">ابدأ للقراءه</a>
                           <i class="fa-solid fa-magnifying-glass"></i>

            </div>
      <ul className="navbar-nav ">
        {route.map((ele)=>  <li className="nav-item">
          <NavLink className="nav-link " aria-current="page" to={ele.path}>{ele.Linkname}</NavLink>
        </li>)}
       
      </ul>

      <div className="navbar-text d-flex  align-items-center">
        <div className="content  ">
            <h3 className='text-end' >عدسه</h3>
            <h4>عالم التصوير الفوتوغرافي</h4>
        </div>
        <img src={logo} className='logo'/>
       </div>

    </div>
  </div>
</nav>

    
    
    </>
   )
}
