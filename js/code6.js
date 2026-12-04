let a = 1451;
let b = 2351;


let s1 = String(a);
let s2 = String(b);

let answer = ""; 


for (let i = 0; i < s1.length; i++) {
  let digit = s1[i]; 
 
  let isFound = false;
  for (let j = 0; j < s2.length; j++) {
    if (s2[j] === digit) {
      isFound = true; 
      break;          
    }
  }


  if (isFound) {
   
    if (answer !== "") {
      answer = answer + " ";
    }
    answer = answer + digit;
  }
}

console.log(answer); 