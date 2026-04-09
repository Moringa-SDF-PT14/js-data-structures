const student = {
    dob: "2000-10-05",

    inHostel: false,

    firstName: "Tin",

    lastName: "Foil",

    lastThreeVaccines: ["BCG", "Polio", "Tetanus"],

    speak(){       
        console.log("Hello, my name is ", this.firstName)
    }
}

const course = Object.create(student)
console.log("This is a copied object ", course.firstName)

 // Accessing values in an object
console.log("Student: ", student.lastName  )
console.log("FNAME ", student["firstName"])
console.log("Speak ", student.speak)

student.speak()

// Add values
student["nationality"] = "Kenyan"
console.log("Student: ", student)

// Update values
student["nationality"] = "Tanzanian"
student.firstName = "A Tin"
console.log("Student: ", student)

// Delete values
delete student.firstName
delete student["nationality"]

console.log("Student: ", student)

const keys = Object.keys(student)
const values = Object.values(student)
const entries =  Object.entries(student)

console.log("Keys ", keys)
console.log("Values ", values)
console.log("Entries ", entries)

