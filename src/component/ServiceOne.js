import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GetAwards, GetBlogs, GetServices, URL } from '../utils/ApiConnection';
import { NavLink } from 'react-router-dom';
import { IMAGE } from '../utils/Theme';


gsap.registerPlugin(ScrollTrigger);

const ServiceOne = ({data, data1}) => {
    const [Servicess, setServicess] = useState([])
    const [active, setactive] = useState(null)
     const [awards, setawards] = useState([])
     const [blog, setblog] = useState([])

        
    const getApi = async () =>{
         
        let responsedata =  await GetServices()
 //let responseawards =  await GetAwards()
 //let responseblog =  await GetBlogs()
    
          
            //  if(responseawards){
    
            //     setawards(responseawards?.results)
           
             
            //  }

            
                     
                           
                              // if(responseblog){
                     
                              //   setblog(responseblog?.results)
                            
                              
                              // }
     
        if(responsedata){

           setServicess(responsedata?.results)

//            let list = '';
//            let newDiv = document.createElement('div');
//            newDiv.classList.add('right-element');
          
//            //const distinctCategories = [...new Set(responsedata?.results.map(product => product))];
//            for (var i = 0; i < responsedata?.results.length; i++) {          
//                let serviceName = responsedata?.results[i]?.service_name;
//                list += "<div class='righ'>'" + serviceName + "'</div>";
//            }
       
// newDiv.innerHTML = list;    

//            let parentElement = document.getElementById('rightappend'); 
//            parentElement.appendChild(newDiv);
        
        }
}

useEffect(()=>{
    getApi()
},[])


const handleClick = (item, index) => {
  setactive(item);

};

const containerRef = useRef(null);
const listItemsRef = useRef([]);
const slidesRef = useRef([]);
    const scrollRef = useRef(null);
    const scrollRef1 = useRef(null);
    

useLayoutEffect(() => {


        const mm = gsap.matchMedia();

  //       const listItems = listItemsRef.current;
  //       const slides = slidesRef.current;

  //       // const listItems = gsap.utils.toArray(".list li");
  //       // const slides = gsap.utils.toArray(".right-element");
  //       const fill = document.querySelector(".fill");
    
   
    
  //       if (!listItems.length || !slides.length) {
  //         console.error("Required elements not found");
  //         return;
  //       }
    
  //       const tl = gsap.timeline({
  //         scrollTrigger: {
  //           trigger: ".populer-services",
  //           start: "top top",
  //           end: "+=" + listItems.length * 100 + "%",
  //           pin: true,
  //           scrub: true,
  //         }
  //       });
    
  //       if (fill) {
  //         gsap.set(fill, {
  //           scaleY: 1 / listItems.length,
  //           transformOrigin: "top left"
  //         });
  //       }
    
  //       listItems.forEach((item, i) => {
  //         const previousItem = listItems[i - 1];
  //         if (previousItem) {
            
  //           tl.set(item, { color: "#000000" }, 0.5 * i)
  //             .to(
  //               slides[i],
  //               {
  //                 autoAlpha: 1,
  //                 duration: 0.2,
            
  //               },
  //               "<"
  //             )
  //             .set(previousItem, { color: "#008080" }, "<")
  //             .to(
  //               slides[i - 1],
  //               {
  //                 autoAlpha: 0,
  //                 duration: 0.2,
           
  //               },
  //               "<"
  //             );
  //         } else {
  //           gsap.set(item, { color: "#000000" });
  //           gsap.set(slides[i], { autoAlpha: 1 });
  //         }
  //       });
    
  //       tl.to({}, {}).to(
  //         fill,
  //         {
  //           scaleY: 1,
  //           transformOrigin: "top left",
  //           ease: "none",
  //           duration: tl.duration() - 0.5
  //         },
  //         0
  //       );
    
    
   
  //     return() => {
  // ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  //     };


      }, [Servicess]); 

     


  return (
   <>
  
<section className='populer-services'>
<div className='container'>
<div className='inner-container'>
<div className='left-container'>
<h3>Our Popular Services & Solution</h3>
    <ul class="list">
    {Servicess?.map((item, i)=>{
                    return (

             <li 
             ref={el => listItemsRef.current[i] = el}
             key={i} onClick={() => handleClick(item, i)} style={{color:active == i ? 'rgb(0, 0, 0)' : 'rgb(0, 128, 128)'}} >
                <div className='tabs-content'>
                       <span>0{i + 1}</span>
                                    <div className='tabs-content-r'>
                                        <h2>{item?.service_name}</h2>
                                        <p>{item?.short_description}</p>
                                    </div>
                                    </div>
                    </li>

                    )
                })
            }
   
    </ul>
</div>


   
  
    <div class="right right-container">

{Servicess?.map((item, i)=>{
                    return (
                        <div
                        ref={(el) => (slidesRef.current[i] = el)}
                        className='right-element' style={{opacity:active == i ? 1 : 0, visibility: active == i ? 'inherit': 'hidden'}}>
                            <div className='midd-container'>
                                <img src={URL + item?.file_path} alt="icon" />
                                </div>

             <div className='right-infoo' key={i}>
                         <h3>{item?.service_name}</h3>
                         <p>{item?.description}</p>
                         <NavLink to="/">Learn More  <img src={IMAGE.Arrow_one} /></NavLink>
                   
                    </div>
                    </div>
                    )
                })
            }
            

     
    </div>
    <div class="fill"></div>
  </div>
  </div>
</section>
       {/* <div className='awards-certificate'>
        <img src={IMAGE.certificate_bg} className='bg-image' />
        <div className='container'>
            <div className='row'>
                <div className='col-lg-6'>
                    <span>{data?.heading_text_1}</span>
                    <h2>{data?.heading_text_2}</h2>
                    <p>{data?.certificate}</p>
                </div>
                <div className='col-lg-6'>
                    {awards?.map((item, i)=>{
                        return (
                            <div className='certificate-list' key={i}>
                            <div className='row'>
                                <div className='col-lg-3 col-12'>
                                    <div className='certificate-thumbnail'>
                                        <img src={URL + item?.award_images[0]?.file_path} />
                                    </div>
                                </div>
                                <div className='col-lg-6 col-10'>
                                    <div className='certificate-info'>
                                       <h4>{item?.award_title}</h4>
                                    </div>
                                </div>
                                <div className='col-lg-3 col-2 certificate-icon'>
                                     <img src={IMAGE.arrow} />
                                </div>
                            </div>
                        </div>
                        )
                    })}
               
                </div>
            </div>
        </div>
    </div> */}



{/* <div id="container5" ref={scrollRef}>
  <div class="horizontal-content" ref={scrollRef1}>
  <div className='succes-story-list panell'  style={{ backgroundImage: `url(${URL + blog[0]?.bg_img})` }}>
    <div className='container'>

        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{blog[0]?.blog_title}</h2>
                </div>
                <div className='succes-story-list-left right-part'>
                    <p>{blog[0]?.blog_short_description}</p>
                    <NavLink><img src={IMAGE.arrowwhite} /></NavLink>
                </div>
        </div>
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{blog[1]?.blog_title}</h2>
                </div>
        </div>
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{blog[2]?.blog_title}</h2>
                </div>
        </div>
    </div>
                
            </div>
            <div className='succes-story-list panell'  style={{ backgroundImage: `url(${URL + blog[1]?.bg_img})` }}>
    <div className='container'>
    
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{blog[0]?.blog_title}</h2>
                </div>
               
        </div>
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{blog[1]?.blog_title}</h2>
                </div>
                <div className='succes-story-list-left right-part'>
                    <p>{blog[1]?.blog_short_description}</p>
                    <NavLink><img src={IMAGE.arrowwhite} /></NavLink>
                </div>
        </div>
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{blog[2]?.blog_title}</h2>
                </div>
        </div>
    </div>
                
            </div>
            <div className='succes-story-list panell'  style={{ backgroundImage: `url(${URL + blog[2]?.bg_img})` }}>
    <div className='container'>

        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{blog[0]?.blog_title}</h2>
                </div>
               
        </div>
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{blog[1]?.blog_title}</h2>
                </div>
                
        </div>
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{blog[2]?.blog_title}</h2>
                </div>
                <div className='succes-story-list-left right-part'>
                    <p>{blog[2]?.blog_short_description}</p>
                    <NavLink><img src={IMAGE.arrowwhite} /></NavLink>
                </div>
        </div>
    </div>
                
            </div>
  </div>
</div> */}


   </>
  )
}

export default ServiceOne