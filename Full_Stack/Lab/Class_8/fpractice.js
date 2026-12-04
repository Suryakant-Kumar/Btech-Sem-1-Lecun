function cube(n){
    return n**3
}
function isAdult(age = 18){
    let flag = false
    if (age>=18){
        flag = true
    }
    else{
        flag = false
    }
    return flag
}
function BMI(height,weight){
    return (weight/(height*height))
}
function gradecalc(marks){
    let grade = ""
    if (marks >= 90){
        grade = "A";
    }
    else if (marks >= 75){
        grade = "B"; 
    }
    else if (marks >= 50){
        grade = "C"
    }
    else{
        grade = "F"
    }
    return grade
}
function applyDiscount(price,isMember = false){
    if (isMember == true){
        discountedPrice = price - Math.round(price/10)
    }
    else{
        discountedPrice = price 
    }
    
    return discountedPrice
}
function countVowel(word){
    let count = 0;
    const n = word.length;
    const vowels = ['a','e','i','o','u'];
    let i = 0;
    while (i<n){
        if (vowels.includes(word[i])){
            count++;
        }
        i++;
    }
    return count
}
function square(n){
    return n**2

}
function squareAndCube(m,n){
    let sq = square(m)
    let cb = cube(n)
    return `Square : ${sq} and Cube : ${cb}`
}




console.log(squareAndCube(2,2))


// let word = prompt("Enter you word")
// console.log(countVowel(word))
// let price = parseInt(prompt("Enter the price"))
// let isMember = parseInt(prompt("Is Member? 1-> Yes | 0-> No"))
// console.log(applyDiscount(price,isMember))
// let marks = parseInt(prompt("Enter your marks"))
// console.log(`Grade : ${gradecalc(marks)}`)
// console.log(cube(2))
// m = parseFloat(prompt("Enter the height"))
// n = parseInt(prompt("Enter the weight"))
// console.log(isAdult())
// console.log(BMI(m,n))