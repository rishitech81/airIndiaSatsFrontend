import React, { useEffect, useState } from 'react'
import Faq from '../component/Faq'
import { NavLink } from 'react-router-dom'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { GetAboutClients, GetAboutReview, GetAddMoreAbout, URL } from '../utils/ApiConnection'
import { _url } from '../utils/Constants'
import Footer from '../common/Footer'




const WhyAirIndia = () => {

  const [info, setinfo] = useState("")
  const [client, setclient] = useState([])
  const [review, setreview] = useState([])


   useEffect(()=>{
    window.scrollTo(0, 0);
          getApi()
      },[])
  
  
              const getApi = async () =>{
                
                       let response = await GetAddMoreAbout()
                       let responsecliient = await GetAboutClients()
                       let responsereview = await GetAboutReview()

                       
                    
                      if(response){
                        setinfo(response)
                    }

                    if(responsecliient){
                      setclient(responsecliient?.results)
                  }

                  
                  if(responsereview){
                    setreview(responsereview?.results)
                }
              }



  



  return (
    <div className='innerpage'>
      <InnnerBanner image={URL +  info?.banner?.file_path} title={info?.banner?.display_text} />
      <div className='about-info'>

        <div className='container'>
        <div className='igniting-excellance transport-modes'>
          <div className='row '>
            <div className='col-lg-6 col-md-6 col-sm-12'>
              <div className='igniting-excellance-left common-content'>
                <h5>{info?.about_text?.title}</h5>
                <h3>{info?.about_text?.heading_txt} </h3>
                <div dangerouslySetInnerHTML={{__html:info?.about_text?.description}} />
         

                  
                <div className='progree-btn upper-case'>
                  <NavLink to={`${_url}/contact-us`}>Contact US</NavLink>
                </div>

         


              </div>
            </div>

            <div className='col-lg-6 col-md-6 col-sm-12'>
              {/* <div className='igniting-excellance-right'>
              
              <div className='igniting-excellance-right-img'>

              </div>
               
              </div> */}
              <div className='serviceThamWrap'>
                  <div className='serviceTham'>
                      <img className='mainImg' src={URL + info?.about_text?.file_path} />
                      <div className='topcorner corner'>
                          <img src={IMAGE.top_corner_icon} />
                      </div>
                      <div className='bottomcorner corner'>
                          <img src={IMAGE.bottom_corner_icon} />
                      </div>
                  </div>
              </div>
            </div>

          </div>
        </div>

        <div className='our-partners'>
            <img src={IMAGE.partner1} alt="" />
            <img src={IMAGE.partner2} alt="" />
            <img src={IMAGE.partner3} alt="" />
            <img src={IMAGE.partner4} alt="" />
            <img src={IMAGE.partner5} alt="" />
        </div>

        </div>


                <div className='delivery-sustainability'>
              
                    <div className='container'>
                        <div className='row align-items-center'>
                            <div className='col-lg-5'>
                                <div className='sustainability-content'>
                                    <h2>{info?.company_info?.title}</h2>
                                    {/* <div className='star-review-all'>
                                      <div className='star-review'>
                                        <div className='star-review-left'>
                                          <FontAwesomeIcon icon={faStar } className='checked'/>
                                          <FontAwesomeIcon icon={faStar} className='checked'/>
                                          <FontAwesomeIcon icon={faStar}  className='checked'/>
                                          <FontAwesomeIcon icon={faStar} className='checked'/>
                                          <FontAwesomeIcon icon={faStar} />
                                          </div>
                                        <div className='star-review-right'>
                                          <span>{info?.company_info?.rating}.0</span>
                                        </div>
                                      </div>
                                      <p>{info?.company_info?.sub_txt_1}</p>
                                    </div> */}
                                </div>


                            </div>

                            <div className='col-lg-7'>
                              <div className='sustainability-content-right'>
                                <div className='sustainability-content-right-inner'>
                                <h6>{info?.company_info?.trans_mode_data
.label_count}</h6>
                                  <p>{info?.company_info?.trans_mode_data
.label_name}</p>
                                </div>
                                <div className='sustainability-content-right-inner'>
                                <h6>{info?.company_info?.customer_data
.label_count}</h6>
                                <p>{info?.company_info?.customer_data
.label_name}</p>
                                </div>
                                <div className='sustainability-content-right-inner'>
                                  <h6>{info?.company_info?.cer_merit_data.label_count}</h6>
                                  <p>{info?.company_info?.cer_merit_data.label_name}</p>
                                </div>
                                
                              </div>

                            </div>


                        </div>
                    </div>
                </div>

              <div className='business-excelence aisatas'>
                        <div className='business-excelence-top'>
                            <img src={IMAGE.radial_two} className='radial' />
                            <h2>At <span>AISATS</span>,
                           </h2>
                          <h6>{info?.main_content?.sub_heading_txt}</h6>
                        </div>
                        <div className='business-excelence-content-brdr'>
                  
                        <div className='row business-excelence-content'>
                            <div className='col-lg-4 col-md-4 col-12'>
                                <div className='business-excelence-card'>
                                        <h5>{info?.main_content?.list_content?.title}</h5>
                                        <ul className='business-excelence-list'>

                                          <li>{info?.main_content?.list_content?.text_1} </li>
                                            <li>{info?.main_content?.list_content?.text_2}</li>
                                        </ul>

                                    <div className='business-excelence-card-bottom'>
                                        <h5>{info?.main_content?.list_content?.title_1} <span>{info?.main_content?.list_content?.countable_value}</span> 
                                        
                                       </h5>
                                       <p>{info?.main_content?.list_content?.description}</p>
                                    </div>
                                </div>
                            </div>
                            <div className='col-lg-4 col-md-4 col-12'>
                                <div className='business-excelence-card'>
                                <h5>{info?.main_content?.list_content_1?.title}</h5>
                                        <ul className='business-excelence-list'>

                                        <li>{info?.main_content?.list_content_1?.text_1} </li>
                                        <li>{info?.main_content?.list_content_1?.text_2}</li>
                                        </ul>

                                    <div className='business-excelence-card-bottom'>
                                        <h5><span>{info?.main_content?.list_content_1?.countable_value}</span> {info?.main_content?.list_content_1?.title_1} 
                                        
                                       </h5>
                                  
                                       <p>{info?.main_content?.list_content_1?.description}</p>
                                    </div>
                                </div>
                            </div>
                            <div className='col-lg-4 col-md-4 col-12'>
                            <div className='business-excelence-card'>
                                <h5>{info?.main_content?.list_content_2?.title}</h5>
                                        <ul className='business-excelence-list'>

                                        <li>{info?.main_content?.list_content_2?.text_1} </li>
                                        <li>{info?.main_content?.list_content_2?.text_2}</li>
                                        </ul>

                                    <div className='business-excelence-card-bottom'>
                                        <h5><span>{info?.main_content?.list_content_2?.countable_value}</span> {info?.main_content?.list_content_2?.title_1} 
                                        
                                       </h5>
                                  
                                       <p>{info?.main_content?.list_content_2?.description}</p>
                                    </div>
                                </div>
                            </div>
                         
                        </div>

                        </div>

              </div>

              {client?.length > 0 && 
              <div className='client-section'>
              <div className='container'>

                  <h6>Our Clientele</h6>

                  <div className='our-partners our-client'>
                    {client?.map((item, i)=>{
                      return   <img key={i} src={URL + item?.file_path} alt="" />
                    })}
              




                </div>
            </div>
             </div>
}
{review?.length > 0 && 
             <div className='our-review'>
                <div className='container'>

                    <h6>Our Reviews</h6>

                    <div className='row'>
                    
                           {review?.map((item, i)=>{
                                return (
                                  <div className='col-lg-4 col-md-6 col-sm-12' key={i}>
                                    <div className='review-about' >
                                    <p>{item?.client_feedback}</p>
                                        <h5>{item?.client_name}</h5>
                                        <span>{item?.designation}, {item?.company_name}</span>
                                        <img src={IMAGE.qoute}  />
                                </div>
                                </div>
                                )
                        })}
                  
                    </div>

              </div>
             </div>

                      }



{/* 
        <div className='container'>
          <Faq />
        </div> */}

      </div>


<Footer />

    </div>
  )
}

export default WhyAirIndia