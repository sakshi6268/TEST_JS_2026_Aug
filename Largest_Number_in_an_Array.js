let arr = [45, 12, 89, 23, 67, 5];

let larg = arr[0];

for (let i = 0; i < arr.length; i++) {

    if (arr[i] > larg) {
        larg = arr[i];
    }
}

console.log(larg);