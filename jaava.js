//creating objects
let student={
    name:"Harsimran",
    class:"12th",
    rollno : 23,
    parent_info: {
        fatherName:"Kuldip Singh",
        motherName:"Satvinder Kaur"
    }
}
console.log(student.parent_info.fatherName  )


//amazon product
let glassWaterBottle={
    name:"glassWaterBottle",
    Id:"g234",
    price:399,
    details:"product is made pure fine glass",
    more_info: {
        quantity:"2pieces",
        capacity:"1 liter"

    }

}
console.log(glassWaterBottle)
console.log(glassWaterBottle.more_info.capacity)
console.log(glassWaterBottle.price)

//creating arrays 
let studentSubjects=["Physics","Chemistry","Maths" ]
console.log(studentSubjects[0])
//creating arrays with objects 
let student1={
    name:"Riya Sharma",
    studentId:"r234",
    marksScored:"90/100"

}
let student2={
    name:"Siya Sharma",
    studentId:"S234",
    marksScored:"70/100"

}
let student3={
    name:"Tiya Sharma",
    studentId:"t234",
    marksScored:"80/100"

}
let school=[student1 , student2, student3]
console.log(school)
console.log(school[0].name)

//prompt command {ask user to enter something}
let name = prompt ("what is your name?")
//alert command{displays over the webpage}
alert(name)
let age = prompt("what is your age")
alert(age)
//confirm commant ask you to confirm the thing with ok or cancel
confirm(`are you ${age} years old `)
let title="do you want coffee?"
let default ="something other"

prompt(title , "somthing");