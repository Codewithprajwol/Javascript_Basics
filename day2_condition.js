// to generate the max number from inputs 

const getMaxNumber=(a,b,c)=>{
    let max;
    if(a> b && a>c ){
        max=a;
    }
    else if(b >c){
        max=b;
    }
    else{
        max=c;
    }
    console.log("max number is", max);

}


// getMaxNumber(4,5,2);


// checks the number is positive or not

const checkNumber=(num)=>{
   if(num===0){
    console.log('its zero')
   }else if(String(num).startsWith('-')){
    console.log("its negative")
   }else{
    console.log("its positive")
   }
}

checkNumber(-1)


const checkUnitsAndGetPrice=(unit)=>{
    let price;
    if(unit >0 && unit <=100){
        price=Number(unit)*5;
    }else if (unit >100 && unit <=200) {
        price=100 *5 +(Number(unit) -100)*7;
    }
    else if (unit >201 && unit <=300) {
        price=100 *5 +100*7+(Number(unit)-200)*10;
    }
    else if (unit >301 ) {
        price=100 *5 +100*7+100*10+(Number(unit)-300)*10;
    }
    console.log("the unit price is",price)

}
checkUnitsAndGetPrice(230)


const checkVowelOrConsonant= (char)=>{
 
    if(char=="a" || char=="e" ||char =='i' || char=='o' || char=="u"){
        return 'vowel';
    }
    return 'consonant'
        
}
const result=checkVowelOrConsonant('a')
console.log(result)


// to check leap year
function isLeapYear(year) {
  if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
    return true;
  }
  return false;
}

const test=isLeapYear(2001)
console.log(test)