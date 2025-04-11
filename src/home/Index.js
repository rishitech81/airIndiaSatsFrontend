import React, { useEffect, useState } from 'react'
import Banner from '../component/Banner'
import AboutPart from '../component/AboutPart'
import TransportSolution from '../component/TransportSolution'
import PopulerServices from '../component/PopulerServices'
import Awards from '../component/Awards'
import AwardCertificate from '../component/AwardCertificate'
import SuccessStory from '../component/SuccessStory'
import AiInformation from '../component/AiInformation'
import JoinVenture from '../component/JoinVenture'
import OurProgress from '../component/OurProgress'
import NewsEvent from '../component/NewsEvent'
import Testimonial from '../component/Testimonial'
import CarrerOpportunity from '../component/CarrerOpportunity'
import HomeContact from '../component/HomeContact'
import ProgressEvent from '../component/ProgressEvent'
import { GetBlogs, GetEvent, GetLanding, GetServices, GetStory } from '../utils/ApiConnection'
import Services from '../component/Services'
import ServiceOne from '../component/ServiceOne'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Loader from '../utils/Loader'
gsap.registerPlugin(ScrollTrigger);



const Index = () => {

  const [HomeData, setHomeData] = useState("")
const [Servicess, setServicess] = useState([])
const [progress, setprogress] = useState("")
const [EventList, setEventList] = useState([])
const [successstory, setsuccessstory] = useState([])
const [loading, setloading] = useState(false)


  useEffect(()=>{
    getHomeBannerApi()
    getApi()
    getprogressApi()
    getSuccessApi()
   
},[])


const getHomeBannerApi = async () =>{

        setloading(true)

         let responsedata =  await GetLanding()
         setloading(false)
         if(responsedata){
          setHomeData(responsedata)
         
         }
 }
     const getApi = async () =>{
         
                  let responsedata =  await GetServices()
         
               
                  if(responsedata){
         
                     setServicess(responsedata?.results)
                  
                  }
          }

          const getprogressApi = async () =>{
          
                let responsedata =  await GetStory()
                 let response = await GetEvent()
                if(responsedata){
                        setprogress(responsedata)
                }
                if(response){
                 setEventList(response)
              }
        }
 
   const getSuccessApi = async () =>{
        
                 let responsedata =  await GetBlogs()
        
              
                 if(responsedata){
        
                        setsuccessstory(responsedata?.results)
               
                 
                 }
         }



  return (
    <>
    {loading && <Loader/>}
       <Banner /> 
       <AboutPart data={HomeData?.sat_offer} />
       <TransportSolution data={HomeData?.transport_solutions
} />
{/* <ServiceOne   /> */}

        <PopulerServices />
        <AwardCertificate data={HomeData?.awards_certificates

} />
        <SuccessStory data1={successstory}  />
        <AiInformation data={HomeData?.business_info} />
        <JoinVenture data={HomeData?.business_info?.
gallery}  />
      
        <ProgressEvent progress={progress} event={EventList} data={HomeData?.
career} />
        {/* <OurProgress /> */}
        {/* <NewsEvent /> */}
        {/* <Testimonial /> */}
        {/* <CarrerOpportunity data={HomeData?.
career
} /> */}
        <HomeContact data={HomeData?.sat_offer}/>
    </>
  )
}

export default Index