import React from 'react'
import { Link } from 'react-router'
import { posts } from './../informationProject/users';

export default function AboutUs() {
    return <>



        <div className='conent-div d-flex section1 justify-content-center'>


            <div className=' text-center'>




                <div className='d-flex  span-content align-items-center text-center '>
                    <h4 className='me-4 welcome-content'> مرحبا في عدسة </h4>
                    <div className='big-div'>
                        <div className="small-div"></div>

                    </div>
                    <div className="small-div2"></div>

                </div>

                <div className="main-content text-white  ">
                    <h1 className='mt-3'>

                        مهمتنا هي<span className='span-h1'> الإعلام والإلهام</span> <br />

                    </h1>
                    <p>مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية<br />
                        لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من<br /> خلال محتوى عالي الجودة.</p>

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
                                <h4 className='text-center'>50+</h4>
                                <h5>مقالة</h5>
                            </div>
                        </div>

                    </div>



                </div>






            </div>

        </div>
        <div className='d-flex justify-content-center my-4 text-white  principles-div '>
            <div className='m-auto text-center'>
                <h3 className='aboutUs-content '>قيمتنا</h3>
                <p>المبادئ التي توجه كل ما نقوم بإنشائه</p>
                <div className='row mt-3'>
                    <div className="col-md-3 about-divs">
                        <div className=' pen-div'>
                            <i class="fa-solid fa-arrows-rotate fa-2x"></i>
                            <h4>دائماً محدث</h4>
                            <h5>أحدث الاتجاهات وأفضل الممارسات</h5>
                        </div>
                    </div>



                    <div className="col-md-3 about-divs ">
                        <div className=' pen-div'>
                            <i class="fa-solid fa-handshake fa-2x"></i>
                            <h4>المجتمع</h4>
                            <h5>تعلم مع آلاف المصورين</h5>
                        </div>
                    </div>



                    <div className="col-md-3 about-divs">
                        <div className=' pen-div text-center '>
                            <i class="fa-solid fa-bolt fa-2x"></i>
                            <h4 className='me-5'>تركيز عملي</h4>
                            <h5>أمثلة واقعية يمكنك تطبيقها اليوم</h5>
                        </div>
                    </div>


                    <div className="col-md-3 about-divs">
                        <div className=' pen-div'>
                            <i class="fa-solid fa-bullseye fa-2x"></i>
                            <h4 className='text-center'>الجودة أولاً</h4>
                            <h5>محتوى مدروس ومكتوب بخبرة</h5>
                        </div>
                    </div>

                </div>

            </div>
        </div>
        <div className="d-flex justify-content-center">

            <div>


                <div className='d-flex  span-content align-items-center text-center '>
                    <h4 className='me-4 welcome-content'> فريقنا</h4>
                    <div className='big-div'>
                        <div className="small-div"></div>

                    </div>

                </div>
                   <div className="container">
                                      <div className='row mt-3' dir='rtl'>
                     {posts.posts.map(function(ele){return <div className="col-md-4 ">


                         <div className='d-flex justify-content-center  '>

                             <div className=' pen-div  about-card text-center'>
                                      <div className='position-relative about-avatar-image m-auto ' >
                                            <img src={ele.author.avatar} className='avatar1 ' />
                                               <div className='small-div3 position-absolute '></div>
                                              </div>
 

                             <h5>{ele.author.name}</h5>
                             <h6>{ele.author.role}</h6>
                             <ul className='d-flex'>
                                <li><i class="fa-brands fa-x-twitter"></i></li>
                                <li><i class="fa-brands fa-linkedin"></i></li>
                                 <li><i class="fa-brands fa-github"></i></li>


                             </ul>

                          </div>
                         </div>
                    </div>

                     })}



                     



                      

                </div>
                   </div>

                 



            </div>


        </div>

<div className='d-flex justify-content-center my-4 text-white  contact-us ' dir='rtl'>
            <div className='m-auto text-center'>
                <h3>لديك أسئلة؟ دعنا نتحدث!</h3>
                <p>نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.</p>

               
                            
                            <Link className='btn btn-outline-light'to="/blog">
                              تصفح المقالات
                
                
                            </Link>
                              <Link className='btn btn-dark   me-3'to="/about">
                              <i class="fa-solid fa-envelope ms-2"></i>
 
                                                     تواصل معانا
                 
                            </Link>
                

            </div>
        </div>

    </>

}
