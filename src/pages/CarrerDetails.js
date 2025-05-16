import React, { useEffect, useState } from 'react'
import InnnerBanner from '../component/InnnerBanner'
import { IMAGE } from '../utils/Theme'
import { NavLink, useParams } from 'react-router-dom';
import { GetCarrerDetails, GetCarrerExperienceList, GetCarrerInfo, GetQualificationList, URL } from '../utils/ApiConnection';
import Modal from 'react-bootstrap/Modal';
import { toast } from 'react-toastify'
import FormDataApi from '../utils/FormDataApi'
import Loader from '../utils/Loader';
import Footer from '../common/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const CarrerDetails = () => {
  const [info, setinfo] = useState("")
  const [carrerdetails, setcarrerdetails] = useState("")
  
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
const [error, seterror] = useState("")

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

    let {id} = useParams()


 useEffect(()=>{
              getApi()
              window.scrollTo(0, 0);
          },[])
      
      
                  const getApi = async () =>{
                    setloading(true)
                           let response = await GetCarrerInfo()

                           let responsedetails = await GetCarrerDetails(id)
                           setloading(false)
                           if(responsedetails){
                            setcarrerdetails(responsedetails)
                           }
                     
                           let responseexperience = await GetCarrerExperienceList()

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
    
                       
    
                    
                  }


async function SubmitHandle() {
  let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
  if(fname == ''){
    seterror("First name is required")

  } else if(lname == ''){
        seterror("Last name is required")
  } else if(email == ''){
      seterror("Email is required")

  }else if (reg.test(email) === false) {
      seterror("Email should be proper!")

} else if(mobile == ''){
      seterror("Mobile is required")

  } else if(address == ''){
     seterror("Address is required")

  }else if(qualify == ''){
       seterror("Qualification is required")

  } else if(selectedOption == 'experince' && cname == ''){
       seterror("Company name is required")

  } else if(selectedOption == 'experince' && holding == ''){
         seterror("Holding position is required")

  } else if(selectedOption == 'experince' && ldate == ''){
           seterror("Last working date is required")
   
  } else if(selectedOption == 'experince' && leaving == ''){
      seterror("Leaving is required")
  
  }else if(selectedOption == 'experince' && experienceyear == ''){
     seterror("Total experince is required")

  }else if(file == ''){
      seterror("CV is required")

  } else {

    var FormData = require('form-data');
    var data = new FormData();
    data.append('job_id', id);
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
    <>
    <div className='innerpage'>
    {loading && <Loader/>}
      <InnnerBanner image={URL +  info?.banner?.file_path} title="Job Details" />

      <div className='careerDetailsSec'>
        <div className='container'>
          <div className='careerDetailswrap'>
            <h4>{carrerdetails?.job_title}</h4>
            <h6>{carrerdetails?.job_location}</h6> 
            <p className='year-exp'>{carrerdetails?.year_of_experience}+ Years Experience</p>
            <b>Requirements</b>
            <div dangerouslySetInnerHTML={{__html: carrerdetails?.requirements}}></div>
            <b>Responsibilities</b>
            <div dangerouslySetInnerHTML={{__html: carrerdetails?.responsibilities}}></div>
            {/* <p>Quisque dui nulla, elementum eget iaculis id, bibendum nec lectus. Aenean facilisis porta ex, quis volutpat tortor hendrerit in. Integer accumsan sit amet nisl eu faucibus. In pulvinar risus nulla, et ultricies neque interdum ut. Proin fringilla sapien non turpis sodales scelerisque. Fusce tincidunt feugiat velit tempus varius. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent ligula lacus, interdum blandit purus eu, cursus gravida massa. Cras tincidunt fermentum congue. Etiam mattis justo sed quam ultrices, eu tincidunt est tincidunt. Vestibulum elementum dui posuere placerat efficitur. In luctus eu nisi ut mollis.</p>
            <p>Quisque vulputate ultrices ipsum, in vehicula nunc consequat nec. Vivamus cursus erat a lacus pharetra, at tincidunt sapien sodales. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec sollicitudin eros vel quam bibendum, et viverra ex placerat. Duis quis libero mi. Nullam tincidunt arcu magna, quis eleifend lorem consequat at. Sed pellentesque neque in dui convallis volutpat. Phasellus vitae tempus ipsum, nec iaculis sem. Donec porta lacinia felis, nec hendrerit dolor. Vestibulum sodales, metus quis eleifend tempor, mi sem suscipit magna, vel accumsan ipsum nunc quis mi.</p>
            <ul>
              <li>Quisque vulputate ultrices ipsum, in vehicula nunc consequat nec</li>
              <li>Vivamus cursus erat a lacus pharetra, at tincidunt sapien</li>
              <li>Vestibulum hendrerit, arcu a dapibus euismod, nunc arcu venenatis ipsum</li>
              <li>Pellentesque gravida nisi pellentesque tortor aliquam pharetra</li>
            </ul> */}
            <div className='appynowBtnwrap'>
              <div className='opening-list-button'>
              <button className='ThemeBtn' onClick={()=>{
                        setShow(true)
                        setJobId(carrerdetails?.uuid)
                       }}>Apply Now <img src={IMAGE.bent_arrow} alt="" /></button>
                                      </div>
            </div> 
          </div>
        </div>
      </div>
      <Footer />
    </div>
    <Modal  scrollable show={show} onHide={handleClose} style={{ height: "calc(100vh - 40px)" }}
    dialogClassName="modal-30w" size="lg" aria-labelledby="example-custom-modal-styling-title">
    {/* <Modal show={show} onHide={handleClose} size="lg" aria-labelledby="contained-modal-title-vcenter"
      centered> */}
        <Modal.Header closeButton>
          <Modal.Title>Apply Now</Modal.Title>
          <span className='errorMsg'>{error}</span>
        </Modal.Header>
        <Modal.Body>
              <div className='row modal-form'>
                <div className='col-lg-6'>
                  <div className='form-group mb-2'>
                      <label>First Name <span style={{color:'red'}}>*</span></label>
                      <input type='text' className='form-control'
                      value={fname}
                      onChange={(e)=>setfname(e.target.value)}
                      required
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
                      <label>Highest Qualification <span style={{color:'red'}}>*</span></label>
                      <select className='form-control'  value={qualify}
                       onChange={(e)=>setqualify(e.target.value)}>
                        <option>--Select Qualification--</option>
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
                   <label>Experienced</label>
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
        <ToastContainer autoClose={3000} position="top-right" />
    </>
  )
}

export default CarrerDetails