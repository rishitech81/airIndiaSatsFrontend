import React, { useEffect, useState } from 'react'
import Faq from '../component/Faq'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { GetClientele, GetClienteleinfo, GetEvent, URL } from '../utils/ApiConnection'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Loader from '../utils/Loader'

const Clientel = () => {

 const [info, setinfo] = useState("")
    const [clientele, setclientele] = useState([])
      const [toggle, settoggle] = useState(false)
         const [loading, setloading] = useState(false)

      var width = window.innerWidth < 768;


      console.log("width", width)

    var settings = {
        dots: false,
        infinite: true,
        speed: 5000,
        slidesToShow: 5,
        centerMode: true,
        initialSlide: 0,
        centerPadding:'100px',
        autoplay:true,
        autoplaySpeed:5000,
        responsive: [
          
          {
              breakpoint: 1024,
              settings: {
                slidesToShow: 5,
                initialSlide: 5,
                centerPadding:'100px',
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
              slidesToShow: 2,
              slidesToScroll: 1,
              initialSlide: 1,
              dots: false,
              centerPadding:'0',
              infinite: false,
            }
          }
        ]
      };



    useEffect(()=>{
        getApi()
        window.scrollTo(0, 0);
        if(width){
          settoggle(true)
        }
    },[])


            const getApi = async () =>{
              setloading(true)
                     let response = await GetClientele()

                     let responseinfo = await GetClienteleinfo()
                     setloading(false)
                     if(responseinfo){
                        setinfo(responseinfo)
                  }
                  
                    if(response){
                        setclientele(response?.results)
                  }
            }



  return (
      <div className='innerpage'>
          {loading && <Loader/>}
        <InnnerBanner image={URL +  info?.banner?.file_path} title={info?.banner?.display_text} />

        <div className='about-info clientel-slider'>

<div className='business-excelence-top'>
      <img src={IMAGE.radial_two} className='radial' />
      <h2>{info?.
about_text
?.heading_txt}
      </h2>
  
  </div>

 {!width && 

<Slider {...settings}>
{clientele?.map((item, i)=>{
  return (
    <div className='clientel-image' key={i} >
      <img alt="" src={URL + item?.file_path} />

            </div>
  )
})}


</Slider>
}

<div className='container'>

{

!width && 

<div className='text-center mb-5 mt-4'>
{
!toggle &&
  <button className='ThemeBtn' onClick={()=>settoggle(!toggle)}>View More</button>
}
  </div>
}

  {
toggle && 


<ul className='ClientelList'>
{clientele?.map((item, i)=>{
return (
  <li key={i}>
      <img alt="" src={URL + item?.file_path} />
  </li>
    )
  })}
</ul>
}

</div>

</div>



        {/* <div className='about-info'>
            <div className='container'>
            {clientele?.map((item, i)=>{
                return (
                    <div className='clientList' key={i}>
                         <div className='clientList-img'>
                            <img src={URL + item?.file_path} />
                        </div>
                        <div className='clientList-info'>
                            <h4>{item?.client_name}</h4>
                            <span>{item?.designation}, {item?.company_name}</span>
                            <p>{item?.client_feedback}</p>
                        </div>
                    </div>
                )
            })}
               
               </div>
        </div> */}
    </div>
  )
}

export default Clientel