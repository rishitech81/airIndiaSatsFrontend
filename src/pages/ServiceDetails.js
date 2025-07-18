import React, { useEffect, useState } from 'react'
import Faq from '../component/Faq'
import { NavLink, useParams } from 'react-router-dom'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { GetAddMoreAbout, GetServiceDetails, GetservicesInfo, URL } from '../utils/ApiConnection'
import { _url } from '../utils/Constants'
import Loader from '../utils/Loader'
import Footer from '../common/Footer'




const ServiceDetails = () => {

  const [info, setinfo] = useState("")
  const [details, setdetails] = useState("")
 const [loading, setloading] = useState(false)
 const [isdata, setisdata] = useState(false)
       let {id} = useParams()

   useEffect(()=>{
    window.scrollTo(0, 0);
          getApi()
      },[])
  
  
              const getApi = async () =>{
                setloading(true)
                
                       let response = await GetservicesInfo()
              let responsedata = await GetServiceDetails(id)
              setloading(false)
                      if (responsedata?.status == 200) {
                        setdetails(responsedata?.data)
                        console.log("details", responsedata)
                      } else if(responsedata?.status == 404){
                    setisdata(true)
                      }

                   

                       
                    
                      if(response){
                        setinfo(response)
                    }

                  

                
              }



  



  return (
    <div className='innerpage'>
          {loading && <Loader/>}
      <InnnerBanner image={URL +  info?.banner?.file_path} title={details?.service_name} />
      {isdata ?
      <div className='py-5 text-center my-5'>
      <h3>Data not found</h3>
</div>
      :
     <div className='about-info'>

        <div className='container'>
        <div className='igniting-excellance transport-modes service-details'>
          <div className='row '>
          <div className='col-lg-6 col-md-6 col-sm-12'>
            
            <div className='serviceThamWrap'>
                <div className='serviceTham'>
                    <img className='mainImg' src={URL + details?.detail_file_path} />
                    <div className='topcorner corner'>
                        <img src={IMAGE.top_corner_icon} />
                    </div>
                    <div className='bottomcorner corner'>
                        <img src={IMAGE.bottom_corner_icon} />
                    </div>
                </div>
            </div>
          </div>
            <div className='col-lg-6 col-md-6 col-sm-12'>
              <div className='igniting-excellance-left common-content'>
                <h5 className='captionText'>{details?.caption_text}</h5>
                <div dangerouslySetInnerHTML={{__html:details?.description}} />
         

                  
                <div className='progree-btn upper-case'>
                  <NavLink to={`${_url}/contact-us`}>Contact US</NavLink>
                </div>

         


              </div>
            </div>

         

          </div>
      
        </div>


      

        </div>

<div className='container-fluid'>
  <div className='details-div'>
    <div className='row'>
      <div className='col-lg-6'>
           <div className='details-div-left'>
           <h5 className='captionText'>{details?.why_caption}</h5>
           <h3>{details?.why_introduction}</h3>
             <div dangerouslySetInnerHTML={{__html:details?.why_description}} />
           

          {details?.why_reason_list?.map((item, i)=>{
            return (
              <div className='whylist' key={i}>
                <h4>{item?.title}</h4>
                <h6>{item?.description}</h6>
              </div>
            )
          })}



            </div>
      </div>
      <div className='col-lg-6'>
        {details?.why_file_path !== null &&
           <div className='details-div-right'>
           <img  src={URL + details?.why_file_path} />
            </div>
}
      </div>
    </div>
  </div>
</div>


      </div>
        
    }
 


<Footer />

    </div>
  )
}

export default ServiceDetails