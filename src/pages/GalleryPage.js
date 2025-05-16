import React, { useEffect, useState } from 'react'
import Faq from '../component/Faq'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import Form from 'react-bootstrap/Form';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { GetGallery, GetGalleryList, URL } from '../utils/ApiConnection';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import Loader from '../utils/Loader';
import Footer from '../common/Footer';

const GalleryPage = () => {

 const [info, setinfo] = useState("")
  const [client, setclient] = useState([])
  const [toggle, settoggle] = useState(false)
   const [loading, setloading] = useState(false)
  Fancybox.bind('[data-fancybox="gallery"]', {
    //
  });


  var settings = {
    dots: false,
    infinite: false,
    speed: 2000,
    slidesToShow: 3,
    initialSlide: 3,
    centerMode: false,
    initialSlide: 0,
    centerPadding:'100px',
    autoplay:true,
    autoplaySpeed:2000,
    responsive: [
      
        {
            breakpoint: 1024,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2,

            }
          },
        {
          breakpoint: 600,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 2,
            dots: false,
          }
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: false,
          }
        }
      ]
  };



   useEffect(()=>{
    window.scrollTo(0, 0);
          getApi()
      },[])
  
  
              const getApi = async () =>{
                setloading(true)
                       let response = await GetGallery()
                       let responseaward = await GetGalleryList()
                       
                       setloading(false)
                       if(response){
                        setinfo(response)
                    }

                    if(responseaward){
                      setclient(responseaward?.results)
                  }

                
              }








  return (
    <div className='innerpage'>
                {loading && <Loader/>}
    <InnnerBanner image={URL +  info?.banner?.file_path} title={info?.banner?.display_text} />
      <div className='about-info gallery-slider'>

        <div className='business-excelence-top'>
              <img src={IMAGE.radial_two} className='radial' />
              <h2>{info?.
about_text
?.heading_txt}
              </h2>
          
          </div>

      <Slider {...settings}>
        {client?.map((item, i)=>{
          return (
            <div className='gallery-image' key={i} >
               <a >
              <img alt="" src={URL + item?.file_path} />
              <div className='hover-effect'>
              <h4>{item?.title}</h4>
            </div>
             </a>
            
      </div>
          )
        })}
    

        </Slider>


        <div className='container'>
{client?.length > 0 &&
            <div className='text-center mb-5'>
              {  !toggle &&
              <button className='ThemeBtn' onClick={()=>settoggle(!toggle)}>{toggle ? 'View Less' : 'View More'}</button>
              }
              </div>
}

{toggle && 

              <div className='row'>
              {client?.map((item, i)=>{
          return (
                <div className='col-lg-3 col-md-4 col-sm-6 col-6' key={i}>
                    <div className='gallery-box'>
                    <a data-fancybox="gallery" href={URL + item?.file_path}>
              <img alt="" src={URL + item?.file_path} />
              <div className='hover-effect'>
              <h4>{item?.title}</h4>
            </div>
             </a>
                      </div>
                </div>
                  )
                })}
              </div>

              }

        </div>

      </div>


<Footer />

    </div>
  )
}

export default GalleryPage