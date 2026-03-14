import React, { useState } from 'react'
import Mealcard from './Mealcard'

function Mainpage() {
    const[data , setData] = useState()
    const[search , setSearch] = useState("")
    const[msg , setMsg] = useState("")

    const handleInput = (event) =>{
        setSearch(event.target.value)
    }
    const myFun= async ()=>{
        if (search == "") {
            setMsg("Please Enter Something")
        }
        else{
            const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
        const jsondata = await get.json();
        // console.log(jsondata.meals);
        setData(jsondata.meals)
        setMsg("")
        }
    }
    console.log(data);
  return (
    <>
    <h1 className='head'>FOOD RECIPE APP</h1>
    <div className="container">
        <div className="searchBar">
            <input type="text" placeholder='Enter Dishe' onChange={handleInput}/>
            <button onClick={myFun}>Search</button>
        </div>
        <h4 className='msg'>{msg}</h4>
        <div>
            <Mealcard detail={data}/>
        </div>
    </div> 
    </>
  )
}

export default Mainpage
