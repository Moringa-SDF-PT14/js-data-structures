// Array Literal
const scores = [ 90, 87, 45, 100, 0 ];
console.log("Student Scores: ", scores)

// Array Constructor
const students = new Array(10);
console.log("Student Names: ", students)

// Array `of` method
const mentors = Array.of("Nancy", "Ian")
console.log("TM names: ", mentors)

// Accessing items in an array
let firstScore = scores[0]
console.log("First Item: ", firstScore)

const nonExistent = mentors[2]
console.log("Non existent mentor", nonExistent)

const emptyStudent = students[5]
console.log("Empty Student", emptyStudent)

// Add items to array
mentors[2] = "Denis Cheruiyot"
console.log("TM names: ", mentors)

mentors[10] = "Betty Bayo"
console.log("TM names: ", mentors)

mentors[-2] = "Hello"
console.log("TM names: ", mentors)

mentors["helloz"] = "Jambo"
console.log("TM names: ", mentors)

// Update/Change Items
mentors[0] = "Nai"
console.log("TM names: ", mentors)

// Delete/Remove Items from Array
scores.splice(2, 2)
console.log("Updated Scores ", scores)

const lastNames = ["Okumu", "Keeru", "Kiarie", "Wanjira"]
console.log("Last names: ", lastNames)

lastNames.pop() // last index
lastNames.shift() // first index

console.log("Last names: ", lastNames)


// Add Items to Array
lastNames.unshift("X", "y", "Z", "A", "b")
console.log("Last names: ", lastNames)

lastNames.push(".....","X", "y", "Z", "A", "b")
console.log("Last names: ", lastNames)


// concatenate/join arrays
const joinedArray = scores.concat(mentors, lastNames)
console.log("Concatenated Arrays: ", joinedArray)

// Find number of items in the array
console.log("Joined Items", joinedArray.length)

// Iterative Methods
const printItem = (value, index) => {
    console.log(`Index: ${index}, has value: ${value}`)
}
// forEach
mentors.forEach(printItem)


const doubleScore = (value, index) => {
    return value * 2
}
// map
const scores_doubled = scores.map(doubleScore)
console.log("Doubled Scores", scores_doubled)


const randoms = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
console.log("Randoms", randoms)
const isEven = (value, index) => {

    const rem = value % 2
    const isValueEven = rem == 0

    return isValueEven

}
// filter
const evenNums = randoms.filter(isEven)
console.log("Even Randoms", evenNums)

// TODO: Use filter as a means of deleting items from an array


const sum = (reduced, value, index) => {
    return reduced + value
}
// reduce
const summedValue = randoms.reduce(sum, 2000)
console.log("Summation", summedValue)
