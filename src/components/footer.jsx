import React from 'react'
import { route } from '../informationProject/Routes'
 import { Link, NavLink } from 'react-router-dom';

export default function Footer() {

 function topPagetop(){
  window.scrollTo({
    top:0,
    behavior:"smooth"
  })
 }
  return (
    <div className='footer-div position-relative bottom-0  py-2 text-white ' dir='rtl'> 
    <div className="container">
      <div className="row">
        <div className="col-md-3">
         <div>
            <div className='d-flex align-items-center'>
            <span className='footer-span'>ع</span>
            <h3 className='me-3'>عدسه</h3>
          </div>

           <p>دونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.</p>
            <ul className='d-flex justify-content-start brands-div '>
                                <li><i class="fa-brands fa-x-twitter"></i></li>
                                <li><i class="fa-brands fa-linkedin"></i></li>
                                 <li><i class="fa-brands fa-github"></i></li>
                                    <li><i class="fa-brands fa-youtube"></i></li>


                             </ul>

         </div>
        </div>

         <div className="col-md-3">
         <div> 
              <h3 className='me-3 discover-content'>استكشف </h3>
              <ul>
                 {route.map((ele)=>  <li className="nav-item">
          <Link className="nav-link " onClick={topPagetop} aria-current="page" to={ele.path}>{ele.Linkname}</Link>
        </li>)}
               </ul>
 
           

         </div>
        </div>

          <div className="col-md-3">
         <div> 
              <h3 className='me-3 discover-content'>لتصنيفات</h3>
                 <ul  >
          <li>اضاءة </li>
          <li>بورتريه</li>
          <li>    مناظر طبيعية</li>
          <li>تقنيات</li>
          <li>معدات</li>
          <li>جميع المقالات</li>






        </ul>
 
           

         </div>
        </div>

       <div className="col-md-3">
         <div> 

              <h3 className='me-3 discover-content'>ابقى على اطلاع</h3>
              <p>اشترك للحصول على أحدث المقالات والتحديثات.</p>
              <input className='d-block w-75 mb-2 p-2 bg-dark  rounded-2' placeholder='ادخل البريد الألكتروني'/>
              <button className='btn-discover w-75'>اشترك الان</button>
                






  
           

         </div>
        </div>



      </div>
    </div>
    
    
    
    
            
    
    
    
    
    
    </div>
  )
}
