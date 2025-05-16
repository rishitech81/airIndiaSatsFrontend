import React from 'react'
import { IMAGE } from '../utils/Theme'
import { NavLink } from 'react-router-dom'
import { URL } from '../utils/ApiConnection'
import { _url } from '../utils/Constants'

const EventCard = ({item}) => {




  return (
    <div className='eventCard'>
        <div className='eventCard-image'>
            <img src={item?.news_images[0]?.file_path == null ? IMAGE.default_img :  URL + item?.news_images[0]?.file_path

} />
        </div>
        <div className='eventCard-info'>
            <h3>{item?.news_title}</h3>
            <p>{item?.news_short_description}</p>
            <NavLink className="ThemeBtn" to={`${_url}/event-details/${item?.slug_name}`}>Read article</NavLink>
        
        </div>
    </div>
  )
}

export default EventCard