//restraunt 
alert("Well-come to our Reatsraunt")
let name = prompt('Enter your good name :)')
console.log("the customer name:", name)
let contact = prompt("Enter your conatct number please :)")
console.log("the customer contact is:", contact)
let confirmation = confirm("The details enter are correct?")
console.log("the details enter:", confirmation)

alert(`alright ${name}!!
    let me show you our Menu `)




let choice
choice = ["Vegetarian", "Non-vegetarian"]
let vegChoice, nonVegChoice
vegChoice = ["Pizza", "Sandwich", "Pasta"]
nonVegChoice = ["nonVegPizza", "nonVegSandwich", "nonVegPasta"]






let dine = prompt(`What you want to eat?
    1. ${choice[0]}
    or
    2.${choice[1]}`)
alert(`You choose ${choice[dine - 1]}`)
let selected = choice[dine - 1]
let vegSelection, nonVegSelection, pizzaChoices, sandwichChoices , pastaChoices , nvpizzaChoices , nvsandwichChoices , nvpastaChoices

alert(`okay let me show you choices for your ${selected} prefernce `)

if (selected == "Vegetarian") {
    vegSelection = prompt(`Select your meal
       1. ${vegChoice[0]}
       2.${vegChoice[1]}
       3. ${vegChoice[2]}`);

    vegSelection = vegChoice[vegSelection - 1]

    if (vegSelection == "Pizza") {
        alert("Here are your Pizza choices")
        pizzaChoices = prompt(`Choose your pizza
            1. Margrita veg pizza 
            2. Cheese veg pizza
            3. Capsicum veg pizza
            4. Onion veg pizza`
        )
    }
    else if (vegSelection == "Sandwich") {
        alert("Here are your sandwich choices")
        sandwichChoices = prompt(`Choose your Sandwich
            1.Grilled veg Sandwich
            2.Cheese veg Sandwich
            3.White veg Sandwich`)
    }
    else if (vegSelection == "Pasta") {
        alert(`Here are your Pasta choices`)
        pastaChoices = prompt(`here are your pasta choices
            1.Cheese veg Pasta
            2.Special veg Pasta
            3.Normal veg Pasta`)
    }
}
else {
    nonVegSelection = prompt(`Select your meal
        1. ${nonVegChoice[0]}
        2. ${nonVegChoice[1]}
        3. ${nonVegChoice[2]}`)
    nonVegSelection = nonVegChoice[nonVegSelection - 1]

    if (nonVegSelection == "nonVegPizza") {
        alert("Here are your  NoNveg Pizza choices")
        nvpizzaChoices = prompt(`Choose your pizza
            1. Margrita Nonveg pizza
            2. Cheese Nonveg pizza
            3. Capsicum Nonveg pizza
            4. Onion Nonveg pizza`
        )
    }
    else if (nonVegSelection == "nonVegSandwich") {
        alert("Here are your non veg sandwich choices")
        nvsandwichChoices = prompt(`Choose your Sandwich
            1.Grilled Nonveg Sandwich
            2.Cheese Nonveg Sandwich
            3.White Nonveg Sandwich`)
    }
    else if (nonVegSelection == "nonVegPasta") {
        alert(`Here are your non veg Pasta choices`)
        nvpastaChoices = prompt(`here are your pizza choices
            1.Cheese Nonveg Pasta
            2.Special Nonveg Pasta
            3.Normal Nonveg Pasta`)
    }
   

}
alert("kindly inform us the quantity")
let quantity , selectedQuantity

selectedQuantity = prompt(`Enter the amount`)
alert(`your order will be ready soon`)
