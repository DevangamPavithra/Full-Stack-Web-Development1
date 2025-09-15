//print
console.log("Hello World!")


//data types
//num1=12;
str="hello"
bol=true;
bigint=2453563367;

console.log("Pavithra")

//undefined 



//var let constant

var namee="Pavithra";
console.log(namee)

var age=12;
console.log(age)

var namee="saniya";
console.log(namee)

const nam="vyshnavi";
console.log(nam)

//function
function getname(name){
    return "welcome "+name +" good morning";
}
let welcomemsg=getname(nam);
console.log(welcomemsg)


//operators
let num1=12;
let num2=24;
console.log(num1+num2)
console.log(num1-num2)
console.log(num1*num2)
console.log(num1/num2)
console.log(num1%num2)


//area of rectangle

function areaofrectangle(len,wid)
{
    return len*wid;
}

console.log("Area of Rectangle:",areaofrectangle(4,6))

//factorial

function fact(num)
{
    let f=1;
    let i;
    for(i=1;i<=num;i++)
    {
        f=f*i;
    }
    return f;
}

console.log("Factorial:",fact(5))


//create a calculator using javascript function

//compond interest

let p=1;
let r=1;
let _n=1;
let _t=1;

function compoundinterest(p,_n,_t,r){
    return p*(1+r/_n)**(_n*_t)
}

console.log("Compound Interest:",compoundinterest(p,_n,_t,r))

//if condition




//calculator using if else condition


  let n1=9;
  let n2=4;

  let oper="+";

  if (oper==="+"){
    console.log("Asdition:",n1+n2)
  }else if(oper==="-"){
    console.log("Sbtraction:",n1-n2)
  } else if(oper==="*"){
    console.log("Multipication:",n1*n2)
  }else if(oper === "/"){
    console.log("Division:",n1/n2)
  }



  //a>>b 
 // sp=30kpph
 // every 10 sp=sp*2
  //max speed =120
 // he travelled for 96 mins


 let speed = 30; 
let maxSpeed = 120;
let time = 96; 
let distance = 0;

for (let t = 0; t < time; t += 10) {
  let interval = Math.min(10, time - t);
  distance += speed * (interval / 60);
  if (speed < maxSpeed) speed *= 2;
  if (speed > maxSpeed) speed = maxSpeed;
}

console.log("Distance =", distance, "km");



///or this one


let spee=30;
let distan=0;
let i=10;
for(i=10;i<=90;i+=10)
{
    distan=distan+spee/6;
    if(spee<120){
        spee*=2;
    }
}
distan=distan+spee/10
console.log(distan)






//b=30 for 4km
//for the next 5km the price is 10
//for the next 10km the price is 15
//if the kms are more that will be 20
//person travelled 19.5kms what will be the price


function calculateFare(km) {
  let fare = 0;

  if (km <= 4) {
    fare = 30;
  } else if (km <= 9) {
    fare = 30 + 10;
  } else if (km <= 19) {
    fare = 30 + 10 + 15;
  } else {
    fare = 30 + 10 + 15 + 20;
  }

  return fare;
}


console.log("Fare =", calculateFare(19.5));

//while
//print 5 table using while loop
 
let m=1;
let n=5;
while(m>=10){
  console.log(n,"*",i,"=",n*i)
}




//dom manipulation
//select an element
const mydiv=document.getElementById("mydiv");
//change its text content
mydiv.textcontent="hello,Dom manipulation";
//add a class
mydiv.classList.add("highlight");
//create a new paragraph and opened it
const newParagraph=document.createElement('p');
newParagraph.textcontent='this is a new';
mydiv.appendChild(newparagraph);
//adda an event listener
mydiv.addEventListener("click",() => {
    alert('Div clicked!');
});