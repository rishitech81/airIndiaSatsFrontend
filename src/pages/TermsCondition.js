import React, { useEffect, useState } from 'react'
import Faq from '../component/Faq'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { GetPrivacy, GetTerms } from '../utils/ApiConnection'
import Footer from '../common/Footer'

const TermsCondition = () => {

     const [info, setinfo] = useState("")

      useEffect(()=>{
            getApi()
            window.scrollTo(0, 0);
        },[])
    
    
                const getApi = async () =>{
                  
                    
    
                         let responseinfo = await GetTerms()
    
                         if(responseinfo){
                            setinfo(responseinfo)
                      }
                      
                    
                }



  return (
    <div className='innerpage'>
    <InnnerBanner image={IMAGE.innerbanner} title={info?.title} />
    <div className='about-info career'>


      <div className='container'>
        {/* <h3>{info?.title}</h3> */}
      <div dangerouslySetInnerHTML={{__html:info?.content}} />
      

      </div>




    </div>
<Footer />
  </div>
  )
}

export default TermsCondition