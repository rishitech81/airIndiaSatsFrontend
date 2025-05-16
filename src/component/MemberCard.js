import React, { useState } from 'react'
import { IMAGE } from '../utils/Theme'
import { URL } from '../utils/ApiConnection'
import Modal from 'react-bootstrap/Modal';

const MemberCard = ({item}) => {
    const [show, setShow] = useState(false);
    const [items, setitems] = useState("");

        const handleClose = () => setShow(false);
        const handleShow = () => setShow(true);


  return (
    <>
       <div className='memberCard' onClick={()=>{

        setShow(true)
        setitems(item)
        }}>
         <div className='memberCard-image'>
            <img src={URL + item?.file_path} />
        </div>
        <div className='memberCard-info'>
            <h4>{item?.member_name}</h4>
            <span>{item?.designation}</span>
            <div dangerouslySetInnerHTML={{__html:item?.description}} />
            {/* <p>{item?.description}</p> */}
            {/* <ul>
                <li>
                    <a href={item?.facebook_link} target='_blank'>
                        <img src={IMAGE.social_icon}/>
                    </a>
                </li>
                <li>
                    <a href={item?.linkedin_link} target='_blank'>
                        <img src={IMAGE.social_icon1}/>
                    </a>
                </li>
                <li>
                    <a href={item?.twitter_link} target='_blank'>
                        <img src={IMAGE.social_icon2}/>
                    </a>
                </li>
            </ul> */}
        </div>
    </div>
    <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
          size="lg"
      >
        <Modal.Header closeButton>
                <h5>More Details</h5>
        </Modal.Header>
        <Modal.Body>
            <div className='row'>
                <div className='col-lg-4'>
                <img src={URL + items?.file_path} className='w-100' />
                </div>
                <div className='col-lg-8'>
                <h4>{items?.member_name}</h4>
            <span>{items?.designation}</span>
            <div dangerouslySetInnerHTML={{__html:item?.description}} />
       
                </div>
            </div>
      
        </Modal.Body>
   
      </Modal>
    </>
 
  )
}

export default MemberCard