
//looping through arrays 
let fruits = ["banana", "strawberry", "apple", "pineapple"]

for (let i = 0; i <fruits.length; i++){
    console.log(fruits[i])
}

let fruits2 = ["lemon", "tomato", "avocado"]
let j = 0 

while (j<fruits2.length){
    console.log(fruits2[j])
    j++
}

let fruits3 = ["watermelon", "mango", "blueberry"]

fruits3.forEach((fruit)=>{
    console.log(fruit)
})