import React, { useEffect, useState } from 'react'
import Faq from '../component/Faq'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { GetFaqCategoryList, GetFaqList, GetFaqpagewiseList, URL } from '../utils/ApiConnection'
import { Accordion } from 'react-bootstrap'
import Loader from '../utils/Loader'
import Footer from '../common/Footer'

const FaqPage = () => {


     const [faqList, setfaqList] = useState([])
     const [categoryList, setcategoryList] = useState([])
     const [active, setactive] = useState(null)
     const [info, setinfo] = useState("")
       const [loading, setloading] = useState(false)

    useEffect(() => {
        getApi()
        window.scrollTo(0, 0);
    }, [])


    const getApi = async () => {
      setloading(true)
      
        let response = await GetFaqCategoryList()
        setloading(false)
        if(response){
          setcategoryList(response?.results)
          let responseFaq = await GetFaqList(response?.results[0]?.slug_name)
          
          setactive(response?.results[0])
          if(responseFaq){
            setfaqList(responseFaq?.faq_list)
            setinfo(responseFaq)
        }
      }
        
    
        
    }

    async function CategoryHandle(items) {
      setactive(items)
      let responseFaq = await GetFaqList(items?.slug_name)
      if(responseFaq){
        setfaqList(responseFaq?.faq_list)
    }
    }





  return (
    <div className='innerpage'>
          {loading && <Loader/>}
     <InnnerBanner image={URL + info?.banner?.file_path} title={info?.banner?.display_text} />
        <div className='about-info'>
       
    <div className='container'>
    <div className='faq-sec p-0'>
        <h2>{info?.about_text?.heading_txt}</h2>
        <h5>{info?.about_text?.sub_heading_txt}</h5>

        <div className='row'>
          

            <div className='col-lg-3 col-md-4 col-sm-4 col-12'>
                <div className='faq-cate'>
                    <h3>Table of content</h3>
                    <ul>
                      {categoryList?.map((item, i)=>{
                        return (
                          <li key={i}>
                              <button className={active == item ? 'active' : ''} onClick={()=>CategoryHandle(item)}>{item?.category_name}</button>
                         </li>
                        )
                      })}
                      
                        
                    </ul>
                </div>
            </div>
            
     
           
            <div className='col-lg-9 col-md-8 col-sm-8 col-12'>
                <div className='faq-accord'>
                <Accordion defaultActiveKey="0">
                    {faqList?.map((faq, i)=>{
                        return (
                            <Accordion.Item eventKey={i.toString()} key={i}>
                            <Accordion.Header>{faq?.question}</Accordion.Header>
                            <Accordion.Body>
                           <p>{faq?.answer}</p>
                            </Accordion.Body>
                        </Accordion.Item>
                        )
                    })}
                       
                     
                        </Accordion>
                </div>
            </div>
        </div>


    </div>
    </div>



        </div>

       
<Footer />

    </div>
  )
}

export default FaqPage