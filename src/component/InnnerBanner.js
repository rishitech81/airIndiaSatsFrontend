import React from 'react'


const InnnerBanner = ({image, title}) => {
  return (
    <div className='innerBanner'>
            <img src={image} />
            <h3>{title}</h3>
    </div>
  )
}

export default InnnerBanner