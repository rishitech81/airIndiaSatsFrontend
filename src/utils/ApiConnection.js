import axios from "axios";

// "homepage": "https://airindiasats.shyamfuture.in/dev/",


// var _URL = 'https://api-airindiasats.shyamfuture.in/api/v1/'
console.log(process.env.REACT_APP_BE_URL);

const _URL = process.env.REACT_APP_BE_URL// 'https://api-airindiasats.shyamfuture.in/dev/api/v1/'


export const URL = _URL//'https://api-airindiasats.shyamfuture.in/dev/api/v1/'


let  headers= { 
    accept: 'application/json',
    'Content-Type': 'application/json',
    'x-api-key':'Ip2A4a02I1r1I9dE1iSnA0S6aB1tE5WS'
    //'Content-Type': 'multipart/form-data',
   // 'Authorization': 'Bearer '+API_Token,
}


export const GetLanding = async () =>{

    try{

        let response = await axios.get(`${_URL}home/landing`, {headers})

        return response?.data

    } catch(error){}
}


export const GetServices = async () =>{

    try{

        let response = await axios.get(`${_URL}home/service`, {headers})

        return response?.data

    } catch(error){}
}

export const GetAwards = async () =>{

    try{

        let response = await axios.get(`${_URL}home/awards`, {headers})

        return response?.data

    } catch(error){}
}

export const GetBlogs = async () =>{

    try{

        let response = await axios.get(`${_URL}home/blog`, {headers})

        return response?.data

    } catch(error){}
}

export const GetStory = async () =>{

    try{

        let response = await axios.get(`${_URL}home/our-story`, {headers})

        return response?.data

    } catch(error){}
}

export const GetEvent = async () =>{

    try{

        let response = await axios.get(`${_URL}home/news-event`, {headers})

        return response?.data

    } catch(error){}
}

export const GetCountry = async () =>{

    try{

        let response = await axios.get(`${_URL}country/list`, {headers})

        return response?.data

    } catch(error){}
}

export const Getpurpose = async () =>{

    try{

        let response = await axios.get(`${_URL}contact-purpose/list`, {headers})

        return response?.data

    } catch(error){}
}

export const postContact = async (payload) =>{

    try{

        let response = await axios.post(`${_URL}contact-us`,payload, {headers})

        return response

    } catch(error){}
}

export const postActivity = async (payload) =>{

    try{

        let response = await axios.post(`${_URL}user-activity`,payload, {headers})

        return response

    } catch(error){}
}



export const GetsiteInfo = async () =>{

    try{

        let response = await axios.get(`${_URL}site-info`, {headers})

        return response?.data

    } catch(error){}
}

export const GetServiceList = async () =>{

    try{

        let response = await axios.get(`${_URL}service/service-list`, {headers})

        return response?.data

    } catch(error){}
}

export const GetAboutus = async () =>{

    try{

        let response = await axios.get(`${_URL}about/about-us`, {headers})

        return response?.data

    } catch(error){}
}

export const GetAboutTeams = async () =>{

    try{

        let response = await axios.get(`${_URL}about/teams`, {headers})

        return response?.data

    } catch(error){}
}

export const GetFaqList = async (body) =>{

    try{

        let response = await axios.get(`${_URL}faq/faq-list?category_name=${body}`, {headers})

        return response?.data

    } catch(error){}
}

export const GetFaqCategoryList = async () =>{

    try{

        let response = await axios.get(`${_URL}faq/category-list`, {headers})

        return response?.data

    } catch(error){}
}

export const GetFaqpagewiseList = async (body) =>{

    try{

        let response = await axios.get(`${_URL}faq/list/page-wise?page_name=${body}`, {headers})

        return response?.data

    } catch(error){}
}

export const GetAddMoreAbout = async () =>{

    try{

        let response = await axios.get(`${_URL}about/more-about-us`, {headers})

        return response?.data

    } catch(error){}
}

export const GetAboutClients = async () =>{

    try{

        let response = await axios.get(`${_URL}about/clients`, {headers})

        return response?.data

    } catch(error){}
}

export const GetAboutReview = async () =>{

    try{

        let response = await axios.get(`${_URL}about/client-reviews`, {headers})

        return response?.data

    } catch(error){}
}


export const GetMediaAwards = async () =>{

    try{

        let response = await axios.get(`${_URL}media/award`, {headers})

        return response?.data

    } catch(error){}
}

export const GetMediaAwardsList = async () =>{

    try{

        let response = await axios.get(`${_URL}media/award/list`, {headers})

        return response?.data

    } catch(error){}
}

export const GetMediaevents = async () =>{

    try{

        let response = await axios.get(`${_URL}media/news-event`, {headers})

        return response?.data

    } catch(error){}
}

export const GetMediaeventsList = async () =>{

    try{

        let response = await axios.get(`${_URL}media/news-event/list`, {headers})

        return response?.data

    } catch(error){}
}

export const GetGallery = async () =>{

    try{

        let response = await axios.get(`${_URL}gallery/info`, {headers})

        return response?.data

    } catch(error){}
}

export const GetGalleryList = async () =>{

    try{

        let response = await axios.get(`${_URL}gallery/list`, {headers})

        return response?.data

    } catch(error){}
}

export const GetClienteleinfo = async () =>{

    try{

        let response = await axios.get(`${_URL}client/clientele/info`, {headers})

        return response?.data

    } catch(error){}
}

export const GetClientele = async () =>{

    try{

        let response = await axios.get(`${_URL}client/clientele`, {headers})

        return response?.data

    } catch(error){}
}

export const GetPrivacy = async () =>{

    try{

        let response = await axios.get(`${_URL}privacy-policies`, {headers})

        return response?.data

    } catch(error){}
}

export const GetTerms = async () =>{

    try{

        let response = await axios.get(`${_URL}terms-conditions`, {headers})

        return response?.data

    } catch(error){}
}


export const GetTender = async () =>{

    try{

        let response = await axios.get(`${_URL}tender/info`, {headers})

        return response?.data

    } catch(error){}
}

export const GetTenderList = async (body, search) =>{

    try{

        let response = await axios.get(`${_URL}tender/list?page=1&limit=100&search_category=${body}&search_text=${search}`, {headers})

        return response?.data

    } catch(error){}
}

export const GetTenderCategoryList = async () =>{

    try{

        let response = await axios.get(`${_URL}tender/category-list`, {headers})

        return response?.data

    } catch(error){}
}

export const GetSuccessstoryInfo = async () =>{

    try{

        let response = await axios.get(`${_URL}success-story/info`, {headers})

        return response?.data

    } catch(error){}
}

export const GetSuccessstoryList = async () =>{

    try{

        let response = await axios.get(`${_URL}success-story/list`, {headers})

        return response?.data

    } catch(error){}
}


export const GetCarrerInfo = async () =>{

    try{

        let response = await axios.get(`${_URL}career/info`, {headers})

        return response?.data

    } catch(error){}
}

export const GetCarrerList = async (search,category) =>{

    try{

        let response = await axios.get(`${_URL}career/list?page=1&limit=100&search_text=${search}&search_category=${category}`, {headers})

        return response?.data

    } catch(error){}
}

export const GetCarrerExperienceList = async () =>{

    try{

        let response = await axios.get(`${_URL}career/experience-list`, {headers})

        return response?.data

    } catch(error){}
}

export const GetContactus= async () =>{

    try{

        let response = await axios.get(`${_URL}contact/details`, {headers})

        return response?.data

    } catch(error){}
}


export const GetservicesInfo = async () =>{

    try{

        let response = await axios.get(`${_URL}service/info`, {headers})

        return response?.data

    } catch(error){}
}


export const GetQualificationList = async () =>{

    try{

        let response = await axios.get(`${_URL}qualification/list`, {headers})

        return response?.data

    } catch(error){}
}

export const GetAwardDetails = async (body) =>{

    try{

        let response = await axios.get(`${_URL}media/award/detail/${body}`, {headers})

        return response

    } catch(error){
         return error?.response
    }
}

export const GetEventDetails = async (body) =>{

    try{

        let response = await axios.get(`${_URL}media/news-event/detail/${body}`, {headers})

        return response

    } catch(error){
          return error?.response
    }
}

export const GetCarrerDetails = async (body) =>{

    try{

        let response = await axios.get(`${_URL}career/detail/${body}`, {headers})

        return response?.data

    } catch(error){}
}

export const GetSuccessstoryDetails = async (body) =>{

    try{

        let response = await axios.get(`${_URL}success-story/detail/${body}`, {headers})

        return response

    } catch(error){
        return error?.response
    }
}


export const GetServiceDetails = async (body) =>{

    try{

        let response = await axios.get(`${_URL}service/detail/${body}`, {headers})

        return response

    } catch(error){
         return error?.response
    }
}

export const GetCMSDetails = async (body) =>{

    try{

        let response = await axios.get(`${_URL}page/${body}`, {headers})

        return response

    } catch(error){
        return error?.response
    }
}

export const GetCredential = async () =>{

    try{

        let response = await axios.get(`${_URL}credentials/info`, {headers})

        return response?.data

    } catch(error){}
}

export const GetCredentialList = async () =>{

    try{

        let response = await axios.get(`${_URL}credentials/list`, {headers})

        return response?.data

    } catch(error){}
}








