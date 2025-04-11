import React, { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGE } from "../utils/Theme";
import { GetServices, URL } from '../utils/ApiConnection';
import { _url } from '../utils/Constants';
gsap.registerPlugin(ScrollTrigger);

const PopulerServices = () => {

      const [Servicess, setServicess] = useState([])
      const [tabs, settabs] = useState("")

    const boxRef = useRef(null);

      useEffect(()=>{
        getApi()
    },[])
    
    
    const getApi = async () =>{
    
             let responsedata =  await GetServices()
    
          
             if(responsedata){
    
                setServicess(responsedata?.results)
                settabs(responsedata?.results[0])
             
             }
     }





    // useEffect(()=>{
    //    const details = gsap.utils.toArray(".right-element:not(:first-child)")
    //    const photos = gsap.utils.toArray(".left-container:not(:first-child)")
       
       
    //    gsap.set(photos, {yPercent:101})
       
    //    const allPhotos = gsap.utils.toArray(".left-container")
       
       
    //    // create
    //    let mm = gsap.matchMedia();
       
     
         
    //      ScrollTrigger.create({
    //      trigger:".populer-services",
    //      start:"top top",
    //      end:"bottom bottom",
    //      pin:".left-container"
    //    })
  
    //    details.forEach((detail, index)=> {
       
    //      let headline = detail.querySelector("h1")
    //      let animation = gsap.timeline()
    //         .to(photos[index], {yPercent:0})
    //         .set(allPhotos[index], {autoAlpha:0})
    //      ScrollTrigger.create({
    //        trigger:headline,
    //        start:"top 80%",
    //        end:"top 50%",
    //        animation:animation,
    //        scrub:true,
    //        markers:true
    //      })
    //    })
         
         
         
    //      return () => { // optional
    //        // custom cleanup code here (runs when it STOPS matching)
    //        console.log("mobile")
    //      };

    // },[])

  


  return (
    <div className='populer-services'>
        <div className='container'>
            <div className='inner-container align-items-center'>
            <div className='left-container'>
                <h3>Our Popular Services & Solution</h3>
                <ul>
                    {Servicess?.map((item, i)=>{
                        return (
                            <li key={i}>
                                <div className={tabs?.uuid == item?.uuid ? 'active tabs-content' : 'tabs-content'}    onClick={()=>settabs(item)}>
                                    <span>0{i + 1}</span>
                                    <div className='tabs-content-r'>
                                        <h2>{item?.service_name}</h2>
                                        <p>{item?.short_description}</p>
                                    </div>
                                </div>
                        </li>
                        )
                    })}
                  
                 
                </ul>
            </div>
            <div className='midd-container'>
                <ul>
                {Servicess?.map((item, i)=>{
                 return (
                    <li className={tabs?.uuid == item?.uuid ? 'active' : ''}> <img src={URL + item?.file_path} alt="icon" /></li>
              )
            })}
                  
                </ul>
            </div>
            <div className='right-container'>
            {Servicess?.map((item, i)=>{
                 return (
                <div className={tabs?.uuid == item?.uuid ? 'right-element active' : 'right-element'}>
                    <h3>{item?.service_name}</h3>
                    <p>{item?.short_description}</p>
                     <NavLink to={`${_url}/service-details/${item?.slug_name}`}>Learn More  <img src={IMAGE.Arrow_one} /></NavLink>
                </div>
              )
            })}
            
            </div>
        </div>
        </div>
        {/* <div className='services_box' ref={boxRef} /> */}
    </div>
  )
}

export default PopulerServices