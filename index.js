// var text = "THE NEW YORKER!";
// var textNew = text.slice(0,-1);
// console.log(text.length);
// for(var i = 0; i < text.length;i++){
//     console.log(text[i]);
// }

//for(var t in text) console.log(text[t]);
//Kopfgesteuerte Schleife
var bedingung = 1;
while(bedingung === 2){
    console.log("Kopf");
    bedingung++;
}

//Fußgesteuerte Schleife
do{
    console.log("Fuß");
    bedingung++;
}while(bedingung === 2);
//Find the sum of all the multiples of 3  or 5  below 1000 .
let sum = 0;
let limit = 1000; 
for(var i = 1; i < limit;i++){
    if( i%5 == 0 || i%3 == 0 ){
        console.log(i);
        sum +=i;
    }
} 

console.log("Summe: "+ sum);



