import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { IMAGE } from '../utils/Theme';

const Testimonial = () => {

    var settings = {
        dots: false,
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        autoplay: true,
        fade: true,
        autoplaySpeed: 3000,
        dots:true
      };


  return (
    <div className='testimonial-sec'>
        <div className='container'>
            <Slider {...settings} >
                <div>
                <div className='row'>
                    <div className='col-lg-6'>
                    <div className='testi-info'>
                        <p>“Our clients know when they do business with us, they do business with our 12000+ value creators, because, our people are passionate believers of the company's vision, mission and core values. Our comprehensive gateway services that include Ground handling”</p>
                        <h5>Dom Scandinaro</h5>
                        <span>CTO, Reebok</span>
                        </div>
                    </div>
                    <div className='col-lg-6'>
                        <div className='test-image'>
                        <img src={IMAGE.testimonial} />
                        </div>
                     
                        </div>
                </div>
                </div>
                <div>
                <div className='row'>
                    <div className='col-lg-6'>
                    <div className='testi-info'>
                        <p>“Our clients know when they do business with us, they do business with our 12000+ value creators, because, our people are passionate believers of the company's vision, mission and core values. Our comprehensive gateway services that include Ground handling”</p>
                        <h5>Dom Scandinaro</h5>
                        <span>CTO, Reebok</span>
                        </div>
                    </div>
                    <div className='col-lg-6'>
                        <div className='test-image'>
                        <img src={IMAGE.testimonial} />
                        </div>
                     
                        </div>
                </div>
                </div>
            </Slider>
        </div>
    </div>
  )
}

export default Testimonial