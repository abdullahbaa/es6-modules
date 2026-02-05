// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import { useEffect, useState } from 'react'
import './App.css'
// import Watch from './assets/Watch/Watch'
import Bottle from './Components/Bottle';
// import hotBottles from './Components/hotBottles';

function App() {

  // const [watches,setWatches] =useState([]);

  // useEffect(()=>{
  //   fetch('Watches.json')
  //   .then(res =>res.json())
  //   .then(data=>setWatches(data))
  // },[])
  // useEffect(()=>{
  //   fetch('https://raw.githubusercontent.com/abdullahbaa/watches.json/refs/heads/main/watch.json')
  //   .then(res =>res.json())
  //   .then(data=>setWatches(data))
  // },[])
  // const [count, setCount] = useState(0)

  // 1-way
  // const watches =
  // [
  //   {id:1, name: 'Apple Watch' , price:200},
  //   {id:2, name: 'Samsung Watch' , price:300},
  //   {id:3, name: 'MI Watch' , price:400},

  // ]
// 2-Way
//   const watches=[
//   {
//     id: 1,
//     brand: "Apple",
//     name: "Apple Watch Series 9",
//     display: "1.9-inch OLED",
//     batteryLife: "18 hours",
//     price: 399,
//     features: ["Heart Rate Monitor", "ECG", "Blood Oxygen", "GPS", "Water Resistant"]
//   },
//   {
//     id: 2,
//     brand: "Samsung",
//     name: "Galaxy Watch 6",
//     display: "1.5-inch AMOLED",
//     batteryLife: "40 hours",
//     price: 349,
//     features: ["Sleep Tracking", "Heart Rate Monitor", "GPS", "Fitness Tracking"]
//   },
//   {
//     id: 3,
//     brand: "Garmin",
//     name: "Venu Sq 2",
//     display: "1.41-inch AMOLED",
//     batteryLife: "11 days",
//     price: 249,
//     features: ["Body Battery", "Stress Tracking", "GPS", "Pulse Ox"]
//   },
//   {
//     id: 4,
//     brand: "Xiaomi",
//     name: "Mi Watch",
//     display: "1.39-inch AMOLED",
//     batteryLife: "16 days",
//     price: 179,
//     features: ["SpO2", "Heart Rate Monitor", "117 Sports Modes", "GPS"]
//   },
//   {
//     id: 5,
//     brand: "Fitbit",
//     name: "Versa 4",
//     display: "1.58-inch AMOLED",
//     batteryLife: "6 days",
//     price: 229,
//     features: ["Sleep Score", "Active Zone Minutes", "GPS", "Heart Rate Monitor"]
//   }
// ];

  return (
    <>
      <div>
        <Bottle></Bottle>
        <hotBottles></hotBottles>
      </div>
      {/* {
        watches.map(watch =><Watch key={watch.id} watch={watch}></Watch>)
      } */}
      </>
  )
}

export default App
