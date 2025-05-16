import React, { useEffect, useState } from 'react'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { NavLink } from 'react-router-dom'
import { GetFaqpagewiseList, GetServiceList, GetSuccessstoryInfo, GetSuccessstoryList, URL } from '../utils/ApiConnection'
import Faq from '../component/Faq'
import CommonTop from '../component/CommonTop'
import InnerMid from '../component/InnerMid'
import Loader from '../utils/Loader'
import { _url } from '../utils/Constants'
import Footer from '../common/Footer'


const SuccessStory = () => {
   const [info, setinfo] = useState("")
    const [serviceList, setserviceList] = useState([])
        const [faqList, setfaqList] = useState([])
          const [loading, setloading] = useState(false)


    useEffect(() => {
        window.scrollTo(0, 0);
        getApi()
    }, [])


    const getApi = async () => {
        setloading(true)

        let responseinfo = await GetSuccessstoryInfo()

        if(responseinfo){
            setinfo(responseinfo)
        }

        

        let responsedata = await GetSuccessstoryList()
        setloading(false)
        let responseFaq = await GetFaqpagewiseList('success-stories')
        if (responsedata) {
            setserviceList(responsedata?.results)
        }
        if(responseFaq){
            setfaqList(responseFaq?.results)
        }
    }


    return (
        <div className='innerpage'>
                      {loading && <Loader/>}
            <InnnerBanner image={URL +  info?.banner?.file_path} title={info?.banner?.display_text} />
            <div className='commonLayout successStoryPage'>
                <div className='container'>

                    {/* <CommonTop  data={info?.about_text} /> */}


             


                    
                    {serviceList?.map((item, i)=>{
            return (
                <div className='services-list successStoryPage' key={i}>
                <div className='row'>
                    <div className='col-lg-4 col-md-4 col-sm-12'>
                        <div className='services-list-icon'>
                            <img src={URL + item?.blog_images[0]?.file_path} />
                        </div>
                    </div>
                    <div className='col-lg-7 col-md-7 col-sm-10 col-10'>
                        <div className='services-list-info'>
                            <h3>{item?.blog_title}</h3>
                            <p>{item?.blog_short_description}</p>
                        </div>
                    </div>
                    <div className='col-lg-1 col-md-1 col-sm-2 col-2'>
                        <div className='list-info-icon'>
                          
                          <NavLink to={`${_url}/successstory-details/${item?.slug_name}`}><img src={IMAGE.arrowIcon} /></NavLink>
                        </div>
                    </div>
                </div>
            </div>
            )
                    })}

                </div>

             {/* <InnerMid data={info} /> */}

{/* 
                <div className='container'>      
                  <Faq leftSide="no" item={faqList} /> 
                  </div>     */}


            </div>
            <Footer />
        </div>
    )
}

export default SuccessStory