import React from 'react'
import { Link } from 'react-router'

export default function Section1() {
    
  return (
    <>

    <div className='conent-div d-flex section1'>

        <div className='left-div'>
            </div>   
           <div className=' text-center'>
            
            
            
              
            <div className='d-flex  span-content align-items-center m-auto'>
                <h4 className='me-4 welcome-content'> مرحبا في عدسة </h4>
                <div className='big-div'>
                            <div className="small-div"></div>

                 </div>    
                              <div className="small-div2"></div>

           </div> 

           <div className="main-content text-white ">
            <h1 className='mt-3'>

                اكتشف <span className='span-h1'> فن</span> <br/>   التصوير الفوتوغرافي
                
            </h1>
        <p>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في <br/>التصوير</p> 

  <Link className='btn-more'to="/about">
  
                         اعرف المزيد
                         <i class="fa-solid fa-circle-exclamation"></i>

            </Link>
            
            <Link className='btn-discover'to="/blog">
                         <i class="fa-solid fa-arrow-left me-2"></i>
             استكشف المقالات


            </Link>

            <div className='row mt-3'>
                <div className="col-md-3">
                    <div className=' pen-div'>  
                        <i class="fa-solid fa-pen-nib"></i>
                        <h4>6</h4>
                        <h5>كاتب</h5>
                    </div>
                </div>



 <div className="col-md-3">
                    <div className=' pen-div'>
                        <i class="fa-solid fa-users"></i>  
                         <h4>4</h4>
                        <h5>تصنيفات</h5>
                    </div>
                </div>



                 <div className="col-md-3">
                    <div className=' pen-div text-center'>  
                        <i class="fa-solid fa-users"></i>
                        <h4 className='me-5'>+10الف</h4>
                        <h5>قارئ</h5>
                    </div>
                </div>


                 <div className="col-md-3">
                    <div className=' pen-div'>  
                        <i class="fa-solid fa-newspaper"></i>
                        <h4  className='text-center'>50+</h4>
                        <h5>مقالة</h5>
                    </div>
                </div>
                
            </div>

              
            
            </div>
            

            
            
            
            
            </div>   
              
    </div>




    
    </>
   )
}
