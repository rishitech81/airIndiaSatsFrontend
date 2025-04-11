import React from 'react'
import { IMAGE } from '../utils/Theme'
import { NavLink } from 'react-router-dom'
import { URL } from '../utils/ApiConnection'

const CarrerOpportunity = ({data}) => {


  return (
    <div className='carrer-opor'>
        <div className='container'>
            <div className='row align-items-center'>
                <div className='col-lg-6'>
                <img src={IMAGE.image1}  />
                {/* <img src={URL + data?.file_path} className=' w-100' /> */}
                  
                </div>
                <div className='col-lg-6'>
                    <div className='oportunity-info'>
                            <h3>{data?.title}</h3>
                            <p>{data?.description}</p>
                            <NavLink>Career Opportunities  <img src={IMAGE.Arrow_one} /></NavLink>
                            <ul>

                            <img src={IMAGE.sponsor} className='mt-3' />

                            
                        {/* {data?.certifcates?.map((item, i)=>{
                            return (
                                <li key={i}>
                                <img src={URL + item?.file_path} className='mt-3' />
                            </li>
                            )
                        })
                        } */}
                      
                    </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default CarrerOpportunity