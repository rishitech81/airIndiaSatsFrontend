import React, { useEffect, useState } from 'react'
import Faq from '../component/Faq'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { GetCarrerExperienceList, GetCarrerInfo, GetCarrerList, GetQualificationList, URL } from '../utils/ApiConnection'
import Modal from 'react-bootstrap/Modal';
import { toast } from 'react-toastify'
import FormDataApi from '../utils/FormDataApi'
import Loader from '../utils/Loader'
import { _url } from '../utils/Constants'
import Footer from '../common/Footer'

const Carrer = () => {

  
   const [info, setinfo] = useState("")
    const [client, setclient] = useState([])
    const [experience, setexperience] = useState([])
    const [active, setactive] = useState(null)
        const [search, setsearch] = useState("")
        const [wordCount, setWordCount] = useState(0);

        const [show, setShow] = useState(false);
        const [JobId, setJobId] = useState(null)
const [fname, setfname] = useState("")
const [lname, setlname] = useState("")
const [email, setemail] = useState("")
const [mobile, setmobile] = useState("")
const [address, setaddress] = useState("")
const [fcctofcc, setfcctofcc] = useState("")
const [relocate, setrelocate] = useState("")
const [qualify, setqualify] = useState("")
const [institue, setinstitue] = useState("")
const [dcomplete, setdcomplete] = useState("")
const [cname, setcname] = useState("")
const [holding, setholding] = useState("")
const [ldate, setldate] = useState("")
const [leaving, setleaving] = useState("")
const [file, setfile] = useState("")
const [experienceyear, setexperienceyear] = useState("")
const [experienceList, setexperienceList] = useState([])
const [isChecked, setIsChecked] = useState(false);
const [isChecked1, setIsChecked1] = useState(false);
const [selectedOption, setSelectedOption] = useState("experince");
   const [loading, setloading] = useState(false)



const handleCheckboxChange = (event) => {
  setIsChecked(event.target.checked);
};
const handleCheckboxChange1 = (event) => {
  setIsChecked1(event.target.checked);
};



const handleRadioChange = (event) => {
  setSelectedOption(event.target.value);
};





        const handleClose = () => setShow(false);
        const handleShow = () => setShow(true);


      useEffect(()=>{
              getApi()
              window.scrollTo(0, 0);
          },[])
      
      
                  const getApi = async () =>{
                    setloading(true)
                           let response = await GetCarrerInfo()
                           let responseaward = await GetCarrerList('','')
                           let responseexperience = await GetCarrerExperienceList()
                           setloading(false)
                           let qualification = await GetQualificationList()

                           if(qualification){
                            setexperienceList(qualification?.results)
                           }
                           

                        

                           if(responseexperience){
                            const newObject = { name: 'All' };
                            var TempArr = [newObject, ...responseexperience?.results]
                            setactive(TempArr[0])
                            setexperience(TempArr);
                         

                        }
                           
    
                           if(response){
                            setinfo(response)
                        }
    
                        if(responseaward){
                          setclient(responseaward?.results)
                      }
    
                    
                  }

async function CategoryHandle(item) {
  setactive(item)

  if(item?.name == 'All'){
    let responseaward = await GetCarrerList('','')

    if(responseaward){
      setclient(responseaward?.results)
  }
  } else {
    let responseaward = await GetCarrerList('',item?.name)

    if(responseaward){
      setclient(responseaward?.results)
  }
  }



}

const  SearchHandle  = async (value) => {

  setsearch(value);
  const letters = value.match(/[a-zA-Z]/g); 
  setWordCount(letters ? letters.length : 0); 

 setTimeout( async () => {
    if (wordCount === 3) {
      let responseaward = await GetCarrerList(search,active?.name == 'All' ? '' : active?.name)
    if(responseaward){
      setclient(responseaward?.results)
  }
    } else if (wordCount < 3) {
      let responseaward = await GetCarrerList('','')
      if(responseaward){
        setclient(responseaward?.results)
    }
    }
}, 300);



};

async function SubmitHandle() {
  let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
  if(fname == ''){
    toast.error("First name is required")
  } else if(lname == ''){
    toast.error("Last name is required")
  } else if(email == ''){
    toast.error("Email is required")
  }else if (reg.test(email) === false) {
    toast.error('Email should be proper!');
} else if(mobile == ''){
    toast.error("Mobile is required")
  } else if(address == ''){
    toast.error("Address is required")
  }else if(qualify == ''){
    toast.error("Qualification is required")
  } else if(selectedOption == 'experince' && cname == ''){
    toast.error("Company name is required")
  } else if(selectedOption == 'experince' && holding == ''){
    toast.error("Holding position is required")
  } else if(selectedOption == 'experince' && ldate == ''){
    toast.error("Last working date is required")
  } else if(selectedOption == 'experince' && leaving == ''){
    toast.error("Leaving is required")
  }else if(selectedOption == 'experince' && experienceyear == ''){
    toast.error("Total experince is required")
  }else if(file == ''){
    toast.error("CV is required")
  } else {

    var FormData = require('form-data');
    var data = new FormData();
    data.append('job_id', JobId);
    data.append('applicant_name', fname + ' ' + lname);
    data.append('applicant_email', email);
    data.append('applicant_mobile', mobile);
    data.append('applicant_address', address);
    data.append('applicant_details', '');
   data.append('applicant_experience', experienceyear);
    data.append('is_available_face_to_face', isChecked ? 'y' : 'n');
    data.append('is_ready_to_relocate', isChecked1 ? 'y' : 'n');
    data.append('highest_qualifiction',qualify );
    data.append('name_of_institute', institue);
    data.append('date_of_completion', dcomplete);
    data.append('company_name', cname);
    data.append('position_holding', holding);
    data.append('last_working_day', ldate);
    data.append('reason_of_leaving', leaving);
    data.append('file', file);


    try {
      const response = await FormDataApi.post('career/save/application', data)

      if(response){
        setShow(false)
        toast(response?.data?.message)
      }

    } catch(e){}

  }
  
}


const HandleImage = (e) => {
  var file = e.target.files[0];
  
 
  var reader = new FileReader();
  //var url = reader.readAsDataURL(file);
  reader.onloadend = function (e) {
    const fsize = file.size;
    const fileSize = Math.round(fsize / 1024);
    if (fileSize >= 800) {
      toast.error('file size is too large');
    } else {
    setfile(file)
    }
  };
  reader.readAsDataURL(file);
};


  return (
    <div className='innerpage'>
        {loading && <Loader/>}
    <InnnerBanner image={URL +  info?.banner?.file_path} title={info?.banner?.display_text} />
      <div className='about-info career'>


        <div className='container'>
          <div className='row align-items-center'>
            <div className='col-lg-4'>
              <div className='career-left'>
                <ul className='career-left-list'>
                  <li><h6>{info?.about_text?.role?.count} <span>{info?.about_text?.role?.text_name}</span></h6></li>
                  <li><h6>{info?.about_text?.location?.count} <span>{info?.about_text?.location?.text_name}</span></h6></li>
                </ul>
              </div>

            </div>
            <div className='col-lg-8'>
              <div className='common-content career-content'>
                <h3>{info?.about_text?.heading_txt}</h3>
                <p>{info?.about_text?.sub_heading_txt}</p>
                </div>
            </div>
          </div>


          <div className='current-openings common-content'>
            <div className='current-openings-left'>
              <h3>{info?.about_text?.txt_heading_1}</h3>
            </div>
            <div className='current-openings-right'>
              <p>{info?.about_text?.text_1} </p>
              <a href={`mailto:${info?.about_text?.hr_email}`}>{info?.about_text?.hr_email}</a>
            </div>
          </div>

          <div className='openings-tabs-content'>

            <div className='openings-tabs'>
              <ul className='openings-tab-list'>
                {experience?.map((item, i)=>{
                  return (
                  <li className={active == item ? 'active' : ''} key={i}> <button  onClick={()=>CategoryHandle(item)}>{item?.name}</button> </li>
                  )
                })}
            

              </ul>
              <div className="search-container">
                <button className="search-button">
                  <FontAwesomeIcon className="search-icon" icon={faMagnifyingGlass} />
                </button>
                <input type="text" placeholder="Search Career..."
                   value={search}
                   onChange={(e)=>SearchHandle(e.target.value)}
                  className="search-input" />
              </div>
            </div>

            {client?.length > 0 ?
            
          

            <div className="our-openings">
              <div className="row">
                {client?.map((item, i)=>{
                  return (
                    <div className="col-lg-6 col-md-6 col-sm-12 col-12" key={i}>
                    <div className="opening-card">
                      <h5>{item?.job_title}</h5>
                      <ul className='opening-list'>
                        <li>{item?.work_mode}</li>
                        <li>{item?.language_known}</li>
                        <li>{item?.experience_level}</li>

                      </ul>
                       <h6>{item?.job_location}</h6> 
                      <p className='year-exp'>{item?.year_of_experience}+ Years Experience</p>
                      <div className='opening-list-button'>
                        <NavLink className='ThemeBtn' to={`${_url}/carrer-details/${item?.uuid}`}>Job Details <img src={IMAGE.bent_arrow} alt="" /></NavLink>
                       {/* <button className='ThemeBtn' onClick={()=>{
                        setShow(true)
                        setJobId(item?.uuid)
                       }}>Apply Now <img src={IMAGE.bent_arrow} alt="" /></button> */}
                    </div>
                    </div>
  
                  </div>
                  )
                })}
           
              
                
              </div>
            </div>

            :

            <h5>No opening found</h5>

              }


          </div>
        </div>




      </div>
      <Modal show={show} onHide={handleClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Apply Now</Modal.Title>
        </Modal.Header>
        <Modal.Body>
              <div className='row modal-form'>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                      <label>First Name <span style={{color:'red'}}>*</span></label>
                      <input type='text' className='form-control'
                      value={fname}
                      onChange={(e)=>setfname(e.target.value)}
                      />
                  </div>
                </div>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                      <label>Last Name <span style={{color:'red'}}>*</span></label>
                      <input type='text' className='form-control'
                      value={lname}
                      onChange={(e)=>setlname(e.target.value)}
                      />
                  </div>
                </div>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                      <label>Email Address <span style={{color:'red'}}>*</span></label>
                      <input type='email' className='form-control'
                        value={email}
                        onChange={(e)=>setemail(e.target.value)}
                      />
                  </div>
                </div>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                      <label>Mobile Number <span style={{color:'red'}}>*</span></label>
                      <input type='text' className='form-control'
                        value={mobile}
                        onChange={(e)=>setmobile(e.target.value)}
                        onKeyPress={(event) => {
                          if (!/[0-9]/.test(event.key)) {
                            event.preventDefault();
                          }
                        }}
                        maxLength="10"
                      />
                  </div>
                </div>
                <div className='col-lg-12'>
                  <div className='form-group mb-2'>
                      <label>Current Address <span style={{color:'red'}}>*</span></label>
                      <textarea className='form-control'  value={address}
                        onChange={(e)=>setaddress(e.target.value)}></textarea>
                  </div>
                </div>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                    <input type='checkbox' className='me-2'  checked={isChecked}
          onChange={handleCheckboxChange} />
                    <label>Available for Face to Face</label>
                  </div>
                </div>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                    <input type='checkbox' className='me-2' checked={isChecked1}
          onChange={handleCheckboxChange1} />
                    <label>Ready to Relocate</label>
                  </div>
                </div>
                <div className='col-lg-12'>
                  <div className='form-group mb-2'>
                      <h5>Qualification</h5>
                  </div>
                </div>
                <div className='col-lg-12'>
                  <div className='form-group mb-2'>
                      <label>Highest Qualifiction <span style={{color:'red'}}>*</span></label>
                      <select className='form-control'  value={qualify}
                       onChange={(e)=>setqualify(e.target.value)}>
                        <option>--Select--</option>
                        {experienceList?.map((item,i)=>{
                          return  <option key={i} value={item?.value}>{item?.value}</option>
                        })}
                      </select>
                     
                  </div>
                </div>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                      <label>Name of Institute <span style={{color:'red'}}>*</span></label>
                      <input type='text' className='form-control'
                       value={institue}
                       onChange={(e)=>setinstitue(e.target.value)}
                      />
                  </div>
                </div>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                      <label>Date of Completion <span style={{color:'red'}}>*</span></label>
                      <input type='date' className='form-control'
                      value={dcomplete}
                      onChange={(e)=>setdcomplete(e.target.value)}
                      />
                  </div>
                </div>
                <div className='col-lg-12'>
                  <div className='form-group mb-2'>
                      <h5>Most recent Employment</h5>
                  </div>
                </div>
                <div className='col-lg-12'>
                  <div className='form-group mb-2'>
                  <input type='radio' className='me-2' name="experince"  value="experince"
                    checked={selectedOption === "experince"}
                    onChange={handleRadioChange}  />
                   <label>Experince</label>
                   <input type='radio' className='me-2 ms-3' name="experince"  value="fresher"
                    checked={selectedOption === "fresher"}
                    onChange={handleRadioChange}  />
                   <label>Fresher</label>
                  </div>
                </div>
                {selectedOption == 'experince' && 
                <>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                      <label>Company Name <span style={{color:'red'}}>*</span></label>
                      <input type='text' className='form-control'
                       value={cname}
                       onChange={(e)=>setcname(e.target.value)}
                      />
                  </div>
                </div>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                      <label>Position Holding <span style={{color:'red'}}>*</span></label>
                      <input type='text' className='form-control'
                        value={holding}
                        onChange={(e)=>setholding(e.target.value)}
                      />
                  </div>
                </div>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                      <label>Last Working Day<span style={{color:'red'}}>*</span></label>
                      <input type='date' className='form-control'
                        value={ldate}
                        onChange={(e)=>setldate(e.target.value)}
                      />
                  </div>
                </div>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                      <label>Reason of Leaving <span style={{color:'red'}}>*</span></label>
                      <input type='text' className='form-control'
                        value={leaving}
                        onChange={(e)=>setleaving(e.target.value)}
                      />
                  </div>
                </div>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                      <label>Total year of experince(In Years) <span style={{color:'red'}}>*</span></label>
                      <input type='text' className='form-control'
                        value={experienceyear}
                        onChange={(e)=>setexperienceyear(e.target.value)}
                        onKeyPress={(event) => {
                          if (!/[0-9]/.test(event.key)) {
                            event.preventDefault();
                          }
                        }}
                        maxLength="2"
                      />
                  </div>
                </div>
                </>
}
                <div className='col-lg-12'>
                <div class="form-group">
                    <div class="UploadBox">
                      <label> Upload Resume <span style={{color:'red'}}>*</span></label>
                        <input name="resume" type="file" class="form-control"
                      onChange={HandleImage} 
                        accept=".doc,.docx,.pdf"
                        />
                        <p>File size should not exceed 2 MB. (File Type:DOC,PDF)</p>
                    </div>
                </div>
                </div>
                <div className='col-lg-12'>
                  <div className='form-group mb-2 text-center'>
                        <button className='ThemeBtn' onClick={SubmitHandle}>Submit</button>
                  </div>
                </div>
              </div>
        </Modal.Body>
        <Modal.Footer>
         
        </Modal.Footer>
      </Modal>
      <Footer />
    </div>




  )
}

export default Carrer