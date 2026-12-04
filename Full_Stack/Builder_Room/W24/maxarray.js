function maxnum(arr){
    let mx = arr[0];
    let i = 0;
    while (i<arr.length){
        if (mx<arr[i]){
            mx = arr[i]
        }
        i++;
    }
    return mx
}

let arr = [1,223,434,57]
console.log(maxnum(arr))