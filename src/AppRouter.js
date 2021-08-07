import React, {useState} from 'react'
import {BrowserRouter as Router, Route} from "react-router-dom"
import { UserContext } from './UserContext'
import  Menu  from './pages/Menu'
import App from './App'


const AppRouter = () => {
    const [selectedFoods,setSelectedFoods] = useState([])
    const [jsonArray,setJsonArray] = useState([])
    const [selectedEmotionBefore, setSelectedEmotionBefore] = useState([])
    const [selectedEmotionAfter, setSelectedEmotionAfter] = useState([])
    const [mostMeal, setMostMeal] = useState("")
   
    return (
        <Router>
        <div className="Router">
            
            <header>
              
                
            </header>
             <UserContext.Provider key={selectedFoods.calories} value={{selectedFoods, setSelectedFoods, selectedEmotionBefore, setSelectedEmotionBefore, jsonArray,setJsonArray, selectedEmotionAfter,setSelectedEmotionAfter,
             mostMeal, setMostMeal
            }}>
             <Route path='/' exact component={App} />              
             <Route path='/Menu/'  component={Menu} />
             </UserContext.Provider>
        </div>
         
        
        
         </Router>
    )
}

export default AppRouter
 

