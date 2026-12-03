let a=Number(prompt("Enter number : "));
if (a>0){
    console.log("Pos Num");
}
else if (Number.isNaN(a)) {
    console.log("Invalid Input");
}
else if (a<0) {
    console.log("Neg Num")
}
else{
    console.log("Zero")
}
