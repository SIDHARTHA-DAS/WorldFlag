import axios from "axios"

const api = axios.create({
  baseURL:"https://restcountries.com/v3.1"
})


export const getCountryData = ()=>{
  return api.get("/all?fields=name,population,region,capital,flags")
}

// https get for the indivisual country name 

export const getCountryInData = (name) =>{
  return api.get(`/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`)
}