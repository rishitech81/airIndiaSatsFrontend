import React, { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGE } from "../utils/Theme";
gsap.registerPlugin(ScrollTrigger);

const AiInformation = ({data}) => {


  const boxRef = useRef(null);
  const boxRef1 = useRef(null);

    let mm = gsap.matchMedia();


    useLayoutEffect(() => {


      mm.add("(min-width: 1199px)", () => {
        gsap.to(boxRef.current, {
          //y: window.innerHeight / 2 - 100,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger:".aisats-info", 
            start: "top 30%",       
            end: "top 30%",       
            scrub: true,  
          
           
          
            onEnter: () => boxRef.current?.classList.add("active"),
          
            onLeaveBack: () => boxRef.current?.classList.remove("active")
          },
        });

        gsap.to(boxRef1.current, {
          //y: window.innerHeight / 2 - 100,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".aisats-info", 
            start: "top 10%",       
            end: "bottom 40%",       
            scrub: true,  
           // markers:true,
           // toggleClass: "active", 
            onEnter: () => boxRef1.current?.classList.add("active"),
          
            onLeaveBack: () => boxRef1.current?.classList.remove("active")
          },
        });
      });
  
      }, [data]);




  return (
    <div className='aisats-info'>
        <img src={IMAGE.radial} className='radial' ref={boxRef}  />
        {/* <div className='half-circle'></div> */}
        <div className='container'>
            <div className='inner-container1'>
            <h2>{data?.heading_text_1}</h2>
            <h5>{data?.heading_text_2}</h5>
            <p>{data?.description}</p>
            </div>
         
        </div>
        <ul  ref={boxRef1}>
            <li>
            <b>{data?.list?.gse_fleet?.label_count}</b>
            <p>{data?.list?.gse_fleet?.label_name}</p>
            </li>
            <li>
            <b>{data?.list?.tons_of_cargo?.label_count}</b>
            <p>{data?.list?.tons_of_cargo?.label_name}</p>
            </li>
            <li>
                <b>{data?.list?.employees?.label_count}</b>
                <p>{data?.list?.employees?.label_name}</p>
            </li>
        </ul>
    </div>
  )
}

export default AiInformation