import React, { useEffect, useState } from 'react'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import ImageContent from '../component/ImageContent'
import EventCard from '../component/EventCard'
import MemberCard from '../component/MemberCard'
import { NavLink } from 'react-router-dom'
import Faq from '../component/Faq'
import { GetAboutTeams, GetAboutus, GetEvent, GetFaqList, GetFaqpagewiseList, URL } from '../utils/ApiConnection'
import Modal from 'react-bootstrap/Modal';
import Loader from '../utils/Loader'


const AboutUs = () => {

       const [info, setinfo] = useState("")
        const [teams, setteams] = useState([])
        const [faqList, setfaqList] = useState([])
          const [loading, setloading] = useState(false)
    
    
    
        useEffect(()=>{
       
            getApi()
            window.scrollTo(0, 0);
        },[])
    
    
                const getApi = async () =>{
                    setloading(true)
                         let response = await GetAboutus()
                     
                         let responseone = await GetAboutTeams()
                         setloading(false)
                         let responseFaq = await GetFaqpagewiseList('about-us')

                        if(response){
                            setinfo(response)
                      }
                      if(responseone){
                        setteams(responseone?.results)
                    }

                    if(responseFaq){
                        setfaqList(responseFaq?.results)
                    }
                }





  return (
    <div className='innerpage'>
            {loading && <Loader/>}
        <InnnerBanner image={URL + info?.banner?.file_path} title={info?.banner?.display_text} />
        <div className='about-info aboutPage'>
            <div className='container'>
                <div className='row align-items-center'>
                    <div className='col-lg-5 col-md-5 col-sm-12'>
                        <div className='image-about'>
                             <img src={URL + info?.about_text?.file_path} className='w-100' />
                        </div>
                    </div>
                    <div className='col-lg-7 col-md-7 col-sm-12'>
                        <ImageContent data={info?.about_text} />
                    </div>
                </div>
                <div className='row profit-part'>
            <div className='col-lg-5 col-md-5 col-sm-12'>
                <h3>{info?.partner
?.display_text}</h3>
            </div>
            <div className='col-lg-7 col-md-7 col-sm-12'>
                    <ul className='partnerImg'>
                        {info?.partner?.list?.map((item, i)=>{
                            return (
                                <li key={i}>
                                     <img src={URL + item?.file_path} />
                                </li>
                            )
                        })}
                    </ul>
            </div>
        </div>

            <div className='business-excelence'>
                  <img src={IMAGE.radial_two} className='radial'   />
                  <h2>{info?.main_content?.heading
}</h2>

                <div className='row'>
                    <div className='col-lg-6'>
                        <div className='business-excelence-left'>
                        <div dangerouslySetInnerHTML={{__html:info?.main_content?.content}} />
                           
                            <ul>
                                {info?.main_content?.list_of_content?.map((item, i)=>{
                                    return (
                                        <li key={i}>
                                    <h5>{item?.title}</h5>
                                    <p>{item?.description}</p>
                                </li>
                                    )
                                })}
                              
                            </ul>
                        </div>
                    </div>
                    <div className='col-lg-6'>
                        <div className='business-excelence-right'>
                                <div className='business-excelence-gallery-left'>
                                    <img src={URL + info?.main_content?.file_path} />
                                </div>
                                <div className='business-excelence-gallery-right'>
                                    <div className='business-excelence-gallery-right-box1'>
                                    <img src={URL + info?.main_content?.file_path_1} />
                                    </div>
                                    <div className='business-excelence-gallery-right-box2'>
                                        <h4>{info?.main_content?.subject}</h4>
                                        <p>{info?.main_content?.description}</p>
                                    </div>
                                </div>
                        </div>


</div>

                </div>


            </div>



            </div>

            <div className='about-event'>
                <div className='container'>
                    <h2>News & Event</h2>
                    <div className='row justify-content-center'>
                        {info?.news
?.map((item, i)=>{
                            return (
                                <div className='col-lg-4 col-md-6 col-sm-12' key={i}>
                                <EventCard item={item} />
                            </div>
                            )
                        })                       
                         }
                      
                      
                    </div>
                </div>
            </div>

    <div className='team-member'>
        <div className='container'>
            <h2>Meet our team members</h2>
            <h5>A global team of passionate experts at your service</h5>
            <div className='row'>
                {teams?.map((item, i)=>{
                    return (
                        <div className='col-lg-3 col-md-4 col-sm-6 col-12' key={i} >
                        <MemberCard item={item} />
                    </div>
                    )
                })}
              
               
            </div>
        </div>
    </div>

    <div className='container'>
        <div className='life-at'>
            <div className='row align-items-center'>
                <div className='col-lg-6 col-md-6 col-sm-12'>
                <div className='lifeat-left'>
                    <h3>Life AT AISATS Noida Cargo Terminal Pvt Ltd</h3>
                    <p>{info?.
career_cta?.content
}</p>
                    <a href={info?.
career_cta?.detail_link} target='_blank'>{info?.
career_cta?.botton_txt}</a>
                    </div>
                </div>
                <div className='col-lg-6 col-md-6 col-sm-12'>
                    <div className='lifeat-right'>
                      
                   
                        <img src={URL + info?.career_cta?.files[0]?.file_path} className='elepseImg' />
                        <img src={URL + info?.career_cta?.files[1]?.file_path} className='elepseImg1' />
                        <img src={URL + info?.career_cta?.files[2]?.file_path} className='elepseImg2' />
                        <img src={URL + info?.career_cta?.files[3]?.file_path} className='elepseImg3' />
                    </div>
                </div>
            </div>
            <img src={IMAGE.ellipse} className='elepseCircle' />
            <div className='cir1'></div>
            <div className='cir2'></div>
            <div className='cir3'></div>
            <div className='cir4'></div>
        </div>
        <Faq leftSide="no" item={faqList} />
    </div>



        </div>

    


    </div>
  )
}

export default AboutUs