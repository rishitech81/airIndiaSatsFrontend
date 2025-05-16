import React, { useEffect, useState } from 'react'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { NavLink, useLocation, useParams } from 'react-router-dom';
import { GetAwardDetails, GetEventDetails, GetMediaAwards, GetMediaAwardsList, URL } from '../utils/ApiConnection';
import Loader from '../utils/Loader';
import Footer from '../common/Footer';

const EventDetails = () => {
  const [info, setinfo] = useState("")
    const [details, setdetails] = useState([])
     const [loading, setloading] = useState(false)
const [isdata, setisdata] = useState(false)
    let {id} = useParams()

  


    useEffect(()=>{
      getApi()
      window.scrollTo(0, 0);
    },[])

     const getApi = async () =>{
      setloading(true)         
          let response = await GetMediaAwards()
          let response1 = await GetEventDetails(id)
          
          setloading(false)    

          if(response){
          setinfo(response)
         }

           if (response1?.status == 200) {
                        setdetails(response1?.data)
                        console.log("details", response1)
                      } else if(response1?.status == 404){
                    setisdata(true)
                      }
    
    
                    
                  }

  return (
    <>
    <div className='innerpage'>
    {loading && <Loader/>}
      <InnnerBanner image={URL +  info?.banner?.file_path} title={details?.news_title} />
{isdata ?
      <div className='py-5 text-center my-5'>
      <h3>Data not found</h3>
</div>
      :
      <div className='awardDetailsSec'>
        <div className='container'>
          <div className='detailsTham'>
            <img src={details?.news_images?.[0]?.file_path == null ? IMAGE.default_img  : URL + details?.news_images?.[0]?.file_path} />
          </div>
          <div className='detailsDec'>
            <div className='common-content'>
            {/* <h3>{details?.news_title}</h3> */}
            </div>
            <div dangerouslySetInnerHTML={{__html:details?.news_short_description}} />
         
          </div>
        </div>
      </div>
}
      <Footer />
    </div>
    </>
  )
}

export default EventDetails