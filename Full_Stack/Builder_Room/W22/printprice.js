console.log("Start")
printPrice("Kiwi",2.49);

function printPrice(item,usd){
    console.log(`${item} : ${Math.round(usd*100)}`)
}
printPrice("Honey",6.99);
console.log("End")