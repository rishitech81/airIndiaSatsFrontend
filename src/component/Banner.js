import React, { useEffect, useState } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { IMAGE } from '../utils/Theme';
import Slider from "react-slick";
import { NavLink } from 'react-router-dom';
import { GetLanding, URL } from '../utils/ApiConnection';
import { _url } from '../utils/Constants';



const Banner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [Slider, setSlider] = useState([]);

  let interval = 5000


    useEffect(()=>{
      getHomeBannerApi()
  },[])
  
  
  const getHomeBannerApi = async () =>{
  
           let responsedata =  await GetLanding()
           if(responsedata){
            setSlider(responsedata?.landing_info)
           
           }
   }

  useEffect(() => {


    const timeout = setTimeout(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === Slider?.length - 1 ? 0 : prevIndex + 1
      );
    }, interval);

    return () => clearTimeout(timeout);
  }, [currentIndex, Slider?.length, interval]);



    var settings = {
        dots: false,
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        fade: true,
        autoplaySpeed: 3000,
        dots:true,
        cssEase: "linear",

      };



     
  return (
    <div className='banner'>
      
       
                        {Slider[currentIndex]?.file_type == 'video' ? 
                        <video  className='bannerImg' autoPlay={Slider[currentIndex]?.file_type == 'video' ? true :false} muted>
                             <source src={URL + Slider[currentIndex]?.file_path} type="video/mp4"  />
                      </video>
                      :
                      <img src={URL + Slider[currentIndex]?.file_path} alt='banner' className='bannerImg' />
                    }
           
        <div className='banner-slider'>
            <div className='inner-banner'>
          
               
                        <div className="slider-animate">
                        
                        <h3>{Slider[currentIndex]?.heading_text_1}</h3>
                        <h1>{Slider[currentIndex]?.heading_text_2}</h1>
                        <NavLink to={`${_url}/services`}>SERVICES</NavLink>
                    </div>
                 
               
         
            </div>
            <div className='big-circle'>
        <div className='small-circle'>
            
            </div>
        </div>
        </div>

        <ul className='sliderDots'>
          {Slider?.map((item, i)=>{
            return <li key={i} className={i == currentIndex ? 'active' : null} onClick={()=>{
              setCurrentIndex((prevIndex) => 
                prevIndex === Slider?.length - 1 ? 0 : prevIndex + 1
              )
            }
            }
             ></li>
          })}
         
          </ul> 
       


    </div>
  )
}

export default Banner