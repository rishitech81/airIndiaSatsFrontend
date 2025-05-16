import React, { useEffect, useState } from 'react'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { toast } from 'react-toastify'
import { GetContactus, GetCountry, Getpurpose, GetsiteInfo, postContact, URL } from '../utils/ApiConnection'
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import Loader from '../utils/Loader'
import Footer from '../common/Footer'

const ContactUs = () => {

        const [countryList, setcountryList] = useState([])
        const [PurposeList, setPurposeList] = useState([])
        const [name, setname] = useState("")
        const [email, setemail] = useState("")
        const [cname, setcname] = useState("")
        const [country, setcountry] = useState("")
        const [purpose, setpurpose] = useState("")
        const [message, setmessage] = useState("")
           const [info, setinfo] = useState("")
           const [details, setdetails] = useState("")
              const [loading, setloading] = useState(false)

               useEffect(()=>{
                            getHomeBannerApi()
                            getApi()
                            window.scrollTo(0, 0);
                          
                        },[])
                
                   const getHomeBannerApi = async () =>{
                    setloading(true)
                             let responsedata =  await GetCountry()
                            let response = await Getpurpose()
                            let responseinfo =  await GetContactus()
                            setloading(false)
                            if(responseinfo){
                                setdetails(responseinfo)
                             }
                          
                             if(responsedata){
                                setcountryList(responsedata?.results)
                             }
        
                             if(response){
                                setPurposeList(response?.results)
                             }
        
                             
                     }
        
        
                     async function SubmitHandle() {
        
                        let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
        
                        if(name == ''){
                        toast.error("Name is required")
                        } else if (reg.test(email) === false) {
                            toast.error('Email should be proper!');
                       } else if(country == ''){
                            toast.error("Country is required") 
                        } else if(purpose == ''){
                            toast.error("Purpose is required") 
                        } else if(message == ''){
                            toast.error("Message is required") 
                        } else {
        
                            let obj = {
                                'name':name,
                                'email':email,
                                'company_name':cname,
                                'country_id':Number(country),
                                'purpose_type_id':Number(purpose),
                                'message':message
                            }
        
        
                            let response = await postContact(obj)
                            if(response?.status == 200){
                                toast(response.data?.message)
                                setname("")
                                setemail("")
                                setcname("")
                                setcountry('')
                                setpurpose('')
                                setmessage('')
                            }
                       
                        }
        
                      
        
        
                     }
                    
                    
                    const getApi = async () =>{
                    
                             let responsedata =  await GetsiteInfo()
                             if(responsedata){
                                setinfo(responsedata)
                             
                             }
                     }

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



  return (
    <>
    

          {loading && <Loader/>}
  
    <div className='innerpage'>
 <InnnerBanner image={URL + details?.banner?.file_path} title={details?.banner?.display_text} />
    <div className='about-info'>
   
<div className='container contact-page'>
        <h2>{details?.about_text?.heading_txt}</h2>
        <p>{details?.about_text?.sub_heading_txt}.</p>

    <div className='row'>
        <div className='col-lg-6'>
            <div className='contact-left'>
                <h6>{details?.contact_info?.title}</h6>
                <h3>{details?.contact_info?.heading_txt}</h3>
                <p>{details?.contact_info?.sub_heading_txt}</p>

                <ul>
                    <li>
                        <span><img src={IMAGE.phoneicon} /></span>
                        <b>PHONE</b>
                        <h5>{details?.contact_info?.phone}</h5>
                    </li>
                    <li>
                        <span><img src={IMAGE.envelopeicon} /></span>
                        <b>Email</b>
                        <h5>{details?.contact_info?.email}</h5>
                    </li>
                    <li>
                        <span><img src={IMAGE.location_icon} /></span>
                        <b>MAIN OFFICE</b>
                        <h5>{details?.contact_info?.office_address?.main_office?.address}</h5>
                    </li>
                </ul>
           
            </div>
        </div>
        <div className='col-lg-6'>
        <div className='row contactForm'>
    <div className='col-lg-6'>
        <div className='form-group mb-3'>
            <input type='text' className='form-control' placeholder='Name *'
            value={name}
            onChange={(e)=>setname(e.target.value)}
            
            />
        </div>
    </div>
    <div className='col-lg-6'>
        <div className='form-group mb-3'>
            <input type='email' className='form-control' placeholder='Email *'
              value={email}
              onChange={(e)=>setemail(e.target.value)}
            />
        </div>
    </div>
    <div className='col-lg-12'>
        <div className='form-group mb-3'>
            <input type='text' className='form-control' placeholder='Company Name'
              value={cname}
              onChange={(e)=>setcname(e.target.value)}
            />
        </div>
    </div>
    <div className='col-lg-6'>
        <div className='form-group mb-3'>
            <select className='form-control'
                    value={country}
                    onChange={(e)=>setcountry(e.target.value)}
            >
                <option>--Select Country *--</option>  
                {countryList?.map((item, i)=>{
                    return   <option key={i} value={item?.id}>{item?.country_name}</option> 
                })} 
                 
            </select>
        </div>
    </div>
    <div className='col-lg-6'>
        <div className='form-group mb-3'>
            <select className='form-control' value={purpose}
                    onChange={(e)=>setpurpose(e.target.value)}>
                <option>--Select Purpose *--</option>  
                {PurposeList?.map((item, i)=>{
                    return   <option key={i} value={item?.id}>{item?.purpose_name}</option> 
                })} 
                 
            </select>
        </div>
    </div>
    <div className='col-lg-12'>
        <div className='form-group mb-3'>
            <textarea className='form-control' placeholder='Message *'
             value={message}
             onChange={(e)=>setmessage(e.target.value)}
            ></textarea>
        </div>
    </div>
    <div className='col-lg-12'>
    <button onClick={SubmitHandle} className='ThemeBtn'>Submit</button>
    </div>
</div>
        </div>
    </div>

    <div className='contact-map-iframe mt-5'>
    <GoogleMap
        mapContainerStyle={{ height: '400px', width: '100%' }}
        center={{lat: Number(info?.gps_coordinates?.latitude), lng: Number(info?.gps_coordinates?.longitude)}}
        zoom={9}
       
      options={{ styles: mapStyles }}
      >
        

         <Marker position={{lat: Number(info?.gps_coordinates?.latitude), lng: Number(info?.gps_coordinates?.longitude)}} />
          </GoogleMap>

                        </div>
{/* <div className='contact-bottom'>
    <h3>Ready to Elevate Your Brand?</h3>
    <p>Partner with AirIndiaSats and bring your brand to new heights. Whether you’re looking to refresh your branding, launch a new website, or create an impactful digital campaign, we’re here to help. Let’s work together to create something extraordinary.</p>
    <button className='ThemeBtn'>Contact Us</button>
</div> */}


</div>



    </div>

   
    <Footer />

</div>

</>
  )
}

export default ContactUs