import React, { useEffect, useState } from 'react'
import Faq from '../component/Faq'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { GetCredential, GetCredentialList, GetFaqCategoryList, GetFaqList, GetFaqpagewiseList, GetTerms, URL } from '../utils/ApiConnection'

import Loader from '../utils/Loader'
import Footer from '../common/Footer'
import { _url } from '../utils/Constants'
import { Accordion } from 'react-bootstrap'

const Credential = () => {

     const [info, setinfo] = useState("")
     const [details, setdetails] = useState("")

      useEffect(()=>{
            getApi()
            window.scrollTo(0, 0);
        },[])
    
    
                const getApi = async () =>{
                  
                    
    
                         let responseinfo = await GetCredential()
                         let response = await GetCredentialList()
    
                         if(responseinfo){
                            setinfo(responseinfo)
                      }

                      if(response){
                        setdetails(response)
                  }
                      
                    
                }








  return (
    <div className='innerpage'>
    <InnnerBanner image={URL +  info?.banner?.file_path} title={info?.banner?.display_text} />
    <div className='about-info career'>


      <div className='container credential-p'>
            <div className='row'>
                <div className='col-lg-6'>
                     <h1>Certificates</h1>
                     <img src={IMAGE.sponsorone} />
                    <ol className='mt-4'>
                        {details?.certificates?.map((item, i)=>{
                            return (
                                <li key={i}>{item?.
                                    certificate_name}</li>
                            )
                        }) }
                    
                    </ol>
                </div>
                  <div className='col-lg-6'>

        <h1>Policies</h1>
          <Accordion defaultActiveKey="0">
        {details?.credentials?.map((item, i)=>{
               
                        return (
                            <Accordion.Item eventKey={i.toString()} key={i}>
                            <Accordion.Header>{item?.name}</Accordion.Header>
                            <Accordion.Body>
                             <ul>
                        {item?.items?.map((items, index)=>{
                            return (
                                <li key={index}>
                            <a href={URL +  items?.file_path} target='_blank'><img src={IMAGE.pdf} /> {items?.title}</a>
                        </li>
                            )
                        })}
                        
                    </ul>
                            </Accordion.Body>
                        </Accordion.Item>
                        )
                    })}
                        
                 
         </Accordion>
                  </div>
            </div>


        
     
     
      
       
      </div>




    </div>
<Footer />
  </div>
  )
}

export default Credential