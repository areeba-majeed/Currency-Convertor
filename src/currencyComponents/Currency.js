// building a new project on currency converter and use of custom HOOks
// we can build our own hooks by js. built-in hooks can also be used in the custom hooks
import {useState,useEffect} from 'react'

function useCurrencyinfo(currency){
    //  for storing the currency data 
    let [data,setData]=useState({})
    //useEffect: using to fetch the api of currency and load the data 
    // it has a dependecy array based on which it cause effects in UI
    useEffect(() => {
  fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
    .then((res) => res.json())
    .then((res) => setData(res[currency]))
,[currency]})
console.log(data);
return data
}
export default useCurrencyinfo
