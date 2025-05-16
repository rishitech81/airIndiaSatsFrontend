import React, { useEffect, useState } from 'react'
import Faq from '../component/Faq'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { GetPrivacy } from '../utils/ApiConnection'
import Loader from '../utils/Loader'
import Footer from '../common/Footer'

const PrivacyPolicy = () => {

     const [info, setinfo] = useState("")
         const [loading, setloading] = useState(false)

      useEffect(()=>{
        window.scrollTo(0, 0);
            getApi()
        },[])
    
    
                const getApi = async () =>{
                  
                  setloading(true)
    
                         let responseinfo = await GetPrivacy()
                         setloading(false)
                         if(responseinfo){
                            setinfo(responseinfo)
                      }
                      
                    
                }



  return (
    <div className='innerpage'>
           {loading && <Loader/>}
    <InnnerBanner image={IMAGE.innerbanner} title={info?.title} />
    <div className='about-info cmsPage'>


      <div className='container'>
        {/* <h2>{info?.title}</h2> */}
        <div dangerouslySetInnerHTML={{__html:info?.content}} />
      

      </div>




    </div>
<Footer />
  </div>
  )
}

export default PrivacyPolicy