
//task::1 
fetch('https://jsonplaceholder.typicode.com/users')
  .then(res => res.json())  
  .then(users => {
    
    let upperUsernames = users.map(user => user.username.toUpperCase());
    
    console.log(upperUsernames);
  })
  .catch(err => console.log("Error:", err));

  //task:2
  fetch('https://fakestoreapi.com/products')
  .then(res => res.json())
  .then(products => {
  
    let expensiveProducts = products.filter(product => product.price > 100);
    
    console.log(expensiveProducts);
  })
  .catch(err => console.log("Error:", err));

  

  //task:3
  let now = new Date();
let hours = now.getHours();
let minutes = now.getMinutes(); 
let seconds = now.getSeconds();

console.log(hours + " : " + minutes + " : " + seconds);

//output:11 : 25: 39

//task:4
let name = "   Naveen Kumar   ";

name = name.trim(); 
name = name.toUpperCase(); 

let hasKumar = name.includes("KUMAR"); 

console.log(name);      // Output: "NAVEEN KUMAR"
console.log(hasKumar);  // Output: true

//task:5
let marks = [450, 300, 700, 200, 900];


marks.sort((a, b) => b - a);


let top3 = marks.slice(0, 3);

console.log(top3); 
// output: [900, 700, 450]