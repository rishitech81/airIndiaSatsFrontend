import React, { useEffect, useState } from 'react'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { NavLink, useLocation, useParams } from 'react-router-dom';
import { GetAwardDetails, GetMediaAwards, GetMediaAwardsList, URL } from '../utils/ApiConnection';
import Loader from '../utils/Loader';

const AwardDetails = () => {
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
          let response = await GetMediaAwards()
          let response1 = await GetAwardDetails(id)
          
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
      <InnnerBanner image={URL +  info?.banner?.file_path} title={details?.award_title} />

      <div className='awardDetailsSec'>
        <div className='container'>
          <div className='detailsTham'>
            <img src={URL + details?.award_images?.[0]?.file_path} />
          </div>
          <div className='detailsDec'>
            <div className='common-content'>
            {/* <h3>{details?.award_title}</h3> */}
            </div>
            <div dangerouslySetInnerHTML={{__html:details?.award_description}} />
         
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default AwardDetails