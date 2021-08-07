import React, {useState} from 'react'
import {BrowserRouter as Router, Route} from "react-router-dom"
import { UserContext } from './UserContext'
import  Menu  from './pages/Menu'
import App from './App'


const AppRouter = () => {
    const [selectedFoods,setSelectedFoods] = useState([])
    const [jsonArray,setJsonArray] = useState([])
   
    return (
        <Router>
        <div className="Router">
             <UserContext.Provider key={selectedFoods.calories} value={{selectedFoods, setSelectedFoods,  jsonArray,setJsonArray}}>
             <Route path='/' exact component={App} />              
             <Route path='/Menu/'  component={Menu} />
             </UserContext.Provider>
        </div>        
         </Router>
    )
}

export default AppRouter
 

