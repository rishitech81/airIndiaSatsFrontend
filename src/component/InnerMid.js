import React from 'react'
import { NavLink } from 'react-router-dom'
import { IMAGE } from '../utils/Theme'
import { URL } from '../utils/ApiConnection'

const InnerMid = ({data}) => {
  return (
<>
<div className='join-venture raise-elevetor'>
                      <div className='join-circle'  ></div>
                      <div className='line1'></div>
                      <div className='line2'></div>
                      <div className='container'>
                          <div className='row align-items-center'>
                              <div className='col-lg-12'>
                                  <div className='elevetor-content'>
  
                                      <h2>{data?.middle_content?.heading}</h2>
                                      <p>{data?.middle_content?.description}</p>
                                      <div className='text-center progree-btn upper-case'>
                                          <NavLink to="/contact-us">Contact US</NavLink>
                                      </div>
                                  </div>
  
                              </div>
                          </div>
                      </div>
                  </div>
                    <div className='business-excelence'>
                    <div className='container'>
                        <div className='business-excelence-top'>
                            <img src={IMAGE.radial_two} className='radial' />
                            <h2>{data?.bottom_content?.heading}</h2>
                            <p>{data?.bottom_content?.sub_heading_txt}</p>
                        </div>
                        <div className='row business-excelence-row'>
                            <div className='col-lg-6 col-md-6 col-12'>
                                <div className='business-plan-card'>
                                    <div className='business-plan-card-left'>
                                        <h5>{data?.bottom_content?.list_content?.title}</h5>
                                        <p>{data?.bottom_content?.list_content?.text_1}</p>
                                    </div>
                                    <div className='business-plan-card-right'>
                                        <img src={URL +  data?.bottom_content?.list_content?.file_path} />
                                    </div>
                                </div>
                            </div>
                            <div className='col-lg-6 col-md-6 col-12'>
                            <div className='business-plan-card'>
                                    <div className='business-plan-card-left'>
                                        <h5>{data?.bottom_content?.list_content_1?.title}</h5>
                                        <p>{data?.bottom_content?.list_content_1?.text_1}</p>
                                    </div>
                                    <div className='business-plan-card-right'>
                                        <img src={URL +  data?.bottom_content?.list_content_1?.file_path} />
                                    </div>
                                </div>
                            </div>
                            <div className='col-lg-6 col-md-6 col-12'>
                            <div className='business-plan-card'>
                                    <div className='business-plan-card-left'>
                                        <h5>{data?.bottom_content?.list_content_2?.title}</h5>
                                        <p>{data?.bottom_content?.list_content_2?.text_1}</p>
                                    </div>
                                    <div className='business-plan-card-right'>
                                        <img src={URL +  data?.bottom_content?.list_content_2?.file_path} />
                                    </div>
                                </div>
                            </div>
                            <div className='col-lg-6 col-md-6 col-12'>
                            <div className='business-plan-card'>
                                    <div className='business-plan-card-left'>
                                        <h5>{data?.bottom_content?.list_content_3?.title}</h5>
                                        <p>{data?.bottom_content?.list_content_3?.text_1}</p>
                                    </div>
                                    <div className='business-plan-card-right'>
                                        <img src={URL +  data?.bottom_content?.list_content_3?.file_path} />
                                    </div>
                                </div>
                            </div>
                        </div>



                    </div>
                </div>
</>
  )
}

export default InnerMid