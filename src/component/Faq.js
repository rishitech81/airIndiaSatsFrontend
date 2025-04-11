import React from 'react'
import Accordion from 'react-bootstrap/Accordion';

const Faq = ({leftSide, item}) => {



  return (
    <div className='faq-sec'>
        <h2>Any Question? We can help you.</h2>
        <h5>Can’t find an answer? email with enquiry.airindiasats.com</h5>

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