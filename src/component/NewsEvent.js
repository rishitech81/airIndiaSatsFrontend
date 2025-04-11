import React from 'react'
import { NavLink } from 'react-router-dom'
import { IMAGE } from '../utils/Theme'

const NewsEvent = () => {
  return (
    <div className='events'>
        <div className='container'>
                <div className='row'>
                    <div className='col-lg-6'>
                            <div className='events-lft'>
                                <h3>Air India Sats</h3>
                                <p>At AISATS, we care for our customers and our customers' customer. 
                                    Our clients know when they do business with us, they do business with our 12000+ value creators, 
                                    because, our people are passionate believers of the company's vision, mission and core values.</p>

                                <h5>News & Events</h5>
                                <div className='row'>
                                    <div className='col-lg-4'>
                                        <img src={IMAGE.progress} className='w-100' />
                                    </div>
                                    <div className='col-lg-8'>
                                        <h6>AISATS awarded “Best Innovation Champion Service Provider Award” at Wings India 2024 by Ministry of Civil Aviation</h6>
                                        <NavLink>Learn More</NavLink>
                                    </div>
                                </div>
                            </div>
                    </div>
                    <div className='col-lg-6'>
                        <div className='events-rht'>
                            <ul>
                                <li>
                                    <p>Our clients know when they do business with us, they do business with our 12000+ value creators, because, our people are passionate believers of the company's vision, mission and core values. Our comprehensive gateway services that include Ground handling”</p>
                                        <h5>Dom Scandinaro</h5>
                                        <span>CTO, Reebok</span>
                                        <img src={IMAGE.qoute}  />
                                </li>
                                <li>
                                    <p>Our clients know when they do business with us, they do business with our 12000+ value creators, because, our people are passionate believers of the company's vision, mission and core values. Our comprehensive gateway services that include Ground handling”</p>
                                        <h5>Dom Scandinaro</h5>
                                        <span>CTO, Reebok</span>
                                        <img src={IMAGE.qoute}  />
                                </li>
                                <li>
                                    <p>Our clients know when they do business with us, they do business with our 12000+ value creators, because, </p>
                                        <h5>Dom Scandinaro</h5>
                                        <span>CTO, Reebok</span>
                                        <img src={IMAGE.qoute}  />
                                </li>
                                <li>
                                    <p>Our clients know when they do business with us, they do business with our 12000+ value creators, </p>
                                        <h5>Dom Scandinaro</h5>
                                        <span>CTO, Reebok</span>
                                        <img src={IMAGE.qoute}  />
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                
        </div>
    </div>
  )
}

export default NewsEvent