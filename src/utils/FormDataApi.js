import axios from "axios"

const URL = "https://api-airindiasats.shyamfuture.in/api/v1/"

export default axios.create({
    baseURL:URL,
    headers: { 
       
        'Content-Type': 'multipart/form-data',
        'x-api-key':'Ip2A4a02I1r1I9dE1iSnA0S6aB1tE5WS'
    },
   
})