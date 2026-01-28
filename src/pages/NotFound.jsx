import React from 'react'
import { Link } from 'react-router'

export default function NotFound() {
  return (
       <div className='conent-div d-flex section1'>
     
             <div className='left-div'>
                 </div>   
                <div className=' text-center'>
                 
                 
                 
                   
                 <div className='d-flex  span-content  span-content2
                 align-items-center m-auto'>
                      <div className='not-found'>
                        <i class="fa-regular fa-face-frown-open fx-4"></i>
                       </div>    
      
                </div> 
     
                <div className="main-content text-white ">
                 <h1 className='mt-3'>
     
                  <h1 className='notfound-error'>404!</h1>                     
                 </h1>
                        <p>عفواً! الصفحة غير موجودة</p>     
       <Link className='btn-more'to="/">
       الانتقال الي الصفحه الرئيسيه
       
                               <i class="fa-solid fa-circle-exclamation"></i>
     
                 </Link>
                 
                 <Link className='btn-discover'to="/blog">
                              <i class="fa-solid fa-arrow-left me-2"></i>
                  استكشف المقالات
     
     
                 </Link>
     
              
     
                   
                 
                 </div>
                 
     
                 
                 
                 
                 
                 </div>   
                   
         </div>
     
  )
}
