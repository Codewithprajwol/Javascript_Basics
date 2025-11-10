//1. Print numbers from 1 to N 

function printonetoN(num){

    for (let i = 1; i <= num ; i++)
        {
            console.log(i);
        }
}

// printonetoN(5)

// 2. Print Numbers from N to 1 without changing the loop condition of above question

function printNtoOne(num){
    for ( let i=num; i>=1 ;i--){
        console.log(i);
    }

}

// printNtoOne(5)


// 3. Print All Even Numbers from 1 to N

function printEvenToN(num){

    for(let i=1 ; i<=num ; i++){

        if(i % 2 ==0){
            console.log(i)
        }
        
    }
}

// printEvenToN(5)


// Sum of First N Natural Numbers

// function sumOfFirstNNaturalNumbers(num){

//     let sum =0;
//     let number=[];

//     for(let i=1; i<=num ; i++){
//         number[i-1]=i;
//     }

//     sum=number.reduce((firstValue,secondValue)=> firstValue + secondValue , 0);
//     console.log(sum)
    
//     // for (let i=number.length; i>=0; i--){
        
//     // }
//     // console.log(number.map)
// }

// sumOfFirstNNaturalNumbers(5);


//5. Product (Factorial) of N




