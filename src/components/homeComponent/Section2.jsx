import React, { useState } from 'react'
import { Link } from 'react-router'
import { posts } from '../../informationProject/users'

export default function Section2() {
  const [users, setusers] = useState(posts)








  return (
    <div className=' container section2  '>

      <div className="d-flex justify-content-between">


        <div className='  d-flex align-self-end '>
          <Link to="/blog" className='btn-discover'>عرض الكل</Link>

        </div>
        <div className='text-center'>
          <div className='d-flex  span-content align-items-center m-auto'>
            <h4 className='me-4 welcome-content'> مميز</h4>
            <div className='big-div'>
              <div className="small-div"></div>

            </div>
            <div className="small-div2"></div>

          </div>

          <h2 className='section2-h2'>مقالات مختارة</h2>
          <h3 className='section2-h3'>محتوى منتقى لبدء رحلة تعلمك</h3>





        </div>



      </div>

      <div className='row g-2 avatar-content space text-white  '>
        {users.posts.slice(0, 3).map(function (ele) {

          return <>
             <Link to={`/detail/${ele.id}`}>
             
             <div className="cards col-12  d-flex justify-content-between">
                  <div className="col-md-6 conent-avatar px-3 py-3 ">
              <div className='text-end d ' >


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
            <div className="col-md-6 p-0 img-side">
              <div className='img-content'>
                <img src={ele.image} />
              </div>
            </div>
            </div>

             </Link>







          </>
        })}



      </div>







    </div>
  )
}
