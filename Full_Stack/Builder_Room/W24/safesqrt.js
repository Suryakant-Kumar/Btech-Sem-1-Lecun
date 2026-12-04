function isPositve(n){
    if (n<0){
        return false
    }
    return true
}
function absoluteValue(n){
    n = Math.abs(n)
    return n
}

function safesq(n){
    isposi = isPositve(n)
    if (isPositve(n)===false){
        n = absoluteValue(n)
    }
    return Math.sqrt(n)
}

console.log(safesq(-100))