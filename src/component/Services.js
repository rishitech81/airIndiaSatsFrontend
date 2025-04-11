import React, { useEffect, useState } from 'react'

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GetServices } from '../utils/ApiConnection';
import { NavLink } from 'react-router-dom';
import { IMAGE } from '../utils/Theme';
gsap.registerPlugin(ScrollTrigger);

const Services = () => {

      const [Servicess, setServicess] = useState([])
        const [tabs, settabs] = useState("")


      useEffect(()=>{
        getApi()
    },[])
    
    
    const getApi = async () =>{
    
             let responsedata =  await GetServices()
    
          
             if(responsedata){
    
              

                var TempArr = []

                responsedata?.results?.map((item, i)=>{
                  TempArr.push({
                    ...item,
                   highlight: `service${i}`
                  })
                })

                setServicess(TempArr)

                settabs(responsedata?.results[0])
             
             }
     }






useEffect(()=>{
  const details = gsap.utils.toArray(".desktopContentSection:not(:first-child)")
  const photos = gsap.utils.toArray(".desktopPhoto:not(:first-child)")
  
  
  gsap.set(photos, {yPercent:101})
  
  const allPhotos = gsap.utils.toArray(".desktopPhoto")
  
  
  // create
  let mm = gsap.matchMedia();
  

    
    ScrollTrigger.create({
    trigger:".gallery",
    start:"top top",
    end:"bottom bottom",
    pin:".right"
  })
  
  //create scrolltrigger for each details section
  //trigger photo animation when headline of each details section 
  //reaches 80% of window height
  details.forEach((detail, index)=> {
  
    let headline = detail.querySelector("h1")
    let animation = gsap.timeline()
       .to(photos[index], {yPercent:0})
       .set(allPhotos[index], {autoAlpha:0})
    ScrollTrigger.create({
      trigger:headline,
      start:"top 80%",
      end:"top 50%",
      animation:animation,
      scrub:true,
      markers:true
    })
  })
    
    
    
    return () => { // optional
      // custom cleanup code here (runs when it STOPS matching)
      console.log("mobile")
    };

},[])



  return (
 
 
    <div class="gallery">
       <div class="right">
  
          <div class="desktopPhotos">
          {/* {Servicess?.map((item, i)=>{

            return (
              <div class="desktopPhoto red"></div>
            )
          
        })} */}
         
            <div class="desktopPhoto red"></div>
            <div class="desktopPhoto green"></div>

            {/* <div class="desktopPhoto blue"></div> */}
          </div>
</div>
    <div class="left">
      <div class="desktopContent">
      {Servicess?.map((item, i)=>{
                    return (
            <div className='desktopContentSection'>
                <h1>{item?.highlight}</h1>
                <h3>{item?.service_name}</h3>
                <p>{item?.description}</p>
                    <NavLink to="/">Learn More  <img src={IMAGE.Arrow_one} /></NavLink>
            </div>
                )
            })}
        {/* <div class="desktopContentSection">
           <h1>Red</h1>
           <p>Red is a color often associated with strong emotions such as passion, love, and anger. It's a bold and attention-grabbing color that can evoke feelings of excitement, warmth, and energy.</p>
        </div>
        <div class="desktopContentSection">
          <h1>Green</h1>
          <p>Green is a color that is often associated with nature, growth, and harmony. It is a calming and relaxing color that can evoke feelings of balance, stability, and freshness. In color psychology, green is said to represent balance and stability, making it a popular choice for branding and marketing in the health and wellness industry. </p>
        </div>
        <div class="desktopContentSection">
          <h1>Pink</h1>
          <p>Pink is a color that is often associated with femininity, romance, and sweetness. It is a softer and more delicate shade of red that can evoke feelings of warmth, love, and nurturing.</p>
          <p>In the world of branding and marketing, pink is often used to target a female audience or to promote products that are associated with beauty, love, or romance.</p>
          <p>Pink is also used in the food industry, as it is associated with sweetness and desserts. Pink is often used in breast cancer awareness campaigns, as it has become the signature color of the movement. </p>
          <p>Pink is also commonly used in baby showers and weddings, as it symbolizes love, innocence, and new beginnings.</p>
        </div> */}
      </div>
    </div>
  
   
  </div>

  
  )
}

export default Services