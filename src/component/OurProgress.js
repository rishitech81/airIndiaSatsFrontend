import React, { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGE } from "../utils/Theme";
import { GetStory } from '../utils/ApiConnection';
gsap.registerPlugin(ScrollTrigger);

const OurProgress = () => {


   
      const [Servicess, setServicess] = useState([])
      
      
              useEffect(()=>{
                  getHomeBannerApi()
              },[])
      
         const getHomeBannerApi = async () =>{
          
                   let responsedata =  await GetStory()
                   if(responsedata){
                 
          
                      setServicess(responsedata?.results)
                 
                   
                   }
           }

      const boxRef = useRef(null);
      const boxRef1 = useRef(null);

         useEffect(() => {

            console.clear();

const cards = gsap.utils.toArray(".cardList");
const _d = 1;
const tl = gsap.timeline({
  defaults: {
    duration: _d
  },
  scrollTrigger: {
    trigger: ".cards-section",
    start: "top 10%",
    end: "+=800%",
    pin: true,
    scrub: true,
    markers: true
  }
});

cards.forEach((card, i) => {
  const slides = gsap.utils.toArray(".card-slide", card);
  const nextCard = cards[i + 1];

  gsap.set(card, { zIndex: i + 1 });

  gsap.set(slides, {
    yPercent: (j) => (j ? 100 : 0)
  });
  // remove the first element from the array, only animate the other ones
  slides.shift();
  tl.to(slides, {
    yPercent: 0,
    ease: "none",
    stagger: _d
  });

  if (nextCard) {
    gsap.set(nextCard, {
      y: () => (nextCard.clientHeight + window.innerHeight + 2) / 2
    });
    tl.to(nextCard, {
      y: 10 * (i + 1),
      ease: "none"
    });
  }
});

            //  gsap.fromTo(
            //             boxRef.current,
            //             { y: -100 }, 
            //             {
            //               y: 0, 
            //               duration: 2,
            //               ease: "power2.out",
            //               scrollTrigger: {
            //                 trigger: boxRef.current, 
            //                 start: "top 70%",       
            //                 end: "top 90%",   
            //                 scrub: 1,  
                          
            //               },
            //             }
            //           );
      
            //           gsap.fromTo(
            //             boxRef1.current,
            //             { y: -100 }, 
            //             {
            //               y: 0, 
            //               duration: 2,
            //               ease: "power2.out",
            //               scrollTrigger: {
            //                 trigger: boxRef1.current, 
            //                 start: "top 70%",       
            //                 end: "top 90%",   
            //                 scrub: 1,  
                       
            //               },
            //             }
            //           );
      
        
            }, []);



  return (
    <div className='our-progress'>
        <div className='line3'></div>
        <div className='line4'></div>
        <div className='container'>
            <div className='cardList'>
                <h3>Our Progress</h3>
                <p>‘AISATS’ is defined by its people – they are our greatest strength. Their commitment to seamless delivery and customer delight is what enables us to fulfill our brand promise of service excellence.</p>

                <div className='row'>
                    <div className='col-lg-6'>
                        <img src={IMAGE.progress} className='w-100' ref={boxRef} />
                    </div>
                    <div className='col-lg-6'>
                        <img src={IMAGE.progress} className='w-100' ref={boxRef1} />
                    </div>
                </div>
            </div>
            <div className='cardList'>
        <div className='row'>
                           <div className='col-lg-6'>
                                   <div className='events-lft'>
                                       <h3>Air India Sats</h3>
                                       <p>At AISATS, we care for our customers and our customers' customer. 
                                           Our clients know when they do business with us, they do business with our 12000+ value creators, 
                                           because, our people are passionate believers of the company's vision, mission and core values.</p>
       
                                       <h5>News & Events</h5>
                                       <div className='row'>
                                           <div className='col-lg-4'>
                                               <img src={IMAGE.progress} className='w-100' />
                                           </div>
                                           <div className='col-lg-8'>
                                               <h6>AISATS awarded “Best Innovation Champion Service Provider Award” at Wings India 2024 by Ministry of Civil Aviation</h6>
                                               <NavLink>Learn More</NavLink>
                                           </div>
                                       </div>
                                   </div>
                           </div>
                           <div className='col-lg-6'>
                               <div className='events-rht'>
                                   <ul>
                                       <li>
                                           <p>Our clients know when they do business with us, they do business with our 12000+ value creators, because, our people are passionate believers of the company's vision, mission and core values. Our comprehensive gateway services that include Ground handling”</p>
                                               <h5>Dom Scandinaro</h5>
                                               <span>CTO, Reebok</span>
                                               <img src={IMAGE.qoute}  />
                                       </li>
                                       <li>
                                           <p>Our clients know when they do business with us, they do business with our 12000+ value creators, because, our people are passionate believers of the company's vision, mission and core values. Our comprehensive gateway services that include Ground handling”</p>
                                               <h5>Dom Scandinaro</h5>
                                               <span>CTO, Reebok</span>
                                               <img src={IMAGE.qoute}  />
                                       </li>
                                       <li>
                                           <p>Our clients know when they do business with us, they do business with our 12000+ value creators, because, </p>
                                               <h5>Dom Scandinaro</h5>
                                               <span>CTO, Reebok</span>
                                               <img src={IMAGE.qoute}  />
                                       </li>
                                       <li>
                                           <p>Our clients know when they do business with us, they do business with our 12000+ value creators, </p>
                                               <h5>Dom Scandinaro</h5>
                                               <span>CTO, Reebok</span>
                                               <img src={IMAGE.qoute}  />
                                       </li>
                                   </ul>
                               </div>
                           </div>
                       </div>
                       </div>
        </div>
    </div>
  )
}

export default OurProgress