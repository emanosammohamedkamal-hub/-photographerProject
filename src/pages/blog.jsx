import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { posts } from '../informationProject/users'

export default function Blog() {
  let [activeCategory,setActiveCategort]=useState("جميع المقالات")
     let [category, setcategory] = useState(posts.posts.slice(0,4)) 

    console.log(category)
let[Values,setValues]=useState("")

   function searchProduct(value){
    setValues(value)
   if(value==""){
    setcategory(posts.posts.slice(0,4))
   }else{
    let searchName=posts.posts.filter(function(e){ return e.author.name.toLowerCase().includes(value.toLowerCase())})
       setcategory(searchName)
   }
 }
    
  
 
    function getCategory(category){
          setcategory(posts.posts.slice(0,4))
            setActiveCategort(category)
            if(category=="جميع المقالات"){

          document.querySelector(".visible-posts").style.display="flex" 
          setcategory(posts.posts.slice(1,6))
         }else{
           let newcards = posts.posts.filter(function (ele) { return ele.category == category })
        setcategory(newcards)
                  document.querySelector(".visible-posts").style.display="none" 

         }
        
   }

   function dislayFoyrDivsGrid(){
    document.querySelector(".four-divs").classList.remove("hidden") 
        document.querySelector(".one-div").style.display="none" 

   }
   function dislayoneDivsGrid(){
    document.querySelector(".four-divs").classList.add("hidden") 
        document.querySelector(".one-div").style.display="flex" 

   }

   return (
    <div>
 
      <div className='conent-div d-flex d-flex align-items-center section-height position-relative'>
     
        <div className='left-div'> </div>
        <div className=' text-center'>




          <div className='d-flex  span-content align-items-center m-auto'>
            <h4 className='me-4 welcome-content'>مدونتنا</h4>
            <div className='big-div'>
              <div className="small-div"></div>

            </div>
            <i className='fa-solid fa-folder folder-icon'></i>
          </div>

          <div className="main-content text-white ">
            <h1 className='mt-3'>

              استكشف  <span className='span-h1'> مقالاتنا</span>

            </h1>
            <p>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>




          </div>






        </div>

      </div>

      <div className='d-flex justify-content-between align-items-center '  >
       <span className='grid-buttons ms-5 '>
                    <button className='ms-1 btn btn-dark' onClick={dislayoneDivsGrid}>  <i class="fa-solid fa-bars"></i></button>

            <button onClick={dislayFoyrDivsGrid} className='fa-border-all-button'>  <i class="fa-solid fa-border-all"></i></button>
 

        </span>
        <ul className='d-flex ' >
          <li><button className='btn-discover  'onClick={function(){getCategory( "إضاءة")}} >اضاءة</button></li>
          <li><button className='btn-discover' data-category="بورتريه"onClick={function(){getCategory("بورتريه")}}>بورتريه</button></li>
          <li><button className='btn-discover' data-category="مناظر طبيعية"onClick={function(){getCategory("مناظر طبيعية")}}>   مناظر طبيعية</button></li>
          <li><button className='btn-discover' data-category="تقنيات"onClick={function(){getCategory("تقنيات")}}>تقنيات</button></li>
          <li><button className='btn-discover' data-category="معدات"onClick={function(){getCategory("معدات")}}> معدات</button></li>
          <li><button className='btn-discover active' data-category="جميع المقالات" onClick={function(){getCategory("جميع المقالات")}}>جميع المقالات</button></li>






        </ul>

        <div className='position-relative bg-danger me-5' dir='rtl'>
          <input onChange={function(e){searchProduct(e.target.value)}} placeholder='ابحث ف المقال' className='p-0 m-0 search' />
          <i class="fa-solid fa-magnifying-glass search-icon"></i>

        </div>

 
      </div>

      <div className="container" dir='rtl'>
        
        <div className="row   four-divs">
 
          {category.map(function (ele) {
            return <div className="col-md-4 
            py-4     ">

              <Link to={`/detail/${ele.id}`}>



                 
                 <div className="card-blog ">
                  
                    <img src={ele.image} className='w-100  avatar-image '  />

                     <div className=' blog-contents-card text-white'>
 
                  <span className='d-flex align-items-center'>
                    <h4 className='ms-3'>{ele.readTime}</h4>
                    <h5>{ele.date}</h5>
                   </span>
                      <p>{ele.title}</p>

                      <p>{ele.excerpt}</p>
                      <hr/>
                      <div className='d-flex justify-content-between'>
                         <span className='d-flex align-items-center '> 
                                 <img src={ele.author.avatar}className='avatar2 me-2'/>

                                     <div>
                                    <h4 className='end-div2 p-0 m-0'>{ele.author.name}</h4>
                                    <h5>{ele.author.role}</h5>

                                      </div>                                

  
                        </span>

                        <Link to={`/detail/${ele.id}`}>
                        <span className='fa-arrow-left-div'>
                        <i class="fa-solid fa-arrow-left"></i>

                        </span>
                         
                        </Link>
                      </div>

                   </div>
                  

                 </div>


              </Link>


    


            </div>
          })}


               <div className=' justify-content-center visible-posts '>
                     

                       <div>
                          <button onClick={function(){setcategory(posts.posts.slice(0,6))}}>1</button>
                    <button onClick={function(){setcategory(posts.posts.slice(6,12))}}>2</button>
                    <button onClick={function(){setcategory(posts.posts.slice(12,18))}}>3</button>
                    <button onClick={function(){setcategory(posts.posts.slice(18,24))}}>4</button>
                    <button onClick={function(){setcategory(posts.posts.slice(18,28))}}>5</button>
                     
                          <h4 className='text-center text-white'>صفحه من 1-5</h4>


                       </div>

                   </div>  
                          

        </div>
      <div className='row hidden g-2 py-5 one-div '>
        {category.map(function (ele) {

          return <>
             <Link to={`/detail/${ele.id}`}>
             
             <div className="cards col-12  d-flex justify-content-between">
              <div className="col-md-6 p-0 img-side">
              <div className='img-content'>
                <img src={ele.image} />
              </div>
            </div>
            <div className="col-md-6 conent-avatar px-3 py-3 ">
              <div className='text-end ' >


                <div>
                  <span>
                    {ele.category}


                  </span>
                  <span className='me-5'>
                    {ele.readTime}


                  </span>

                  <h4>{ele.title}</h4>
                  <p>{ele.excerpt}</p>

                </div>
                <div className='d-flex justify-content-between  align-items-center  '>
 
                  <div className='d-flex justify-content-end  '>
                    <div className='me-3'>
                      <h4>{ele.author.name}</h4>
                      <h5>{ele.date}</h5>
                    </div>
                    <div className='position-relative ' >
                      <img src={ele.author.avatar} className='avatar1 ' />
                      <div className='small-div2 position-absolute '></div>
                    </div>

                  </div>



                </div>

              </div>
            </div>

             
            </div>

             </Link>







          </>
        })}



      </div>

         
      </div>




    </div>
  )
}