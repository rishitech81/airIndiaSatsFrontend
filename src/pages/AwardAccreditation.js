import React, { useEffect, useState } from 'react'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { NavLink } from 'react-router-dom';
import { GetMediaAwards, GetMediaAwardsList, URL } from '../utils/ApiConnection';
import Loader from '../utils/Loader';
import { _url } from '../utils/Constants';
import Footer from '../common/Footer';

const AwardAccreditation = () => {

  const [info, setinfo] = useState("")
  const [client, setclient] = useState([])
    const [loading, setloading] = useState(false)

   useEffect(()=>{
          getApi()
          window.scrollTo(0, 0);
      },[])
  
  
              const getApi = async () =>{
                setloading(true)
                       let response = await GetMediaAwards()
                       let responseaward = await GetMediaAwardsList()
                       
                       setloading(false)
                       if(response){
                        setinfo(response)
                    }

                    if(responseaward){
                      setclient(responseaward?.results)
                  }

                
              }





  return (
    <div className='innerpage'>
        {loading && <Loader/>}
      <InnnerBanner image={URL +  info?.banner?.file_path} title={info?.banner?.display_text} />
      <div className='about-info award-accreditation'>
        <div className='container'>
          <div className='carfting-unique'>
            <div className='row align-items-center'>
              <div className='col-lg-6 col-md-6 col-12'>
                <div className='award-accreditation-left common-content'>
                  <h3>{info?.about_text?.heading_txt}</h3>
                  <p>{info?.about_text?.sub_heading_txt}</p>

                </div>

              </div>
              <div className='col-lg-6 col-md-6 col-12'>
                <div className='award-accreditation-right '>
                  <div className='award-accreditation-right-first '>
                    <img src={IMAGE.award} alt="" className='award-img' />
                  </div>
                  <div className='award-accreditation-right-second '>
                    <div className='award-accreditation-colors color-grey'>
                      <img src={IMAGE.gray_img} />
                    </div>
                    <div className='award-accreditation-colors color-red'>
                      <img src={IMAGE.light_red_img} />
                    </div>
                    <div className='award-accreditation-colors color-pink'>
                      <img src={IMAGE.pink_img} />
                    </div>
                    <div className='award-accreditation-colors color-maroon'>
                      <img src={IMAGE.deep_red_img} />
                    </div>

                  </div>

                </div>

              </div>
              <div className='col-lg-6'>


              </div>

            </div>
          </div>

          <div className='award-recognition'>
            <h5>Awards & Recognition</h5>

            <div className='row award-recognition-row rowgap'>
              {client?.map((item, i)=>{
                return (
                  <div className='col-lg-6 '>
                  <div className='award-recognition-card'>
                    <div className='award-recognition-card-left'>
  
                      <h6>
                       {item?.award_title}
                      </h6>
                      <div dangerouslySetInnerHTML={{__html:item?.award_description}} />
                     
                      <NavLink className='doubleArwBtn' to={`${_url}/award-details/${item?.slug_name}`}>More Info  <img src={IMAGE.moreInfo_arrow} className='double-arrow' alt="" /></NavLink>
                    
                  
                    </div>
                    <div className='award-recognition-card-right'>
                      <img src={item?.award_images?.[0]?.file_path == null ? IMAGE.default_img :  URL + item?.award_images?.[0]?.file_path} alt="" />
                    </div>
                  </div>
  
  
                </div>
                )
              })}
             
          
            </div>
          </div>


        </div>
      </div>


<Footer />

    </div>
  )
}

export default AwardAccreditation