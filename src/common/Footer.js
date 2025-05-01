import React, { useCallback, useEffect, useState } from 'react'
import { IMAGE } from '../utils/Theme'
import { NavLink } from 'react-router-dom'
import { GetsiteInfo } from '../utils/ApiConnection'
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import { _url } from '../utils/Constants';


const Footer = () => {


      const [info, setinfo] = useState("")

      const mapStyles = [
        {
          elementType: 'geometry',
          stylers: [{ color: '#212121' }]
        },
        {
          elementType: 'labels.icon',
          stylers: [{ visibility: 'off' }]
        },
        {
          elementType: 'labels.text.fill',
          stylers: [{ color: '#757575' }]
        },
        {
          elementType: 'labels.text.stroke',
          stylers: [{ color: '#212121' }]
        },
        {
          featureType: 'administrative',
          elementType: 'geometry',
          stylers: [{ color: '#757575' }]
        },
        {
          featureType: 'administrative.country',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#9e9e9e' }]
        },
        {
          featureType: 'administrative.land_parcel',
          stylers: [{ visibility: 'off' }]
        },
        {
          featureType: 'administrative.locality',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#bdbdbd' }]
        },
        {
          featureType: 'poi',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#757575' }]
        },
        {
          featureType: 'poi.park',
          elementType: 'geometry',
          stylers: [{ color: '#181818' }]
        },
        {
          featureType: 'poi.park',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#616161' }]
        },
        {
          featureType: 'poi.park',
          elementType: 'labels.text.stroke',
          stylers: [{ color: '#1b1b1b' }]
        },
        {
          featureType: 'road',
          elementType: 'geometry.fill',
          stylers: [{ color: '#2c2c2c' }]
        },
        {
          featureType: 'road',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#8a8a8a' }]
        },
        {
          featureType: 'road.arterial',
          elementType: 'geometry',
          stylers: [{ color: '#373737' }]
        },
        {
          featureType: 'road.highway',
          elementType: 'geometry',
          stylers: [{ color: '#3c3c3c' }]
        },
        {
          featureType: 'road.highway.controlled_access',
          elementType: 'geometry',
          stylers: [{ color: '#4e4e4e' }]
        },
        {
          featureType: 'road.local',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#616161' }]
        },
        {
          featureType: 'transit',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#757575' }]
        },
        {
          featureType: 'water',
          elementType: 'geometry',
          stylers: [{ color: '#000000' }]
        },
        {
          featureType: 'water',
          elementType: 'labels.text.fill',
          stylers: [{ color: '#3d3d3d' }]
        }
      ];
    
    
    
      useEffect(()=>{
        getApi()
    },[])
    
    
    const getApi = async () =>{
    
             let responsedata =  await GetsiteInfo()
             if(responsedata){
                setinfo(responsedata)
             
             }
     }

     const scrollToTop = () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth' // Optional for smooth scrolling
        });
      };

  
    
  return (
    <div className='footer'>
     <div className='footer-cir'>
     <button onClick={scrollToTop} className="backToBttn">
            <img src={IMAGE?.upbttn} />
        </button>
     </div>
       
        <div className='container'>
            <div className='footer-info'>
                <ul>
                    <li>
                         <img src={IMAGE.call} />
                         <a href={`tel:${info?.mobile}`} ><span>  {info?.mobile}</span></a>
                         
                    </li>
                    <li>
                         <img src={IMAGE.envelope} />
                         <a href={`mailto:${info?.email}`} ><span>  {info?.email}</span></a>
                      
                    </li>
                </ul>
            </div>
            <div className='footer-menu'>
                <div className='row'>
                     <div className='col-lg-8'>
                        <div className='row'>
                            <div className='col-lg-4'>
                                <div className='footer-widget'>
                                 
                                    <ul>
                                        <li><NavLink to={`${_url}/about-us`}>About Us</NavLink></li>
                                        <li><NavLink to={`${_url}/services`}>Services</NavLink></li>
                                        <li><NavLink to={`${_url}/awards`}>Media </NavLink></li>
                            
                                    </ul>
                                </div>
                            </div>
                            <div className='col-lg-4'>
                                <div className='footer-widget'>
                             
                                    <ul>
                                        <li><NavLink to={`${_url}/career`}>Careers</NavLink></li>
                                        <li><NavLink to={`${_url}/clientele`}>Clientele</NavLink></li>
                                        <li><NavLink to={`${_url}/tenders`}>Tenders </NavLink></li>
                                     
                                    </ul>
                                </div>
                            </div>
                            <div className='col-lg-4'>
                                <div className='footer-widget'>
                                   
                                    <ul>
                                        <li><NavLink to={`${_url}/contact-us`}>Contact Us</NavLink></li>
                                        <li><NavLink to={`${_url}/faq`}>FAQs</NavLink></li>
                                        <li><NavLink to={`${_url}/terms-condions`}>Terms & Conditions</NavLink></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                       
                    </div>
                    <div className='col-lg-4'>
                        <div className='map-iframe'>
                       
      <GoogleMap
        mapContainerStyle={{ height: '150px', width: '100%' }}
        center={{lat: Number(info?.gps_coordinates?.latitude), lng: Number(info?.gps_coordinates?.longitude)}}
        zoom={9}
       
      options={{ styles: mapStyles }}
      >
        

         <Marker position={{lat: Number(info?.gps_coordinates?.latitude), lng: Number(info?.gps_coordinates?.longitude)}} />
          </GoogleMap>
     
    
                        {/* <iframe src={info?.gps_coordinates?.embed_link} width="100%" height="200"  allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe> */}

                        </div>
                       
                    </div>
                </div>
            </div>
            <div className='copy-right'>
                <p>© {new Date().getFullYear()} – AISATS Noida Cargo Terminal Pvt Ltd | All rights reserved.</p>
                <p>Powered By Shyam <a href="https://www.shyamfuture.com" target="_blank" rel="noopener noreferrer">Shyam Future Tech Pvt. Ltd.</a></p>
            </div>
        </div>
     
    </div>
  )
}

export default Footer