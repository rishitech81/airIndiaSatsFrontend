import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGE } from "../utils/Theme";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { GetEvent, GetStory, URL } from '../utils/ApiConnection';
import { _url } from '../utils/Constants';

gsap.registerPlugin(ScrollTrigger);




const ProgressEvent = ({progress,event, data}) => {


  const boxRefTxt1 = useRef(null);

  const boxRef = useRef(null);
  const boxRef11 = useRef(null);
  const boxRef22 = useRef(null);
  const boxRefimg = useRef(null);


    var settings = {
        dots: false,
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        autoplay: true,
        fade: true,
        autoplaySpeed: 3000,
        dots:true
      };

      var settings1 = {
        dots: false,
        infinite: false,
        speed: 300,
        slidesToShow: 1,
        initialSlide: 0,
        arrows: true,
        autoplay: false,
        autoplaySpeed: 3000,
      };

      var settings2 = {
        dots: false,
        infinite: true,
        speed: 5000,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 5000,
      };

    const containerRef = useRef(null);
        let mm = gsap.matchMedia();

    //   useEffect(()=>{
    //     gsap.utils.toArray(".panels").forEach((panel, i) => {
    //         ScrollTrigger.create({
    //           trigger: panel,
    //           start: "top top", 
    //           pin: true, 
    //           pinSpacing: false 
    //         });

    //         console.log("trigger")

    //       });
          
    //       ScrollTrigger.create({
    //         snap: 1 / 3
    //       });
    //   },[])



//         useLayoutEffect(() => {

//     const panels = gsap?.utils?.toArray(".panel");
//     const mm = gsap.matchMedia();

//     mm.add("(min-width: 991px)", () => {
//         gsap.to(panels, {
//             yPercent: -100 * (panels.length - 1),
//             ease: "none",
//             scrollTrigger: {
//                 trigger: containerRef.current,
//                 start: "top top",
//                 end: `+=${panels.length * 100}vh`,
//                 pin: true,
//                 scrub: 1,
//                 snap: 1 / (panels.length - 1),
//             },
//         });
//     });
//     return () => {
//         mm.revert(); // Clean up matchMedia
//         // Ensure ScrollTrigger instances are killed
//         ScrollTrigger.getAll().forEach(trigger => trigger.kill());
//     };
//   }, []);

useLayoutEffect(()=>{
  mm.add("(min-width: 1199px)", () => {
//    gsap.to(boxRefTxt1.current, {
//             //   y: window.innerHeight / 2 - 80,
//               duration: 1.5,
//               ease: "power3.out",
//               scrollTrigger: {
//                 trigger: ".carrer-opor", 
//                 start: "top 25%",       
//                 end: "bottom 30%",         
//                 scrub: true,  
//                markers:false,
//                 onEnter: () => boxRefTxt1.current?.classList.add("active"),
//                 onLeave: () => boxRefTxt1.current?.classList.remove("active"),
//                 onLeaveBack: () => boxRefTxt1.current?.classList.remove("active")
//               },
//             });

//  gsap.to(boxRefTxt1.current, {
//             y: -500,  
//             duration: 1,
//             scrollTrigger: {
//               trigger: ".carrer-opor", 
//               start: "center center",       
//               end: "+=200%",       
//               scrub: true,  
//            //markers:true,
//             },
//           });

        //   gsap.fromTo(
        //     boxRef.current,
        //     { y: "25vh" }, // Start position (100% of viewport height, i.e., bottom)
        //     {
        //       y: "0", // End position (actual position in the DOM)
        //       scrollTrigger: {
        //         trigger: boxRef.current,
        //         start: "top top", // Start the animation when the top of the element hits the bottom of the viewport
        //         end: "top top", // End the animation when the top of the element reaches the top of the viewport
        //         scrub: true, // Smooth animation tied to scrolling
        //       },
        //       duration: 1,
        //       ease: "power2.out", // Optional: adds a smooth easing effect
        //     }
        //   );

          gsap.to(boxRef11.current, {
            y: 700,  
            duration: 1,
            scrollTrigger: {
              trigger: ".ns", 
              start: "center center",       
              end: "+=200%",       
              scrub: true,  
           // markers:true,
            },
          });

          // gsap.to(boxRef22.current, {
          //   y: 300,  
          //   duration: 1,
          //   scrollTrigger: {
          //     trigger: ".carrer-opor", 
          //     start: "center center",       
          //     end: "+=200%",       
          //     scrub: true,  
           
          //   },
          // });

  

          gsap.to(boxRefimg.current, {
            duration: 1,
            scrollTrigger: {
              trigger:containerRef.current, 
              start: "top center",       
              end: "bottom center",       
              scrub: true,  
              //markers:true
            },
            rotation: 360, // Rotate the image 360 degrees
            duration: 1, // Duration if not tied to scroll (not needed with scrub)
            ease: "power2.out", // Optional: easing effect
          });

        //   var tl = gsap.timeline({ scrollTrigger: {
        //     trigger: '.our-progress',
        //     scrub:.3,
        //     start:'top top',
        //     end:'center center'
        //   }})
        //   .to('.p-image', { scale: 1, transformOrigin:'bottom center' })

        gsap.to(containerRef.current, {
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 30%",
                end: "center center",
                scrub: true, 
                markers:false,
                onEnter: () => containerRef.current?.classList.add("active"),
                onLeaveBack: () => containerRef.current?.classList.remove("active")
              },
           
              duration: 2,
           
            });
          });

},[data])


  return (

    <>

    <section class="panels heightAuto">
    <div className="our-progress" ref={containerRef}>
      {/* <div className='line3'></div>
      <div className='line4'></div> */}
        <div className='container'>
        <div className='cardList' >
          <div className='card-ti'>
          <h3>{progress?.title}</h3>
          <p>{progress?.description}</p>
          </div>
               
    
                    <div className='row' >
                    <div className='col-lg-6'>
                        <div className='progress-image pimage-l'>

                          <img src={URL + progress?.gallery?.[0]?.file_path} className='w-100 p-image'   />
                          </div>
                    </div>
                    <div className='col-lg-6'>
                        <div className='progress-image pimage-r'>

                          <img src={URL + progress?.gallery?.[1]?.file_path} className='w-100 p-image'   />
                          </div>
                    </div>
                        {/* {progress?.gallery?.map((item, i)=>{
                            return (
                                <div className='col-lg-6' key={i}>
                                    <div className='progress-image'>

                                     <img src={URL + item?.file_path} className='w-100 p-image'   />
                                     </div>
                                </div>
                            )
                        })} */}
                       
                     
                    </div>
                    <div className='text-center progree-btn'>
                          <NavLink to={`${_url}/gallery`} >View More</NavLink>
                     
                    </div>
                </div>
                </div>
      </div>
</section>

<section class="panels ns heightAuto">
        <div className='container'>
              <div className='cardList'>
                    <div className='row align-items-start'>
                                      <div className='col-lg-6'>
                                               <div className='events-lft' ref={boxRef11}>
                                                   <h3>{event?.title}</h3>
                                                   <p>{event?.description}</p>
                   
                                                  <h5>News & Events</h5>
                                                  <Slider {...settings} >
                                                   {event?.news
?.map((item, i)=>{

 
                                                    return (
                                                        <div  key={i}>
                                                        <div className='row'>
                                                       <div className='col-lg-4'>
                                                           <img src={URL + item?.news_images[0]?.file_path
} className='w-100' />
                                                       </div>
                                                       <div className='col-lg-8'>
                                                           <h6>{item?.news_title}</h6>
                                                           
                                                           <NavLink to={`${_url}/event-details/${item?.slug_name}`}>Learn More</NavLink>
                                                       </div>
                                                   </div>
                                                   </div>
                                                    )
                                                   })}
                                                   </Slider>
                                               </div>
                                       </div>
                                       <div className='col-lg-6'>
                                           <div className='events-rht' >
                                               <ul>
                                                {event?.client_tele?.map((item, i)=>{
                                                        return (
                                                            <li key={i}>
                                                            <p>{item?.client_feedback}</p>
                                                                <h5>{item?.client_name}</h5>
                                                                <span>{item?.designation}, {item?.company_name}</span>
                                                                <img src={IMAGE.qoute}  />
                                                        </li>
                                                        )
                                                })}
                                                  
                                                 
                                               </ul>
                                           </div>
                                       </div>
                                   </div>
                                   </div>
        </div>
</section>
{event?.client_tele?.length > 0 && 
<section class="panels testimonial-sec">
    <div className='center-align'>
     <div className='container'>
            <Slider {...settings1} >
            {event?.client_tele?.map((item, i)=>{
                return (
                    <div key={i}>
                    <div className='row'>
                         <div className='col-lg-6'>
                        <div className='testi-info'>
                            <p>{item?.client_feedback}</p>
                            <h5>{item?.client_name}</h5>
                            <span>{item?.designation}, {item?.company_name}</span>
                            </div>
                        </div>
                        <div className='col-lg-6'>
                            <div className='test-image'>
                        
                              <NavLink to={`${_url}/clientele`}>
                                <img src={URL +  item?.file_path} />
                              </NavLink>
                            
                             </div>
                          
                           </div>
                    </div>
                     </div>
                    )
                })}
               
                
             </Slider>
        </div>
        </div>
</section>
}
<section class="panels" ref={boxRef22}>
    <div className='carrer-opor'>

                <div className='carrer-opor-left'>
                <Slider {...settings2} >
                    <div className='dyn-img'>
                        <img src={URL + data?.file_path} className='w-100'   />
                    </div>
                    <div className='dyn-img'>
                        <img src={URL + data?.file_path} className='w-100'   />
                    </div>
                    </Slider>
                {/* <img src={IMAGE.image1}  /> */}
             
                  
                </div>
           
                    <div className='oportunity-info' ref={boxRefTxt1}>
                            <h3>{data?.title}</h3>
                            <p>{data?.description}</p>
                            <NavLink to={`${_url}/career`}>Career Opportunities  <img src={IMAGE.Arrow_one} /></NavLink>
                            <ul>

                            <img src={IMAGE.sponsor} className='mt-3'  />

                            
                        {/* {data?.certifcates?.map((item, i)=>{
                            return (
                                <li key={i}>
                                <img src={URL + item?.file_path} className='mt-3' />
                            </li>
                            )
                        })
                        } */}
                      
                    </ul>
                    </div>
            
            </div>
   

</section>


</>

//     <div className="container1" ref={containerRef}>
//       <section className="panel our-progress">
//       {/* <div className='line3'></div>
//       <div className='line4'></div> */}
//         <div className='container'>
//         <div className='cardList'>
//                     <h3>{Servicess?.title}</h3>
//                     <p>{Servicess?.description}</p>
    
//                     <div className='row'>
//                         {Servicess?.gallery?.map((item, i)=>{
//                             return (
//                                 <div className='col-lg-6' key={i}>
//                                     <div className='progress-image'>

//                                      <img src={URL + item?.file_path} className='w-100'  />
//                                      </div>
//                                 </div>
//                             )
//                         })}
                       
                     
//                     </div>
//                     <div className='text-center progree-btn'>
//                         <NavLink>View More</NavLink>
//                     </div>
//                 </div>
//                 </div>
//       </section>
//       <section className="panel">
//         <div className='container'>
//               <div className='cardList'>
//                     <div className='row'>
//                                        <div className='col-lg-6'>
//                                                <div className='events-lft'>
//                                                    <h3>{event?.title}</h3>
//                                                    <p>{event?.description}</p>
                   
//                                                    <h5>News & Events</h5>
//                                                    <Slider {...settings} >
//                                                    {event?.news
// ?.map((item, i)=>{

 
//                                                     return (
//                                                         <div  key={i}>
//                                                         <div className='row'>
//                                                        <div className='col-lg-4'>
//                                                            <img src={URL + item?.news_images[0]?.file_path
// } className='w-100' />
//                                                        </div>
//                                                        <div className='col-lg-8'>
//                                                            <h6>{item?.news_title}</h6>
//                                                            <NavLink>Learn More</NavLink>
//                                                        </div>
//                                                    </div>
//                                                    </div>
//                                                     )
//                                                    })}
//                                                    </Slider>
//                                                </div>
//                                        </div>
//                                        <div className='col-lg-6'>
//                                            <div className='events-rht'>
//                                                <ul>
//                                                 {event?.client_tele?.map((item, i)=>{
//                                                         return (
//                                                             <li key={i}>
//                                                             <p>{item?.client_feedback}</p>
//                                                                 <h5>{item?.client_name}</h5>
//                                                                 <span>{item?.designation}, {item?.company_name}</span>
//                                                                 <img src={IMAGE.qoute}  />
//                                                         </li>
//                                                         )
//                                                 })}
                                                  
                                                 
//                                                </ul>
//                                            </div>
//                                        </div>
//                                    </div>
//                                    </div>
//         </div>
//       </section>
//       <section className="panel testimonial-sec">
//       <div className='container'>
//             <Slider {...settings} >
//                 <div>
//                 <div className='row'>
//                     <div className='col-lg-6'>
//                     <div className='testi-info'>
//                         <p>“Our clients know when they do business with us, they do business with our 12000+ value creators, because, our people are passionate believers of the company's vision, mission and core values. Our comprehensive gateway services that include Ground handling”</p>
//                         <h5>Dom Scandinaro</h5>
//                         <span>CTO, Reebok</span>
//                         </div>
//                     </div>
//                     <div className='col-lg-6'>
//                         <div className='test-image'>
//                         <img src={IMAGE.testimonial} />
//                         </div>
                     
//                         </div>
//                 </div>
//                 </div>
//                 <div>
//                 <div className='row'>
//                     <div className='col-lg-6'>
//                     <div className='testi-info'>
//                         <p>“Our clients know when they do business with us, they do business with our 12000+ value creators, because, our people are passionate believers of the company's vision, mission and core values. Our comprehensive gateway services that include Ground handling”</p>
//                         <h5>Dom Scandinaro</h5>
//                         <span>CTO, Reebok</span>
//                         </div>
//                     </div>
//                     <div className='col-lg-6'>
//                         <div className='test-image'>
//                         <img src={IMAGE.testimonial} />
//                         </div>
                     
//                         </div>
//                 </div>
//                 </div>
//             </Slider>
//         </div>
//       </section>
  
//     </div>
  )
}

export default ProgressEvent