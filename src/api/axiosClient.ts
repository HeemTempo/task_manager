import axios from "axios";



const axiosClient = axios.create({
    baseURL: "https://dummyjson.com",
    headers:{
        "Content-Type":"application/json",
    },
    timeout:5000,
});

axiosClient.interceptors.request.use(
    (config) =>{
        const token=localStorage.getItem("token");
        if (token &&config.headers){
            config.headers.Authorization=`Bearer ${token}`;
        }
        return config;

    },
    (error) => Promise.reject(error)
);


axiosClient.interceptors.response.use(
    (response) =>response,
    (error) =>{
        console.error("API Error",error.response?.data || error.message);
        return Promise.reject(error);
    }
);


export default axiosClient;