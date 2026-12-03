//prime number checker
let num=29;
let isPrime=true;
for(let i=2;i<29;i++){
    if(num%i===0){
        isPrime=false;
        break;
    }
}
if(isPrime){
    console.log(num + "prime Number")
}else{
    console.log(num + "is not a Prime Number");
}
//Armstrong number checker
let num = 153;
let temp = num;
let sum = 0;
let digits = String(num).length;
for (let i = temp; i > 0; i = Math.floor(i / 10)) {
    let digit = i % 10;
    sum = sum + digit ** digits;
}
if (sum === num) {
    console.log(num + " is an Armstrong Number");
} else {
    console.log(num + " is not an Armstrong Number");
}