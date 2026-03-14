import React, { useState } from 'react'
import { data, useParams } from 'react-router-dom'

function Mealinfo() {
    const { idMeal } = useParams();
    const [info, setInfo] = useState()
    console.log(idMeal);

    const getinfo = async () => {
        const get = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`)
        const jsondata = await get.json();
        console.log(jsondata.meals[0]);
        setInfo(jsondata.meals[0])
    }
    if (info != "") {
        getinfo()
    }

    return (
        <>
            {!info ? "Data Not Found" :
                <div className='mealInfo'>
                    <img src={info.strMealThumb} alt="" />
                    <div className='info'>
                        <h1>Recipe Detail</h1>
                        <button>{info.strMeal}</button>
                        <h3>Instruction's</h3>
                        <p>{info.strInstructions}</p>
                    </div>
                </div>
            }
        </>
    )
}

export default Mealinfo
