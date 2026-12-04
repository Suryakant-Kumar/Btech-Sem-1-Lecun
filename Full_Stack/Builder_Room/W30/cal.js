let val1 = 0
let val2 = 0
let operator = null
const ans = document.getElementById("answer")
function handleInput1(e){
    val1 = e.target.value
}
function handleInput2(e){
    val2 = e.target.value
}
function select(e){
    operator = e.target.value
}

function show(){
    val1 = Number(val1)
    val2 = Number(val2)
    let res = 0
    if (operator == "+"){
        res = val1 + val2
    }else if(operator == "-"){
        res = val1 - val2
    }else if(operator == "*"){
        res = val1 * val2
    }else if(operator == "/"){
        res = val1 / val2
    }
    ans.innerText = res
}