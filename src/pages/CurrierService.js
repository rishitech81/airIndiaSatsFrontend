import React, { useEffect, useState } from 'react'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { NavLink, useParams } from 'react-router-dom'
import { GetCMSDetails, GetServiceDetails, GetServiceList,GetFaqpagewiseList, URL } from '../utils/ApiConnection'
import Faq from '../component/Faq'
import { _url } from '../utils/Constants'
import Loader from '../utils/Loader'
import Footer from '../common/Footer'


const CurrierService = () => {

  let {id} = useParams()

  const [info, setinfo] = useState("")
  const [details, setdetails] = useState("")
 const [loading, setloading] = useState(false)
 const [faqList, setfaqList] = useState([])
 const [isdata, setisdata] = useState(false)

    useEffect(() => {
        window.scrollTo(0, 0);
        getApi()
    }, [id])


    const getApi = async () => {
        setloading(true)

        let responsedata = await GetCMSDetails(id)
    
        setloading(false)


          if (responsedata?.status == 200) {
                         setdetails(responsedata?.data)
           console.log("details", responsedata)
           let responseFaq = await GetFaqpagewiseList(responsedata?.data?.page_menu)
           if(responseFaq){
            setfaqList(responseFaq?.results)
        }
                      } else if(responsedata?.status == 404){
                         setisdata(true)
                      }

       
    }




    return (
        <div className='innerpage'>
              {loading && <Loader/>}
            <InnnerBanner image={isdata || details?.banner?.file_path == '' ? IMAGE.innerbanner :  URL + details?.banner?.file_path} title={details?.banner?.banner_text} />
            {isdata ?
      <div className='py-5 text-center my-5'>
      <h3>Data not found</h3>
</div>
      :
            <div className='commonLayout'>

                {details?.block_a !== null &&
                <div className='container'>

                    <div className='igniting-excellance '>
                        <div className='row'>
                            <div className='col-lg-6'>
                                <div className=' currier-excelence-left' >
                                    <div className=' currier-excelence-gallery-left'>

                                        <div className=' currier-excelence-gallery-left-box1'>
                                            <img src={URL + details?.block_a?.file_rec} />
                                        </div>
                                        <div className=' currier-excelence-gallery-left-box2'>
                                            <img src={IMAGE.quote_left} className='quote_left' alt="" />
                                            <p> {details?.block_a?.short_quotes} </p>
                                        </div>

                                    </div>
                                    <div className=' currier-excelence-gallery-right'>
                                        <div className=' currier-excelence-gallery-right-box1'>
                                        <img src={URL + details?.block_a?.file_sqa_up} />
                                        </div>
                                        <div className=' currier-excelence-gallery-right-box2'>
                                        <img src={URL + details?.block_a?.file_sqa_dn} />
                                        </div>
                                    </div>

                                </div>
                            </div>
                            <div className='col-lg-6'>
                                <div className='igniting-excellance-left common-content currier-cntnt'>
                                    <h5>{details?.block_a?.caption_text}</h5>
                                    <h3>{details?.block_a?.title} </h3>
                                    <p>{details?.block_a?.description}</p>

                                    <div className='best-choice-agency'>
                                        <ul>
                                            {details?.block_a?.feature_list?.map((item, i)=>{
                                                return  <li><img src={IMAGE.circle_check} alt="" />{item?.title}</li>
                                            })
                                            }
                                           
                                        </ul>

                                    </div>
                                    <div className='upper-case'>
                                        <NavLink className="ThemeBtn " to={`${_url}/contact-us`}>Contact US</NavLink>
                                    </div>

                                </div>
                            </div>



                        </div>
                    </div>

                </div>
}

{details?.block_b !== null &&
                <div className='currior-layout'>
   <img src={URL + details?.block_b?.strip_file} />
                </div>
}
{details?.block_c !== null &&
                <div className='container'>
                    <div className='career-choice-cntnt'>
                        <div className='career-choice-cntnt-left'>

                            <h6>{details?.block_c?.caption_text}</h6>
                            <h2>{details?.block_c?.title}</h2>
                        </div>
                        <div className='career-choice-cntnt-right'>

                            <p>{details?.block_c?.description}</p>
                        </div>
                    </div>

                    <div className='gurantee-card-all'>
                        <div className='row'>
                            {
                                details?.block_c?.feature_list?.map((item, i)=>{
                                    return (
                                        <div className='col-lg-4 col-md-6 col-sm-6 col-12' key={i}>
                                        <div className='gurantee-card border-right'>
                                            <h5>{item?.title}</h5>
                                            <p>{item?.description}</p>
                                        </div>
                                    </div>
                                    )
                                })
                            }
                      
                        </div>
                    </div>

                </div>

}
{details?.block_d !== null &&

                <div className='cyber-threats'>
                    <div className='row align-items-center'>
                        <div className='col-lg-6'>
                            <div className='cyber-threats-right'>
                            <img src={URL + details?.block_d?.file_path}  className="w-100 h-100"/>
                            </div>
                        </div>
                        <div className='col-lg-6'>
                            <div className='igniting-excellance-left common-content currier-cntnt cyber-threatsleft'>
                                <h5>{details?.block_d?.caption_text}</h5>
                                <h3>{details?.block_d?.title}</h3>
                                <p>{details?.block_d?.description}</p>

                                <div className='cyber-threats-list'>
                                    <ul>
                                        {
                                            details?.block_d?.feature_list?.map((item, i)=>{
                                                var _even = i % 2
                                                return (
                                                    <li key={i} className={_even !== 0 ? 'list-active' : ''}>
                                                    <h5>{item?.title}</h5>
                                                    <p>{item?.description}</p>
                                                </li>
                                                )
                                            })
                                        }
                                      
                                    </ul>


                                </div>

                            </div>
                        </div>
                    </div>
                </div>

}
{details?.block_e !== null &&

                <div className='join-venture raise-elevetor career-venture'>
                    <div className='join-circle'  ></div>
                    <div className='line1'></div>
                    <div className='line2'></div>
                    <div className='container'>
                        <div className='row align-items-center'>
                            <div className='col-lg-12'>
                                <div className='elevetor-content'>

                                    <h2>{details?.block_e?.title}</h2>
                                    <p>{details?.block_e?.description}</p>

                                </div>


                                <div className='career-process'>

                                    <div className='row'>
                                        {details?.block_e?.feature_list?.map((item, i)=>{
                                            return (
                                                <div className='col-lg-6' key={i}>
                                                <div className='career-process-card'>
    
                                                    <div className='career-process-left'>
                                                        <h3>0{i + 1}</h3>
    
                                                    </div>
                                                    <div className='career-process-cntnt'>
                                                        <h6>{item?.title}</h6>
                                                        <p>{item?.description}</p>
                                                    </div>
                                                </div>
    
                                            </div>
                                            )
                                        })}
                                       
                                    
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

}



{faqList?.length > 0 && 

                <div className='container'>
                    <Faq leftSide="no" item={faqList}></Faq>
                </div>

}
            </div>

}

            <Footer />
        </div>
    )
}

export default CurrierService