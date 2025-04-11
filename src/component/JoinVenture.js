import React, { useEffect, useLayoutEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGE } from "../utils/Theme";
import { URL } from '../utils/ApiConnection';
import { _url } from '../utils/Constants';
gsap.registerPlugin(ScrollTrigger);




const JoinVenture = ({data}) => {


  const boxRef = useRef(null);
  const boxRef1 = useRef(null);
  const boxRef2 = useRef(null);
  const boxRef3 = useRef(null);
  const boxRef4 = useRef(null);
  const boxRefTxt = useRef(null);

  
    let mm = gsap.matchMedia();

    useLayoutEffect(() => {
      mm.add("(min-width:1199px)", () => {

        gsap.to(boxRef.current, {
        //   y: window.innerHeight / 2 - 80,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: boxRef.current, 
            start: "top 70%",       
            end: "top 30%",       
            scrub: true,  
           
            onEnter: () => boxRef.current?.classList.add("active"),
          
            onLeaveBack: () => boxRef.current?.classList.remove("active")
          },
        });


          // gsap.to(boxRef1.current, {
          //   y: -900,  
          //   duration: 1,
          //   scrollTrigger: {
          //     trigger: ".join-venture", 
          //     start: "center center",       
          //     end: "+=200%",       
          //     scrub: true,  
         
          //   },
          // });

          // gsap.to(boxRef2.current, {
          //   y: -900,  
          //   duration: 1,
          //   scrollTrigger: {
          //     trigger: ".join-venture", 
          //     start: "center center",       
          //     end: "+=200%",       
          //     scrub: true,  
          
          //   },
          // });

          // gsap.to(boxRef3.current, {
          //   y: -2000,  
          //   duration: 1,
          //   scrollTrigger: {
          //     trigger: ".join-venture", 
          //     start: "center center",       
          //     end: "+=3%",       
          //     scrub: true,  
          //     markers:true,
          //   },
          // });

          // gsap.to(boxRef4.current, {
          //   y: -900,  
          //   duration: 1,
          //   scrollTrigger: {
          //     trigger: ".join-venture", 
          //     start: "center center",       
          //     end: "+=200%",       
          //     scrub: true,  
           
          //   },
          // });

          // gsap.to(boxRefTxt.current, {
          //   y: 700,  
          //   duration: 1,
          //   scrollTrigger: {
          //     trigger: ".join-venture", 
          //     start: "center center",       
          //     end: "+=200%",       
          //     scrub: true,  
           
          //   },
          // });

          gsap.to(boxRefTxt.current, {
            //   y: window.innerHeight / 2 - 80,
              duration: 1.5,
              ease: "power3.out",
              scrollTrigger: {
                trigger: boxRefTxt.current, 
                start: "top 15%",       
                end: "bottom 30%",         
                scrub: true,  
              //  markers:true,
                onEnter: () => boxRefTxt.current?.classList.add("active"),
                onLeave: () => boxRefTxt.current?.classList.remove("active"),
                onLeaveBack: () => boxRefTxt.current?.classList.remove("active")
              },
            });

            gsap.to(boxRef1.current, {
                duration: 1.5,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: ".join-venture", 
                  start: "top 8%",       
                  end: "bottom 20%",         
                  scrub: true,  
                  // markers:true,
                  onEnter: () => boxRef1.current?.classList.add("active"),
                  onLeave: () => boxRef1.current?.classList.remove("active"),
                  onLeaveBack: () => boxRef1.current?.classList.remove("active")
                },
              });

              gsap.to(boxRef3.current, {
                duration: 1.5,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: ".join-venture", 
                  start: "top 10%",       
                  end: "bottom 20%",         
                  scrub: true,  
               
                  onEnter: () => boxRef3.current?.classList.add("active"),
                  onLeave: () => boxRef3.current?.classList.remove("active"),
                  onLeaveBack: () => boxRef3.current?.classList.remove("active")
                },
              });

              gsap.to(boxRef2.current, {
                duration: 1.5,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: ".join-venture", 
                  start: "top 8%",       
                  end: "bottom 20%",         
                  scrub: true,  
                  // markers:true,
                  onEnter: () => boxRef2.current?.classList.add("active"),
                  onLeave: () => boxRef2.current?.classList.remove("active"),
                  onLeaveBack: () => boxRef2.current?.classList.remove("active")
                },
              });

              gsap.to(boxRef4.current, {
                duration: 1.5,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: ".join-venture", 
                  start: "top 10%",       
                  end: "bottom 20%",         
                  scrub: true,  
               
                  onEnter: () => boxRef4.current?.classList.add("active"),
                  onLeave: () => boxRef4.current?.classList.remove("active"),
                  onLeaveBack: () => boxRef4.current?.classList.remove("active")
                },
              });

      });

  
      
 
  
      }, [data]);


  return (

    <div className='join-venture'>
    <div className='join-circle'  ref={boxRef}></div>
    <div className='line1'></div>
    <div className='line2'></div>
    <div className='container'>
        <div className='row'>
            <div className='col-lg-3'>
                <div className='venture-info venture-left-top'  ref={boxRef1}>
                    <img src={URL + data?.images?.[0]?.file_path} />
                </div>
                <div className='venture-info venture-left-bottom' ref={boxRef3}>
                    <img src={URL + data?.images?.[2]?.file_path} />
                </div>
            </div>
            <div className='col-lg-6'>
                <div className='venture-info venture-text' ref={boxRefTxt}>
                   <h3>{data?.title}</h3>
                   <p>{data?.description} </p>
                   
                    <NavLink to={`${_url}/gallery`} >Know More</NavLink>
                </div>
            </div>
            <div className='col-lg-3'>
                <div className='venture-info venture-right-top' ref={boxRef2}>
                <img src={URL + data?.images?.[1]?.file_path} />
                </div>
                <div className='venture-info venture-right-bottom' ref={boxRef4}>
                   <img src={URL + data?.images?.[3]?.file_path} />
                </div>
            </div>
        </div>
    </div>
</div>

   
  )
}

export default JoinVenture