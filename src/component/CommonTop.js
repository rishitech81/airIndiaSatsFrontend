import React from 'react'
import { IMAGE } from '../utils/Theme'
import { URL } from '../utils/ApiConnection'

const CommonTop = ({data}) => {


  return (
    <div className='igniting-excellance mb-5'>
    <div className='row'>
        <div className='col-lg-6 col-md-6 col-sm-12'>
            <div className='igniting-excellance-left common-content'>
                <h3>{data?.heading_txt} <span> {data?.heading_txt_1}</span></h3>
                <p>{data?.description}</p>

                <div className='ignite-achievement'>
                    <ul>
                        <li><h5>{data?.count_data?.label_count}</h5><p>{data?.count_data?.label_name} </p></li>
                        <li><h5>{data?.count_data_1?.label_count}</h5><p>{data?.count_data_1?.label_name} </p></li>
                        <li><h5>{data?.count_data_2?.label_count}</h5><p>{data?.count_data_2?.label_name} </p></li>
                    </ul>

                </div>


            </div>
        </div>

        <div className='col-lg-6 col-md-6 col-sm-12'>
            {/* <div className='igniting-excellance-right'>
            <div className='igniting-excellance-right-img'>

            </div>
            </div> */}
            <div className='serviceThamWrap'>
                <div className='serviceTham'>
                    <img className='mainImg' src={URL +  data?.file_path} />
                    <div className='topcorner corner'>
                        <img src={IMAGE.top_corner_icon} />
                    </div>
                    <div className='bottomcorner corner'>
                        <img src={IMAGE.bottom_corner_icon} />
                    </div>
                </div>
            </div>
        </div>

    </div>
    </div>
  )
}

export default CommonTop