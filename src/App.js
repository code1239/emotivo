import React, { useState, useContext } from 'react'
import { BrowserRouter as Route, Link } from "react-router-dom"
import Food from "./components/Food"

import { UserContext } from './UserContext'

const App = () => {
    const [foods, setFoods] = useState([])
    const [foodName, setFoodName] = useState('')

    const { selectedFoods, setSelectedFoods } = useContext(UserContext)

    const APP_ID = '***'
    const APP_KEY = '***'
    const url = `https://api.edamam.com/search?app_id=${APP_ID}&app_key=${APP_KEY}&q=${foodName}`



    const getData = async () => {
        const response = await fetch(url)
        const data = await response.json()

        setFoods(data.hits)
    }


    const getFoodName = () => {
        let setName = document.getElementById('search_food').value
        setFoodName(setName)
    }


    return (

        <div className="App">


            <header>

                <h1 >Food Search</h1>
                <input onChange={getFoodName} type="text" name="search_food" id="search_food" />
                <div className="button-div">
                    <button onClick={getData} id="search-button">Search</button>
                    <button className="create-menu-button"><Link to='/Menu/' >CREATE MENU</Link> </button>

                </div>

            </header>
            <div className="food-container">
                {
                    foods.length > 0 && foods.map((food) => {
                            
                        return (

                            <Food key={food.recipe.calories} food_img={food.recipe.image} food_name={food.recipe.label} food_calories={food.recipe.calories} />

                        )
                    }
                    )
                }

            </div>

        </div>


    )
}

export default App


