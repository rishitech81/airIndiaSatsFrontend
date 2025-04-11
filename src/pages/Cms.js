import React from 'react'
import Faq from '../component/Faq'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'

const Cms = () => {


  return (
    <div className='innerpage'>
    <InnnerBanner image={IMAGE.innerbanner} title="Privacy Policy" />
    <div className='about-info career'>


      <div className='container'>
  

      </div>




    </div>

  </div>
  )
}

export default Cms