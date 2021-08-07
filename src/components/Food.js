import React, { useContext } from 'react'
import { UserContext } from '../UserContext'


const Food = ({ food_img, food_name, food_calories }) => {

    const { selectedFoods, setSelectedFoods } = useContext(UserContext)


    const checkIfExists = () => {
        let containFlag = false

        selectedFoods.length > 0 && selectedFoods.map((selectedFood) => {

            if (selectedFood.food_name === `${food_name}`) {
                containFlag = true
            }
            return 0
        })
        return containFlag
    }

    if (selectedFoods.length == 0) {
        const foodElement = document.getElementById(`${food_name}`)

        foodElement && foodElement.classList.remove('selected')

    }

    const addFood = () => {

        const foodElement = document.getElementById(`${food_name}`)

        if (!checkIfExists()) {
            setSelectedFoods([...selectedFoods, { food_name, food_img, food_calories }])

            foodElement.classList.add('selected')
            /* foodElement.style.borderRadius = '50px'
             foodElement.style.opacity = "0.7"
             */
        }
        else {
            foodElement.classList.remove('selected')

            setSelectedFoods(selectedFoods.filter(food => food.food_name !== food_name))
        }

    }


    return (
        <div onClick={addFood} id={`${food_name}`} className='food'>
            <img src={food_img} alt={food_name} />
            <h5 className="food-name">{food_name}</h5>

        </div>
    )


}


export default Food