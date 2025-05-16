import React, { useEffect, useState } from 'react'
import Faq from '../component/Faq'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import Form from 'react-bootstrap/Form';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { GetTender, GetTenderCategoryList, GetTenderList, URL } from '../utils/ApiConnection';
import Loader from '../utils/Loader';
import Footer from '../common/Footer';
import moment from 'moment/moment';

const Tenders = () => {

   const [info, setinfo] = useState("")
    const [client, setclient] = useState([])
    const [category, setcategory] = useState([])
    const [cate, setcate] = useState("")
    const [search, setsearch] = useState("")
    const [wordCount, setWordCount] = useState(0);
     const [loading, setloading] = useState(false)

useEffect(()=>{
          getApi()
          window.scrollTo(0, 0);
      },[])
  
  
              const getApi = async () =>{
                setloading(true)
                       let response = await GetTender()
                       let responseaward = await GetTenderList('','')

                       let responsecategory = await GetTenderCategoryList()
                       setloading(false)
                       if(response){
                        setinfo(response)
                    }

                    if(responseaward){
                      setclient(responseaward?.results)
                  }

                  if(responsecategory){
                    setcategory(responsecategory?.results)
                }
              }


async function CategoryHandle(params) {
  let _val = ''
  if(params == ''){
    _val = ''
  } else {
    _val = params
  }
  setcate(params)
  let responseaward = await GetTenderList(_val,'')
  
  if(responseaward){
    setclient(responseaward?.results)
}
}




const  SearchHandle  = async (value) => {

  setsearch(value);
  const letters = value.match(/[a-zA-Z]/g); 
  setWordCount(letters ? letters.length : 0); 

 setTimeout( async () => {
    if (wordCount === 3) {
      let responseaward = await GetTenderList(cate,search)
    if(responseaward){
      setclient(responseaward?.results)
  }
    } else if (wordCount < 3) {
      let responseaward = await GetTenderList(cate,'')
      if(responseaward){
        setclient(responseaward?.results)
    }
    }
}, 300);



};







  return (
    <div className='innerpage'>
          {loading && <Loader/>}
     <InnnerBanner image={URL +  info?.banner?.file_path} title={info?.banner?.display_text} />
      <div className='about-info'>
        <div className='container'>
          <div className='tender-top'>

            <div className='select-category'>
              <Form.Select aria-label="Default select example"
              onChange={(e)=>CategoryHandle(e.target.value)}
              value={cate}
              >
                <option value="">Select Category</option>
                {category?.map((cate, i)=>{
                  return (
                    <option value={cate?.uuid} key={i}>{cate?.name}</option>
                  )
                })}
               
              </Form.Select>
            </div>

            <div className="search-container">
              <button className="search-button">
                <FontAwesomeIcon className="search-icon" icon={faMagnifyingGlass} />
              </button>
              <input type="text" placeholder="Search tender..."
              value={search}
              onChange={(e)=>SearchHandle(e.target.value)}
                className="search-input" />
            </div>


          </div>

          <div className='tender-cards-content'>

            {client?.length > 0 ?
            
          

            client?.map((item, i)=>{
              return (
                <div className='tender-cards' key={i}>

                <div className='tender-cards-top'>
                  <p>{item?.category_name}</p>
                  <span>{item?.tender_status}</span>
                </div>
  
                <h6>{item?.tender_name}</h6>
                <p>{item?.tender_description}</p>
  
                <div className='tender-cards-bottom'>
                  <div className='tender-cards-bottom-left'>
                    <div className='tender-cards-bottom-left-cntnt'>
                      <p>Start Date</p>
                      <span>{moment(item?.start_at).format("DD-MM-YYYY")}</span>
                    </div>
                    <div className='tender-cards-bottom-left-cntnt'>
                      <p>End Date</p>
                      <span>{moment(item?.end_at).format("DD-MM-YYYY")}</span>
                    </div>
                  </div>
                  {item?.corrigendum_tender == 'yes' && 
                  <div className='tender-cards-bottom-left'>
                    <div className='tender-cards-bottom-left-cntnt'>
                      <p>Corrigendum Start Date</p>
                      <span>{moment(item?.corrigendum_start_at).format("DD-MM-YYYY")}</span>
                    </div>
                    <div className='tender-cards-bottom-left-cntnt'>
                      <p>Corrigendum End Date</p>
                      <span>{moment(item?.corrigendum_end_at).format("DD-MM-YYYY")}</span>
                  
                    </div>
                  </div>
            }
                  <div className='tender-cards-bottom-right opening-list-button d-flex'>
                 
                    <a className='ThemeBtn' href={URL +  item?.attachment} download><img src={IMAGE.dwnld_btn} />Tender Attachment</a>
                    {item?.corrigendum_tender == 'yes' && 
                  <a className='ThemeBtn ms-2' href={URL + item?.attachment} download><img src={IMAGE.dwnld_btn} />Corrigendum Attachment</a>
            }
                  </div>
                </div>
              </div>
              )
            })
            :

            <h5>No Tender List</h5>

          }



          </div>


        </div>

      </div>


<Footer />

    </div>
  )
}

export default Tenders