let str = "world";
let char = "";

for (let i = str.length - 1; i >= 0; i--) {
    char = char + str[i];
}

if (str === char) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}