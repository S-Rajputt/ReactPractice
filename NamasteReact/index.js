// const x = () =>{};
// console.log(x.name);


// function x(){
//     var a=3;
//     function y(){
//         console.log(a)
//     };
//     y();
// };
// x();


// let a=10;
// function outer(){
//     // console.log(a);
//     function inner(){
//         console.log(a);
//     }
//     inner();
// };
// // b();
// // inner();
// outer();

function attachEvent(){
    let count=0;
document.getElementById("incr").addEventListener("click",function counter(){
    console.log("counter called", ++count);
});
document.getElementById("decr").addEventListener("click",function counter(){
    console.log("counter called", --count); 
});
}
attachEvent();

