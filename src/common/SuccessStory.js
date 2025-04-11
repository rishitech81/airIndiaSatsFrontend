import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import background from "../assets/images/success-bg.png";
import { GetBlogs, URL } from '../utils/ApiConnection';
import { NavLink } from 'react-router-dom';
import { IMAGE } from '../utils/Theme';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const SuccessStory = ({data}) => {

   
    const [Servicess, setServicess] = useState([])

    const scrollRef = useRef(null);
    const scrollRef1 = useRef(null);
    
    
            useEffect(()=>{
                getHomeBannerApi()
            
            },[])
    
       const getHomeBannerApi = async () =>{
        
                 let responsedata =  await GetBlogs()
        
              
                 if(responsedata){
        
                    setServicess(responsedata?.results)
               
                 
                 }
         }
    
        //  useLayoutEffect(() => {

     

        //   // gsap.to(scrollRef1.current, {
        //   //   scrollTrigger: {
        //   //     trigger: scrollRef.current, 
        //   //     pin: true,
        //   //    // anticipatePin: 1,
        //   //   // start: "top top",   
        //   //     scrub: true, 
        //   //    end: "+=3000",
        //   //  // end: "top 30%",
        //   //   //  end:'bottom',
        //   // // markers: true
        //   //   },
        //   //   x: "-67%",
        //   //   // déplace l'élément animé de -75% à l'horizontale (pas -100% car le premier panneau est déjà affiché)
            
        //   // //  ease: "none"
        //   //   // permet à l'animation de se dérouler à une vitesse constante
        //   // });

        //   let sections = gsap.utils.toArray(".succes-story-list");

        //   gsap.to(sections, {
        //     xPercent: -100 * (sections.length - 1),
        //     ease: "none",
        //     scrollTrigger: {
        //       start: 0,
        //       end: st => ScrollTrigger.maxScroll(st.scroller),
        //       scrub: 1,
        //       snap: 1 / (sections.length - 1),
        //       // base vertical scrolling on how wide the container is so it feels more natural.
        //     }
        //   });

      

        // }, [Servicess]);
 

  return (
<>

<div id="container5" ref={scrollRef}>
  <div class="horizontal-content" ref={scrollRef1}>
  <div className='succes-story-list panell'  style={{ backgroundImage: `url(${URL + Servicess[0]?.bg_img})` }}>
    <div className='container'>
      {/* <h3>Success Stories</h3> */}
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{Servicess[0]?.blog_title}</h2>
                </div>
                <div className='succes-story-list-left right-part'>
                    <p>{Servicess[0]?.blog_short_description}</p>
                    {/* <NavLink><img src={IMAGE.arrowwhite} /></NavLink> */}
                </div>
        </div>
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{Servicess[1]?.blog_title}</h2>
                </div>
        </div>
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{Servicess[2]?.blog_title}</h2>
                </div>
        </div>
    </div>
                
            </div>
            <div className='succes-story-list panell'  style={{ backgroundImage: `url(${URL + Servicess[1]?.bg_img})` }}>
    <div className='container'>
      {/* <h3>Success Stories</h3> */}
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{Servicess[0]?.blog_title}</h2>
                </div>
               
        </div>
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{Servicess[1]?.blog_title}</h2>
                </div>
                <div className='succes-story-list-left right-part'>
                    <p>{Servicess[1]?.blog_short_description}</p>
                    <NavLink><img src={IMAGE.arrowwhite} /></NavLink>
                </div>
        </div>
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{Servicess[2]?.blog_title}</h2>
                </div>
        </div>
    </div>
                
            </div>
            <div className='succes-story-list panell'  style={{ backgroundImage: `url(${URL + Servicess[2]?.bg_img})` }}>
    <div className='container'>
      {/* <h3>Success Stories</h3> */}
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{Servicess[0]?.blog_title}</h2>
                </div>
               
        </div>
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{Servicess[1]?.blog_title}</h2>
                </div>
                
        </div>
        <div className='list-success'>
        <div className='succes-story-list-left'>
                    <h2>{Servicess[2]?.blog_title}</h2>
                </div>
                <div className='succes-story-list-left right-part'>
                    <p>{Servicess[2]?.blog_short_description}</p>
                    <NavLink><img src={IMAGE.arrowwhite} /></NavLink>
                </div>
        </div>
    </div>
                
            </div>
  </div>
</div>


</>

   
  )
}

export default SuccessStory