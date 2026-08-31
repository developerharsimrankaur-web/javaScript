//restraunt 
alert("Well-come to our Reatsraunt")
let name = prompt('Enter your good name :)')
console.log("the customer name:" , name)
let contact= prompt("Enter your conatct number please :)")
console.log("the customer contact is:" , contact)
let confirmation = confirm("The details enter are correct?")
console.log("the details enter:",confirmation)

alert(`alright ${name}!!
    let me show you our Menu `)
let choice
choice=["Vegetarian" , "Non-vegetarian"]
let dine=prompt(`What you want to eat?
    1. ${choice[0]}
    or
    2.${choice[1]}`)
alert(`You choose ${choice[dine - 1]}`)  
let selected = choice[dine - 1]

// doubt here 
alert("okay let me show you choices for your prefernce ")
if (selected =="Vegetarian")
{
    alert("show")
}
