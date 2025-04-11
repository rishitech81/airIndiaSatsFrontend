import React, { useEffect, useState } from 'react'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { NavLink, useParams } from 'react-router-dom'
import { GetServiceDetails, GetServiceList, URL } from '../utils/ApiConnection'
import Faq from '../component/Faq'


const CurrierService = () => {

  let {id} = useParams()

    let _url = ""

    const [serviceList, setserviceList] = useState([])

    useEffect(() => {
        window.scrollTo(0, 0);
        getApi()
    }, [])


    const getApi = async () => {

        let responsedata = await GetServiceDetails(id)
        if (responsedata) {
           console.log("details", responsedata)
        }
    }


    return (
        <div className='innerpage'>
            <InnnerBanner image={IMAGE.innerbanner} title="Courier Services" />
            <div className='commonLayout'>
                <div className='container'>

                    <div className='igniting-excellance '>
                        <div className='row'>
                            <div className='col-lg-6'>
                                <div className=' currier-excelence-left' >
                                    <div className=' currier-excelence-gallery-left'>

                                        <div className=' currier-excelence-gallery-left-box1'>

                                        </div>
                                        <div className=' currier-excelence-gallery-left-box2'>
                                            <img src={IMAGE.quote_left} className='quote_left' alt="" />
                                            <p> Lorem ipsum dolor sit adipiscing elit </p>
                                        </div>

                                    </div>
                                    <div className=' currier-excelence-gallery-right'>
                                        <div className=' currier-excelence-gallery-right-box1'>
                                        </div>
                                        <div className=' currier-excelence-gallery-right-box2'>
                                        </div>
                                    </div>

                                </div>
                            </div>
                            <div className='col-lg-6'>
                                <div className='igniting-excellance-left common-content currier-cntnt'>
                                    <h5>Tailored COurier Strategies</h5>
                                    <h3>Discover our proven strategies designed to
                                        Help you mange your couriers </h3>
                                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                                        incididunt ut labore et dolore magna aliqua.
                                        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
                                        dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
                                        proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>

                                    <div className='best-choice-agency'>
                                        <ul>
                                            <li><img src={IMAGE.check_circle} alt="" />Best Choicing Agency</li>
                                            <li><img src={IMAGE.check_circle} alt="" />More Than Security Services</li>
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

                <div className='currior-layout'>

                </div>


                <div className='container'>
                    <div className='career-choice-cntnt'>
                        <div className='career-choice-cntnt-left'>

                            <h6>Why We're Your Courier Choice</h6>
                            <h2>Find out what makes us the ideal partner</h2>
                        </div>
                        <div className='career-choice-cntnt-right'>

                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                                tempor incididunt ut labore et dolore magna aliqua.</p>
                        </div>
                    </div>

                    <div className='gurantee-card-all'>
                        <div className='row'>
                            <div className='col-lg-4 col-md-6 col-sm-6 col-12'>
                                <div className='gurantee-card border-right'>
                                    <h5>99% Guarantee</h5>
                                    <p>#AISATSDEL is honoured to receive the Best Station award at the Pride of
                                        Ground Handling Awards ceremony held on Nov 28, 2023 in</p>
                                </div>
                            </div>
                            <div className='col-lg-4 col-md-6 col-sm-6 col-12'>
                                <div className='gurantee-card border-right'>
                                    <h5>24hr Support</h5>
                                    <p>#AISATSDEL is honoured to receive the Best Station award at the Pride of
                                        Ground Handling Awards ceremony held on Nov 28, 2023 in</p>
                                </div>
                            </div>
                            <div className='col-lg-4 col-md-6 col-sm-6 col-12'>
                                <div className='gurantee-card'>
                                    <h5>Real-Time Tracking</h5>
                                    <p>#AISATSDEL is honoured to receive the Best Station award at the Pride of
                                        Ground Handling Awards ceremony held on Nov 28, 2023 in</p>
                                </div>
                            </div>
                            <div className='col-lg-4 col-md-6 col-sm-6 col-12'>
                                <div className='gurantee-card border-right'>
                                    <h5>99% Guarantee</h5>
                                    <p>#AISATSDEL is honoured to receive the Best Station award at the Pride of
                                        Ground Handling Awards ceremony held on Nov 28, 2023 in</p>
                                </div>
                            </div>
                            <div className='col-lg-4 col-md-6 col-sm-6 col-12'>
                                <div className='gurantee-card border-right'>
                                    <h5>99% Guarantee</h5>
                                    <p>#AISATSDEL is honoured to receive the Best Station award at the Pride of
                                        Ground Handling Awards ceremony held on Nov 28, 2023 in</p>
                                </div>
                            </div>
                            <div className='col-lg-4 col-md-6 col-sm-6 col-12'>
                                <div className='gurantee-card'>
                                    <h5>99% Guarantee</h5>
                                    <p>#AISATSDEL is honoured to receive the Best Station award at the Pride of
                                        Ground Handling Awards ceremony held on Nov 28, 2023 in</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div className='cyber-threats'>
                    <div className='row align-items-center'>
                        <div className='col-lg-6'>
                            <div className='cyber-threats-right'>

                            </div>
                        </div>
                        <div className='col-lg-6'>
                            <div className='igniting-excellance-left common-content currier-cntnt cyber-threatsleft'>
                                <h5>Proactive Threat Intelligence</h5>
                                <h3>Stay ahead of cyber threats with our advanced threat intelligence services</h3>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua..</p>

                                <div className='cyber-threats-list'>
                                    <ul>
                                        <li>
                                            <h5>Realtime Protection</h5>
                                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                                        </li>
                                        <li className="list-active">
                                            <h5>Realtime Protection</h5>
                                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                                        </li>
                                        <li>
                                            <h5>Realtime Protection</h5>
                                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
                                        </li>
                                    </ul>


                                </div>

                            </div>
                        </div>
                    </div>
                </div>



                <div className='join-venture raise-elevetor career-venture'>
                    <div className='join-circle'  ></div>
                    <div className='line1'></div>
                    <div className='line2'></div>
                    <div className='container'>
                        <div className='row align-items-center'>
                            <div className='col-lg-12'>
                                <div className='elevetor-content'>

                                    <h2>Our Courier Process</h2>
                                    <p>We believe that great design starts with collaboration. Every project we take on follows a process that ensures your goals are met and your brand shines. Here’s how we turn your vision into reality.</p>

                                </div>


                                <div className='career-process'>

                                    <div className='row'>
                                        <div className='col-lg-6'>
                                            <div className='career-process-card'>

                                                <div className='career-process-left'>
                                                    <h3>01</h3>

                                                </div>
                                                <div className='career-process-cntnt'>
                                                    <h6>24hr Support</h6>
                                                    <p>#AISATSDEL is honoured to receive the Best Station award at the Pride of Ground Handling Awards ceremony held on Nov 28, 2023 in</p>
                                                </div>
                                            </div>

                                        </div>
                                        <div className='col-lg-6'>
                                            <div className='career-process-card'>

                                                <div className='career-process-left'>
                                                    <h3>02</h3>

                                                </div>
                                                <div className='career-process-cntnt'>
                                                    <h6>24hr Support</h6>
                                                    <p>#AISATSDEL is honoured to receive the Best Station award at the Pride of Ground Handling Awards ceremony held on Nov 28, 2023 in</p>
                                                </div>
                                            </div>

                                        </div>
                                        <div className='col-lg-6'>
                                            <div className='career-process-card'>

                                                <div className='career-process-left'>
                                                    <h3>03</h3>

                                                </div>
                                                <div className='career-process-cntnt'>
                                                    <h6>24hr Support</h6>
                                                    <p>#AISATSDEL is honoured to receive the Best Station award at the Pride of Ground Handling Awards ceremony held on Nov 28, 2023 in</p>
                                                </div>
                                            </div>

                                        </div>
                                        <div className='col-lg-6'>
                                            <div className='career-process-card'>

                                                <div className='career-process-left'>
                                                    <h3>04</h3>

                                                </div>
                                                <div className='career-process-cntnt'>
                                                    <h6>24hr Support</h6>
                                                    <p>#AISATSDEL is honoured to receive the Best Station award at the Pride of Ground Handling Awards ceremony held on Nov 28, 2023 in</p>
                                                </div>
                                            </div>

                                        </div>
                                        <div className='col-lg-6 '>
                                            <div className='career-process-card brdr-none'>

                                                <div className='career-process-left'>
                                                    <h3>05</h3>

                                                </div>
                                                <div className='career-process-cntnt'>
                                                    <h6>24hr Support</h6>
                                                    <p>#AISATSDEL is honoured to receive the Best Station award at the Pride of Ground Handling Awards ceremony held on Nov 28, 2023 in</p>
                                                </div>
                                            </div>

                                        </div>
                                        <div className='col-lg-6'>
                                            <div className='career-process-card brdr-none'>

                                                <div className='career-process-left'>
                                                    <h3>06</h3>

                                                </div>
                                                <div className='career-process-cntnt'>
                                                    <h6>24hr Support</h6>
                                                    <p>#AISATSDEL is honoured to receive the Best Station award at the Pride of Ground Handling Awards ceremony held on Nov 28, 2023 in</p>
                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>






                <div className='container'>
                    <Faq></Faq>
                </div>


            </div>
        </div>
    )
}

export default CurrierService