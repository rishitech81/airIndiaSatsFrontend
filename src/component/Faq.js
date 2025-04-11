import React, { useEffect, useState } from 'react'
import Accordion from 'react-bootstrap/Accordion';
import { GetFaqCategoryList, GetFaqList } from '../utils/ApiConnection';

const Faq = ({leftSide, item}) => {
  const [info, setinfo] = useState("")

       const getApi = async () => {
     
          
            let response = await GetFaqCategoryList()
         
            if(response){
             
              let responseFaq = await GetFaqList(response?.results[0]?.slug_name)
              
              if(responseFaq){
              
                setinfo(responseFaq)
            }
          }
            
        
            
        }

        useEffect(()=>{
            getApi()
        }, [])



  return (
    <div className='faq-sec'>
         <h2>{info?.about_text?.heading_txt}</h2>
         <h5>{info?.about_text?.sub_heading_txt}</h5>

        <div className='row'>
          

            <div className='col-lg-3' style={{display:leftSide == 'no' ? 'none': 'block'}}>
                <div className='faq-cate'>
                    <h3>Table of content</h3>
                    <ul>
                        <li>
                            <button className='active'>General</button>
                        </li>
                        <li>
                            <button>Services</button>
                        </li>
                    </ul>
                </div>
            </div>
            
     
           
            <div className={leftSide == 'no' ? 'col-lg-12' : 'col-lg-9' }>
                <div className='faq-accord'>
                <Accordion defaultActiveKey="0">
                    {item?.map((faq, i)=>{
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
  )
}

export default Faq