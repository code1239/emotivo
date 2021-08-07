import React, { useContext, useState, useEffect } from 'react'
import { UserContext } from '../UserContext'
import Food from "../components/Food"
import firebase from '../util/firebase'


const Menu = () => {
    const { selectedFoods, setSelectedFoods, selectedEmotionBefore, setSelectedEmotionBefore, setSelectedEmotionAfter, selectedEmotionAfter, mostMeal, setMostMeal } = useContext(UserContext)

    const [menuItems, setMenuItems] = useState([])
    const [jsonArray, setJsonArray] = useState([])
    const [energicArray, setEnergicArray] = useState([])
    const [happyArray, setHappyArray] = useState([])
    const [calmArray, setCalmArray] = useState([])

    var energicArrayTemp = []
    var happyArrayTemp = []
    var calmArrayTemp = []
    var tempJson = []

    var emotionAfter = ''
    var emotionBefore = ''
    
    useEffect(() => {
        setMenuItems(selectedFoods)

        selectedFoods.map((ele) => {
            console.log(ele)


            const menuRef = firebase.database().ref("Menu")
            
            const menu = {
                label: ele.food_name,
                image: ele.food_img,
                calories: ele.food_calories
            }
            menuRef.push(menu)

        })
         const menuRef = firebase.database().ref('Menu')
        menuRef.on('value', (snapshot) => {
            const menu = snapshot.val()
            
            const menuList = []
            for(let id in menu) {
                menuList.push({id, ...menu[id] })
            }
            
            setMenuItems(menuList)
            
            menuList.map(ele => {
                console.log(ele.image)
            })
        })
        setSelectedFoods([])
    }, [])
    //emotion selection functions

    const selectHappyBefore = () => {
        setSelectedEmotionBefore('HAPPY')
        emotionBefore = 'HAPPY'
        mostHappy()
        showMost()
    }
    const selectCalmBefore = () => {
        setSelectedEmotionBefore('CALM')
        emotionBefore = 'CALM'
        mostCalm()
        showMost()
    }
    const selectEnergicBefore = () => {
        setSelectedEmotionBefore('ENERGIC')
        emotionBefore = 'ENERGIC'
        mostEnergic()
        showMost()
    }

    const showMost = () => { 
        const mostDiv = document.querySelector('.most-meal')
        mostDiv.classList.toggle('closed')
    }
    const selectHappyAfter = () => {
        setSelectedEmotionAfter('HAPPY')
        emotionAfter = 'HAPPY'
        createJSON()



        splitToEmotions()
        showHappy()
        setSelectedFoods([])

        console.log("HAPPYTEMP", happyArrayTemp)
        console.log("TEMPJSON", tempJson)
        console.log("JSONARRAY", jsonArray)
        console.log("HAPPYARRAY", happyArray)
        const mostRef = firebase.database().ref("Most").child("Happy")
        tempJson.map(ele => {
            const todo = {
                name: ele.food_name,
                selectedEmotionAfter: ele.selectedEmotionAfter,
                selectedEmotionBefore: ele.selectedEmotionBefore
            }
            mostRef.push(ele)})

    }
    const selectCalmAfter = () => {
        setSelectedEmotionAfter('CALM')
        emotionAfter = 'CALM'
        createJSON()

        splitToEmotions()
        showCalm()
        setSelectedFoods([])
        console.log("CALMTEMP", calmArrayTemp)
        console.log("TEMPJSON", tempJson)
        console.log("JSONARRAY", jsonArray)
        console.log("CALMARRAY", calmArray)
        const mostRef = firebase.database().ref("Most").child("Calm")
        tempJson.map(ele => {
            const todo = {
                name: ele.food_name,
                selectedEmotionAfter: ele.selectedEmotionAfter,
                selectedEmotionBefore: ele.selectedEmotionBefore
            }
            mostRef.push(ele)})

    }
    const selectEnergicAfter = () => {
        setSelectedEmotionAfter('ENERGIC')
        emotionAfter = 'ENERGIC'
        createJSON()

        splitToEmotions()
        showEnergic()
        setSelectedFoods([])
        console.log("ENERGICTEMP", energicArrayTemp)
        console.log("TEMPJSON", tempJson)
        console.log("JSONARRAY", jsonArray)
        console.log("ENERGICARRAY", energicArray)
        const mostRef = firebase.database().ref("Most").child("Energic")
        tempJson.map(ele => {
            const todo = {
                name: ele.food_name,
                selectedEmotionAfter: ele.selectedEmotionAfter,
                selectedEmotionBefore: ele.selectedEmotionBefore
            }
            mostRef.push(ele)})
    }







    const createJSON = () => {

        if (selectedFoods.length > 0) {


            for (var i = 0; i < selectedFoods.length; i++) {

                tempJson.push({
                    name: `${selectedFoods[i].food_name}`,
                    selectedEmotionBefore: `${emotionBefore}`,
                    selectedEmotionAfter: `${emotionAfter}`

                })

            }

            setJsonArray([...jsonArray, tempJson])



        }


    }




    const showEnergic = () => {
        energicArrayTemp.length > 0 && setEnergicArray([...energicArray, energicArrayTemp])

    }
    const showHappy = () => {
        happyArrayTemp.length > 0 && setHappyArray([...happyArray, happyArrayTemp])


    }
    const showCalm = () => {
        calmArrayTemp.length > 0 && setCalmArray([...calmArray, calmArrayTemp])


    }

    const mostCalm = () => {
        console.log("most calm")
        const calmCountArray = []
        const calmRef = firebase.database().ref('Most').child('Calm')
        const calmFirebase = []
        calmRef.on('value', (snapshot) => {
            const calm = snapshot.val()
            
            
            for(let id in calm) {
                calmFirebase.push({id, ...calm[id] })
            }
            
             for (var i = 0; i < calmFirebase.length; i++) {
                
                calmCountArray.push(calmFirebase[i])
               
           
        }
         
        const counts = {};

        calmCountArray.forEach(function (x) { counts[x.name] = (counts[x.name] || 0) + 1; });
        console.log("COUNTS", counts)
        console.log("CALMCOUNTARRAY", calmCountArray)

        var biggestCount = 0;
        var biggestMeal = '';
        for (const [key, value] of Object.entries(counts)) {
            if (value > biggestCount) {
                biggestCount = value
                biggestMeal = key
            }

        }
        console.log(biggestMeal, biggestCount)
        setMostMeal(biggestMeal)
        console.log("MOSTENERGICMEAL", mostMeal)

        console.log("MENUITEMS", menuItems)
            
        })
       
       
    }

    const mostHappy = () => {
        console.log("most happy")
        const happyCountArray = []
        const happyRef = firebase.database().ref('Most').child('Happy')
        const happyFirebase = []
        happyRef.on('value', (snapshot) => {
            const happy = snapshot.val()
            
            
            for(let id in happy) {
                happyFirebase.push({id, ...happy[id] })
            }
            
            for (var i = 0; i < happyFirebase.length; i++) {
            
                happyCountArray.push(happyFirebase[i])
                
            
        }
        
        const counts = {};

        happyCountArray.forEach(function (x) { counts[x.name] = (counts[x.name] || 0) + 1; });
        console.log("COUNTS", counts)
        console.log("HAPPYCOUNTARRAY", happyCountArray)

        var biggestCount = 0;
        var biggestMeal = '';
        for (const [key, value] of Object.entries(counts)) {
            if (value > biggestCount) {
                biggestCount = value
                biggestMeal = key
            }

        }
        console.log(biggestMeal, biggestCount)
        setMostMeal(biggestMeal)
        console.log("MOSTENERGICMEAL", mostMeal)

        console.log("MENUITEMS", menuItems)
            
        })
           
           

        
    }

    const mostEnergic = () => {
        console.log("most energic")
        const energicCountArray = []
        const energicRef = firebase.database().ref('Most').child('Energic')
        const energicFirebase = []
        energicRef.on('value', (snapshot) => {
            const energic = snapshot.val()
        
            for(let id in energic) {
                energicFirebase.push({id, ...energic[id] })
            }
            
             for (var i = 0; i < energicFirebase.length; i++) {
           
                energicCountArray.push(energicFirebase[i])
               
           
        }
        const counts = {};

        energicCountArray.forEach(function (x) { counts[x.name] = (counts[x.name] || 0) + 1; });
        console.log("COUNTS", counts)
        console.log("ENERGICCOUNTARRAY", energicCountArray)

        var biggestCount = 0;
        var biggestMeal = '';
        for (const [key, value] of Object.entries(counts)) {
            if (value > biggestCount) {
                biggestCount = value
                biggestMeal = key
            }

        }
        console.log(biggestMeal, biggestCount)
        setMostMeal(biggestMeal)
        console.log("MOSTENERGICMEAL", mostMeal)

        console.log("MENUITEMS", menuItems)
        })

       
    }


    const splitToEmotions = () => {
        console.log(tempJson)
        for (var m = 0; m < tempJson.length; m++) {




            if (tempJson[m]['selectedEmotionAfter'] === "HAPPY") {
                happyArrayTemp.push(tempJson[m])
                console.log("HAPPY dasın")
            }
            else if (tempJson[m]['selectedEmotionAfter'] === "ENERGIC") {
                energicArrayTemp.push(tempJson[m])
                console.log("ENERGIC desin")
            }
            else if (tempJson[m]['selectedEmotionAfter'] === "CALM") {
                calmArrayTemp.push(tempJson[m])
                console.log("CALM desin")
            }





            // console.log(jsonArray[i])
        }
    }


    const openMenu = () => {
       
        const menu = document.querySelector('.menu')
        const emotionSelectionMenu = document.querySelector('.emotion-selection-menu')
       const mostDiv = document.querySelector('.most-meal')
        emotionSelectionMenu.classList.add('closed')
         menu.classList.remove('closed')
        mostDiv.classList.add('closed')
       
    }
    



    return (
        <div>
            <div className="emotion-selection-menu">
                

                <h3>HOW DO YOU WANNA FEEL?</h3>
                <div className="emotion-buttons">
                    <button onClick={selectHappyBefore}><i className="fas fa-laugh-beam"></i></button>
                    <button onClick={selectEnergicBefore}><i className="fas fa-grin-stars"></i></button>
                    <button onClick={selectCalmBefore}><i className="fas fa-grin-beam-sweat"></i></button>
                </div>
                
                <div className="selected-emotion-info">
                    <h3 className="selected-emotion-h3"><p>You selected : <span className="selected-emotion-span">{selectedEmotionBefore}</span></p></h3>

                </div>
                <button className="menu-button" onClick={openMenu}>MENU</button>
            </div>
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
            <div className="menu closed">
                <header>
                    <h1>MENU</h1>
                    <h3 className="select-a-food-title">SELECT A FOOD</h3>
                </header>
                <div className="food-container">
                    {
                        menuItems.length > 0 && menuItems.map((selectedFood) => {
                                console.log(selectedFood)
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
                        <button onClick={selectEnergicAfter}><i className="fas fa-grin-stars"></i></button>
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


