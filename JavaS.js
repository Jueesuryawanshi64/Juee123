// Q1 // console.log("hello JavaScript")

// Q2 
// let name = "juee"
// let age = 21
// let city = "pune"
// console.log(name)
// console.log(age)
// console.log(city)

//Q3
// console.warn("this is warning")

//Q4
// console.error("this is error")

//Q5
// let num = [10, 20, 30, 40, 50]
// console.table(num)

//variables
//Q1
// let StudentName = "juee"
// console.log(StudentName)

//Q2
// let age = 21
// console.log(age)

//Q3
// let a = 5
// let b = 7
// let temp 

// temp = a
// a = b
// b = temp
// console.log(a , b)

//Data Types
// let str = "string"
// let num = 12
// let isStudent = true
// let empty = null
// let a
// console.log(typeof a)

// type conversion & coercion
//Q1
// let a = 50
// a = parseInt(a)
// console.log(typeof a)

//Q2
// let a = 100
// a = toString(a)
// console.log( typeof a)

//Q3
// let b = "true"
// b = Boolean(b)
// console.log(typeof b)

//Q4
// console.log("5" + 2)
// console.log("5" - 2)
// console.log(true + 1)

//Q5
// let num = "abc123"
// num = Number(num)
// console.log(num)

//Q6
// let c = "500px"
// c = parseInt(c)
// console.log(c)

// Operators
//Q1
// let a = 10
// let b = 20
// console.log(a+b)

//Q2
// console.log(25 % 4)

//Q3
// let a = 10
// console.log(a ** 2)
// a++;
// a--;
// console.log(a)
// console.log(a)

//Q6
// let x = 30
// x += 20
// console.log(x)

// let p = 15
// let q = 10
// console.log(p > q)
// console.log(p < q)
// console.log(p >= 15)
// console.log(q <= 10)
//Q1
// let a = 5
// let b = 10
// if(a > b){
//     console.log(a +"is greater")
// }
// else{
//     console.log(b +"is greater")
// }

//Q2
// const list = ["juee", 21, 75.50]
// list.push("sakshi")
// // console.log(list.length)

// list.pop()
// console.log(list)
// let user =[
//     {
//         "name": "juee",
//         "id":0
//     },
//     {
//         "name":"sakshi",
//         "id":1
//     }
// ]

// function processUser(name, callback){
//     callback(name)
// }
// function process(obj){
//     for(i=0; i<obj.length;i++){
//         const element = obj[i]
//         console.log(element.name)
//     }
// }
// processUser(user, process)

let user = [
    {
        "id":1,
        "name":"juee",
        "marks":75
    },
    {
        "id":2,
        "name":"sakshi",
        "marks":65
    },
    {
        "id":1,
        "name":"kunal",
        "marks":9
    }
]
function processUser(name, callback){
    callback(name)
}
function mark(users){
    if(users[0].marks>=70){
        console.log(users[0].name)
    }
}
processUser(user, mark)