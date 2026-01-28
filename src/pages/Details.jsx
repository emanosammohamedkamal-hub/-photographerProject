 import React, { useState } from 'react'
import Section1 from '../components/homeComponent/section1'
import { Link, useParams } from 'react-router'
import { posts } from '../informationProject/users'
import Section2 from '../components/homeComponent/Section2'
import { NavLink } from 'react-router-dom';
    
 
 export default function Details() {
  const { id } = useParams();
  
  
        const user = posts.posts.filter(e => e.id == id);
        let content=user.map((ele)=>ele.content.split(/\r?\n\s*\n/))
          let[contents,setcontents]=useState([content[0][1],content[0][3],content[0][5],content[0][7],content[0][9]])
               let randomIndex= Math.floor(Math.random() * posts.posts.length)    
              console.log(randomIndex)
                      function details() {
                         window.scrollTo({
                                 top: 0,
                          behavior: "smooth"
                          });

                          }  
                                    let users=posts.posts.slice(randomIndex,randomIndex+3)
                                    console.log(users)
  
        return<>

      {user.map(function(ele){return  <div className='position-relative text-white  text-end'>
              <img src={ele.image} className='image-details'/>
 

                            
                    <div className='position-absolute content-details text-end z-3  '>
                      <div className='d-flex justify-content-end mb-3'>
                        <h3>{ele.category}</h3>
                        <span className='d-flex align-items-center ms-4'>
                        <h4>{ele.date}</h4>
                        <i class="fa-solid fa-calendar"></i>
                        </span>
                         <span className='d-flex align-items-center ms-4'>
                        <h4>{ele.readTime}</h4>
                        <i class="fa-solid fa-clock"></i>
                        </span>
                        </div>
                       <p className='avatar-title mb-5'>{ele.title}</p>
                        <span className='d-flex  ms-auto align-items-center person-image '>
                          <span className='me-3'>
                             <h4 className='p-0 m-0'>{ele.author.name} </h4>
                               <h5>{ele.author.role}</h5>
                           </span>

                           <img src={ele.author.avatar} className='avatar1 ' />
                            
                        </span>
                      
                    </div>       


                     <div className="container my-5" dir='rtl'>
                  <div className="row">
                     
                    <div className="col-md-9">
                      <div>
                        <div className='exepect-div'> 
                          {ele.excerpt}
                        </div>
                        <h3 className='mt-5'>{ele.content.split("##",1).join("")}</h3>

                        <div  className='my-5'>
                          <div className='d-flex   align-items-center' >
                                                        <i class="fa-solid fa-camera"></i>

                            <h1>{content[0][1].split(" ").slice(1).join(" ")}</h1>

                            </div>
                           <p>{content[0][2]}</p>

                         </div>                
                        <div  className='my-5'>
                          <div className='d-flex   align-items-center' >
                                                        <i class="fa-solid fa-camera"></i>

                            <h1>{content[0][3].split(" ").slice(1).join(" ")}</h1>

                            </div>
                           <p>{content[0][4]}</p>

                         </div>                        
                        <div  className='my-5'>
                          <div className='d-flex   align-items-center' >
                                                        <i class="fa-solid fa-camera"></i>

                            <h1>{content[0][5].split(" ").slice(1).join(" ")}</h1>

                            </div>
                           <p>{content[0][6]}</p>

                         </div>
                           <div  className='my-5'>
                          <div className='d-flex align-items-center' >
                                                        <i class="fa-solid fa-camera"></i>

                            <h1>{content[0][7].split(" ").slice(1).join(" ")}</h1>

                            </div>
                           <p>{content[0][8]}</p>

                         </div>
                           <div  className='my-5'>
                          <div className='d-flex  align-items-center' >
                                                        <i class="fa-solid fa-camera"></i>

                            <h1>{content[0][9].split(" ").slice(1).join(" ")}</h1>

                            </div>
                           <p>{content[0][10]}</p>

                         </div>

                         {content[0][11]&&   <div  className='my-5'>
                          <div className='d-flex  align-items-center' >
                                  <i class="fa-solid fa-camera"></i>

                            <h1>{content[0][11].split(" ").slice(1).join(" ")}</h1>

                            </div>
                           <p>{content[0][12]}</p>

                      </div>
                         }

                       <div className='tags'>
                        <span>
                          الوسوم
                          <i class="fa-solid fa-tag"></i>
                        </span>
                         <span className='d-flex   '>
                        {ele.tags.map((tag)=>{return <h4 className='ms-5 tag-h4'>{tag}#</h4>})}
                       </span>

                       </div>

                        <div className='tags my-5 py-2'>
                            <img src={ele.author.avatar} className='tag-image'/>
                            <div>
                              <h4>{ele.author.name}</h4>
                                <h4>{ele.author.role}</h4>

                            </div>

                       </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                         <div className=' sticky-div '>
                            <span>
                          محتويات المقال
                          <i class="fa-solid fa-list"></i>
                        </span>
                        <div className='fixed-div2 p-2 '>
                            {  contents.map(function(ele,index){return <span className='content-span  mt-4 d-flex'>
                                                     <h4 className='ms-2 text-index '>{index}</h4>                      

                           <h3 className='text-index2'>{ele.split(" ").slice(1).join(" ")} </h3>  
                           </span>}) }
                        </div>
                        <div className='d-flex fixed-div2 my-3 w-100 justify-content-evenly '>
                          <div className='text-center reading-span' >
                            <i class="fa-solid fa-clock d-flex w-100  d-flex justify-content-center"></i>
                            <h3>{ele.readTime}</h3>
                            <h5>وقت للقراءه</h5>
                          </div>
                           <div className='text-center reading-span' >
                            <i class="fa-solid fa-folder   w-100  d-flex justify-content-center"></i>
                            <h3>{ele.date}</h3>
                            <h5>تاريخ النشر</h5>
                          </div>
                          
                        </div>
                        <div className='text-center end-div p-5'>

                          <span className='envelope-span '><i class="fa-solid fa-envelope"></i></span>
                          <h4>لا تفوت جديد</h4>
                          <h5>اشترك للحصول علي افضل الميزات</h5>
                          <NavLink to='/blog' className="btn-discover w-100">تصفح المزيد</NavLink> 
                        </div>
                         </div>
                      <div>
                        
                      </div>
                    </div>
                  </div>
                                          <hr/>

                  </div>


    

           <div className="container">
            <div className="row">
                   
              {users.map(function(ele){return <div className="col-md-4 position-relative g-2">
 
                 <Link to={`/detail/${ ele.id}`}onClick={details}>
                   <div className='position-relative'>
                                                  
                  <div className="layer2"></div>

                   <img src={ele.image} className='w-100 rounded-3' />
                    <div className='position-absolute random-details w-100 z-3 '>
                      <p>{ele.title}</p>
                    <div className='d-flex justify-content-between   w-100 align-items-center '>
                        <h5 className='end-div2  px-5'>{ele.readTime}</h5>
                        <span className='d-flex align-items-center'> 
                                <h4 className='end-div2 '>{ele.author.name}</h4>

                          <img src={ele.author.avatar}className='avatar2'/>
 
                        </span>
                     </div>
                    </div>
                  </div>
 
                  </Link> 
               </div>
               
                })}
                
             </div>
           </div>



      </div> })}  
     

            
     
   </>  
 }
 