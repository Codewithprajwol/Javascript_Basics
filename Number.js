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


// function Factorial(num){
//     let fact =1;
//     for (let i=1; i<=num; i++){
//         fact= fact *i;
//     }
//     console.log(fact)
// }

// Factorial(5)

//6. sum of all even number upto N

// function sumOfAllEvenNumberUptoN(num){
//     let sum=0;
//     for(let i=1;i <=num; i++){
//         if(i % 2 == 0){
//             sum= sum+i;
//         }
//     }

//     console.log('sum of all even number is ', sum);
// }

// sumOfAllEvenNumberUptoN(10)

//7. Print square of number from 1 to N

// function squareOfNumberFromOnetoN(num){

//     for( let i=1; i<=num; i++){
//         console.log(i*i)
//     }
// }
// squareOfNumberFromOnetoN(5)


// Homework Set

// function divisibleByThreeAndFive(num){

//     for(let i=1; i<=num ;i ++){
//         if(i % 3 ==0  && i% 5 ==0){
//             console.log(i);
//         }
//     }
// }

// divisibleByThreeAndFive(30)


// function sumOfAllOddNumbers(num){
//     let sum =0;
//     for (let i=1 ; i<=num ;i ++){
//         if( i %2 !=0){
//             sum=sum+i;
//         }
//     }
//     console.log('sum of all odd number is',sum)
// }

// sumOfAllOddNumbers(10)


// 4. Print only the numbers that are both even and perfect squares

function evenAndPerfectSquare(startValue, endValue){
    for( let i =startValue; i<=endValue; i++){
        if(i %2 !=0){
            continue;
        }

        for( let j=startValue; j<=endValue; j++){
            if(i==j*j){
                console.log(i);
            }

        }


    }
    

}

evenAndPerfectSquare(1,20)