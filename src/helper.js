function generateTicket(n){
    let arr=new Array(n);
    for(let i=0;i<n;i++){
        arr[i]=Math.floor(Math.random()*10);
    }
    return arr;
    
   
    
}

function sum(arr){
    return arr.reduce((sum,curr)=>sum+curr,0);//reduce is a method that takes a callback function and an initial value. The callback function takes two arguments: the accumulator and the current value. The accumulator is the value that is returned by the callback function after each iteration. The current value is the value of the current element in the array. The initial value is the value that is used as the first argument of the callback function in the first iteration. In this case, we are using 0 as the initial value, so the first argument of the callback function will be 0 in the first iteration. The callback function will return the sum of the accumulator and the current value, which will be used as the accumulator for the next iteration. After all iterations are complete, the final value of the accumulator will be returned by the reduce method.

}
export {generateTicket,sum}