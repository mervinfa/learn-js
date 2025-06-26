let i = 0
do{
    document.write(i)
    i++
}while(i<=5)

//EXERCISE
for(let i =0;i<=10;i++){
    if(i%3===0){
        document.write('Fizz')
    }else if(i%5===0){
        document.write('Buzz')
    }else if(i%3===0 && i%5===0){
        document.write('FizzBuzz')
    }else{
        document.write(i)
    }
}
