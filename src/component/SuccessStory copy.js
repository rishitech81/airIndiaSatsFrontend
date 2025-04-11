import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import background from "../assets/images/success-bg.png";
import { GetBlogs, URL } from '../utils/ApiConnection';
import { NavLink } from 'react-router-dom';
import { IMAGE } from '../utils/Theme';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { _url } from '../utils/Constants';
gsap.registerPlugin(ScrollTrigger);

const SuccessStory = ({data}) => {

   
    const [Servicess, setServicess] = useState([])

    const [active, setactive] = useState(null)

    const scrollRef = useRef(null);
    const scrollRef1 = useRef(null);
  
    
            useEffect(()=>{
                getHomeBannerApi()
            
            },[])
    
       const getHomeBannerApi = async () =>{
        
                 let responsedata =  await GetBlogs()
        
              
                 if(responsedata){
        
                    setServicess(responsedata?.results)

                    setactive(responsedata?.results?.[0])
                 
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

<div id="container5" ref={scrollRef} >
<div className={active?.[0] ==  Servicess?.[0] ? 'succes-story-list active' : 'succes-story-list'} style={{ backgroundImage: `url(${URL + Servicess?.[0]?.bg_img})` }}>
<div className='container'>
  <div className="list-success"  onClick={()=>setactive(Servicess?.[0])}>
      <div className='succes-story-list-left'>
                  <h2>{Servicess?.[0]?.blog_title}</h2>
              </div>
          <div className='succes-story-list-left right-part'>
              <p>{Servicess?.[0]?.blog_short_description}</p>
                <NavLink to={`${_url}/successstory-details/${Servicess?.[0]?.slug_name}`} ><img src={IMAGE.arrow} /></NavLink>
                
          </div>
  </div>
  <div className="list-success"  onClick={()=>setactive(Servicess?.[1])}>
      <div className='succes-story-list-left'>
                  <h2>{Servicess?.[1]?.blog_title}</h2>
              </div>
          <div className='succes-story-list-left right-part'>
          
                
          </div>
  </div>
  <div className="list-success"  onClick={()=>setactive(Servicess?.[2])}>
      <div className='succes-story-list-left'>
                  <h2>{Servicess?.[2]?.blog_title}</h2>
              </div>
          <div className='succes-story-list-left right-part'>
          
                
          </div>
  </div>
</div>
</div>
<div className={active?.[0] ==  Servicess?.[1] ? 'succes-story-list active' : 'succes-story-list'} style={{ backgroundImage: `url(${URL + Servicess?.[1]?.bg_img})` }}>
<div className='container'>
  <div className="list-success"  onClick={()=>setactive(Servicess?.[0])}>
      <div className='succes-story-list-left'>
                  <h2>{Servicess?.[0]?.blog_title}</h2>
              </div>
         
  </div>
  <div className="list-success"  onClick={()=>setactive(Servicess?.[1])}>
      <div className='succes-story-list-left'>
                  <h2>{Servicess?.[1]?.blog_title}</h2>
              </div>
          <div className='succes-story-list-left right-part'>
          
          <p>{Servicess?.[1]?.blog_short_description}</p>
          <NavLink to={`${_url}/successstory-details/${Servicess?.[1]?.slug_name}`} ><img src={IMAGE.arrow} /></NavLink>
          </div>
  </div>
  <div className="list-success"  onClick={()=>setactive(Servicess?.[2])}>
      <div className='succes-story-list-left'>
                  <h2>{Servicess?.[2]?.blog_title}</h2>
              </div>
          <div className='succes-story-list-left right-part'>
          
                
          </div>
  </div>
</div>
</div>
{/* <div className='container'>
  <div className='succes-story-list'  >
   
 
      {Servicess?.map((item, i)=>{
        return (
         
            <div className={item == active ? 'list-success active' : 'list-success'} key={i} onClick={()=>setactive(item)}>
          <div className='succes-story-list-left'>
                      <h2>{item?.blog_title}</h2>
                  </div>
                  <div className='succes-story-list-left right-part'>
                      <p>{item?.blog_short_description}</p>
                       <NavLink to={`${_url}/successstory-details/${item?.slug_name}`} ><img src={IMAGE.arrow} /></NavLink>
                       
                  </div>
          </div>
    
          
        )
      })}

      
    </div>
                
            </div> */}

</div>


</>

   
  )
}

export default SuccessStory