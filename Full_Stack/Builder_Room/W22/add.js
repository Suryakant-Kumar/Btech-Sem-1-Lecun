function add(a,b){
    return a+b
}
function check(){
    return "done";
    console.log("will this print")
}
function introduce(name,city){
    console.log(`${name} lives in ${city}`)
}
introduce("ajay")
introduce("ajay","pune","india")

function welcome(name="Guest",city = "Delhi"){
    console.log(`${name} lives in ${city}`)
}

welcome()
welcome("Ajay")
welcome(undefined,"Pune")
welcome("Anuj","Pune")


// let result = add(2,4);
// console.log(result);
// console.log(add(2,4)*2);
// console.log(check())