import React, { useEffect, useState } from 'react'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { NavLink, useLocation, useParams } from 'react-router-dom';
import { GetAwardDetails, GetMediaAwards, GetMediaAwardsList, GetSuccessstoryDetails, GetSuccessstoryInfo, URL } from '../utils/ApiConnection';
import Loader from '../utils/Loader';

const SuccessstoryDetails = () => {
  const [info, setinfo] = useState("")
    const [details, setdetails] = useState([])
      const [loading, setloading] = useState(false)

    let {id} = useParams()

  


    useEffect(()=>{
      getApi()
      window.scrollTo(0, 0);
    },[])

     const getApi = async () =>{
      setloading(true)        
          let response = await GetSuccessstoryInfo()
          let response1 = await GetSuccessstoryDetails(id)
          setloading(false)    
          

          if(response){
          setinfo(response)
         }

         if(response1){
          setdetails(response1)
         }
    
    
                    
                  }

  return (
    <>
    <div className='innerpage'>
    {loading && <Loader/>}
      <InnnerBanner image={URL +  info?.banner?.file_path} title={details?.blog_title} />

      <div className='awardDetailsSec'>
        <div className='container'>
          <div className='detailsTham'>
            <img src={URL + details?.blog_images?.[0]?.file_path} />
          </div>
          <div className='detailsDec'>
            <div className='common-content'>
            {/* <h3>{details?.blog_title}</h3> */}
            </div>
            <div dangerouslySetInnerHTML={{__html:details?.blog_description}} />
         
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default SuccessstoryDetails