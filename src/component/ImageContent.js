import React from 'react'

const ImageContent = ({data}) => {
  return (
    <div className='common-content'>
        
        <h5>{data?.title}</h5>
        <h3><div dangerouslySetInnerHTML={{__html:data?.heading_txt}} /></h3>
        {/* <h3>{data?.heading_txt}</h3> */}
        <h4>{data?.sub_heading_txt}</h4>
        <p>{data?.content}</p>
    </div>
  )
}

export default ImageContent