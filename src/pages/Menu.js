import React, { useContext, useState, useEffect } from 'react'
import { UserContext } from '../UserContext'
import Food from "../components/Food"
import firebase from '../util/firebase'


const Menu = () => {
    //Context for communicating with menu creation page
    const { selectedFoods, setSelectedFoods } = useContext(UserContext)
    //States
    const [mostMeal, setMostMeal] = useState("")
    const [menuItems, setMenuItems] = useState([])
    const [selectedEmotionAfter, setSelectedEmotionAfter] = useState([])
    const [selectedEmotionBefore, setSelectedEmotionBefore] = useState([])
    //global variables
    var tempJson = []
    var emotionAfter = ''
    //runs once when menu page first loaded
    useEffect(() => {
        //create menu in the database
        const menuRef = firebase.database().ref("Menu")
        selectedFoods.map((ele) => {
            const menu = {
                label: ele.food_name,
                image: ele.food_img,
            }
            menuRef.push(menu)
        })    
        //get menu from the database
        menuRef.on('value', (snapshot) => {
            const menu = snapshot.val()
            const menuList = []
            for(let id in menu) {
                menuList.push({id, ...menu[id] })
            }
            setMenuItems(menuList) 
        })
        setSelectedFoods([])
    }, [])
    
    //calculates the most preferred product when emotion pressed
    const selectHappyBefore = () => {
        setSelectedEmotionBefore('HAPPY')
        mostHappy()
    }

    const selectCalmBefore = () => {   
        setSelectedEmotionBefore('CALM')
        mostCalm()  
    }

    const selectEnergeticBefore = () => {
        setSelectedEmotionBefore('ENERGETIC')
        mostEnergetic()  
    }
    //opens a popup for suggested product
    const showMost = () => { 
        const mostDiv = document.querySelector('.most-meal')
        mostDiv.classList.toggle('closed')
    }

    //adds the product with felt emotion after eating, to the database
    const selectHappyAfter = () => {

        setSelectedEmotionAfter('HAPPY')
        emotionAfter = 'HAPPY'
        createJSON()
        const mostRef = firebase.database().ref("Most").child("Happy")
        tempJson.map(ele =>  mostRef.push(ele))

    }
    
    const selectCalmAfter = () => {

        setSelectedEmotionAfter('CALM')
        emotionAfter = 'CALM'
        createJSON()        
        const mostRef = firebase.database().ref("Most").child("Calm")
        tempJson.map(ele => mostRef.push(ele))

    }

    const selectEnergeticAfter = () => {

        setSelectedEmotionAfter('ENERGETIC')
        emotionAfter = 'ENERGETIC'
        createJSON()        
        const mostRef = firebase.database().ref("Most").child("Energetic")
        tempJson.map(ele => mostRef.push(ele))

    }

    //creates temp. array to compress the data in given JSON format
    const createJSON = () => {
        
        if (selectedFoods.length > 0) { //control state
            for (var i = 0; i < selectedFoods.length; i++) {
                tempJson.push({
                    name: `${selectedFoods[i].food_name}`,
                    selectedEmotionAfter: `${emotionAfter}`
                })
            }
             setSelectedFoods([]) //to create a new session
        }
    }

    //gets the data from the database and calculates the most recommended food with given emotion
    const mostCalm = () => {
        
        const calmRef = firebase.database().ref('Most').child('Calm') 
        const calmFirebase = []
        calmRef.on('value', (snapshot) => {
            const calm = snapshot.val()
            for(let id in calm) {calmFirebase.push({id, ...calm[id] })
        }        
        const counts = {};
        //creates a dict. with food name and number of times it ordered.
        calmFirebase.forEach(function (x) { counts[x.name] = (counts[x.name] || 0) + 1; });
        var biggestCount = 0;
        var biggestMeal = '';
        //finds the highest ordered product with the given emotion
        for (const [key, value] of Object.entries(counts)) {
            if (value > biggestCount) {
                biggestCount = value
                biggestMeal = key
            }
        }
        setMostMeal(biggestMeal)            
        })
        showMost() 
    }

    const mostHappy = () => {
        
        const happyRef = firebase.database().ref('Most').child('Happy')
        const happyFirebase = []
        happyRef.on('value', (snapshot) => {
            const happy = snapshot.val()   
            for(let id in happy) {happyFirebase.push({id, ...happy[id]})      
            }
        const counts = {};
        //creates a dict. with food name and number of times it ordered.
        happyFirebase.forEach(function (x) { counts[x.name] = (counts[x.name] || 0) + 1; });
        var biggestCount = 0;
        var biggestMeal = '';
        //finds the highest ordered product with the given emotion
        for (const [key, value] of Object.entries(counts)) {
            if (value > biggestCount) {
                biggestCount = value
                biggestMeal = key
            }
        }
        setMostMeal(biggestMeal)
        })    
        showMost()      
    }

    const mostEnergetic = () => {
        
        const energeticRef = firebase.database().ref('Most').child('Energetic')
        const energeticFirebase = []
        energeticRef.on('value', (snapshot) => {
            const energetic = snapshot.val()
            for(let id in energetic) {
                energeticFirebase.push({id, ...energetic[id]})
            }       
        const counts = {};
        //creates a dict. with food name and number of times it ordered.
        energeticFirebase.forEach(function (x) { counts[x.name] = (counts[x.name] || 0) + 1; });        
        var biggestCount = 0;
        var biggestMeal = '';
        //finds the highest ordered product with the given emotion
        for (const [key, value] of Object.entries(counts)) {
            if (value > biggestCount) {
                biggestCount = value
                biggestMeal = key
            }
        }
        setMostMeal(biggestMeal)
        })
        showMost()
    }

    //opens the menu when the "MENU" button
    const openMenu = () => {
       
        const menu = document.querySelector('.menu')
        const emotionSelectionMenu = document.querySelector('.emotion-selection-menu')
        emotionSelectionMenu.classList.add('closed')
        menu.classList.remove('closed')

    }

    return (
        <div>
            <div className="emotion-selection-menu">
                <h3>HOW DO YOU WANNA FEEL?</h3>
                <div className="emotion-buttons">
                    <button onClick={selectHappyBefore}><i className="fas fa-laugh-beam"></i></button>
                    <button onClick={selectEnergeticBefore}><i className="fas fa-grin-stars"></i></button>
                    <button onClick={selectCalmBefore}><i className="fas fa-grin-beam-sweat"></i></button>
                </div>
                <div className="selected-emotion-info">
                    <h3 className="selected-emotion-h3"><p>You selected : <span className="selected-emotion-span">{selectedEmotionBefore}</span></p></h3>
                </div>
                <button className="menu-button" onClick={openMenu}>MENU</button>
                <div className="food-container most-meal closed">
                            {
                                menuItems.length > 0 && menuItems.map((selectedFood) => {
                                    if (selectedFood.label === mostMeal) {    
                                        return (
                                            <Food key={selectedFood.id} food_img={selectedFood.image} food_name={selectedFood.label}
                                            />
                                        )
                                    }
                                })
                            }
                            <p className="close-button" onClick={showMost}>Close</p>
                </div>
            </div>
            <div className="menu closed">
                <header>
                    <h1>MENU</h1>
                    <h3 className="select-a-food-title">SELECT A FOOD</h3>
                </header>
                <div className="food-container">
                    {
                        menuItems.length > 0 && menuItems.map((selectedFood) => {      
                            return (
                                <Food key={selectedFood.id} food_img={selectedFood.image} food_name={selectedFood.label}
                                />
                            )
                        })
                    }
                </div>
                <div className="emotion-selection-menu">
                    <h3>HOW DID YOU FEEL?</h3>
                    <div className="emotion-buttons">
                        <button onClick={selectHappyAfter}><i className="fas fa-laugh-beam"></i></button>
                        <button onClick={selectEnergeticAfter}><i className="fas fa-grin-stars"></i></button>
                        <button onClick={selectCalmAfter}><i className="fas fa-grin-beam-sweat"></i></button>
                    </div>
                    <div className="selected-emotion-info">
                        <h3 className="selected-emotion-h3"><p>You selected : <span className="selected-emotion-span">{selectedEmotionAfter}</span></p></h3>
                    </div>
                </div>   
            </div>    
        </div>
    )
}

export default Menu


