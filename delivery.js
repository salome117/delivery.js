// delivery.js - this program calculates the delivery fee
//rules:
// 1. Delivery is free for members.
// 2. Delivery is free for orders of 50 GEL or more.
// 3. Otherwise, delivery costs 3 GEL + 0.5 GEL per kilometer.


//data
const orderTotal = 23;
const distanceKm = 9;
const isMember = false;

//calculation
let deliveryFee = 3 + distanceKm * 0.5;

//decision
if (isMember ||  orderTotal >= 50) {
    console.log("free delivery");
} else {
    console.log("have to pay delivery fee");
      
} 
    
//result
console.log(`The order total is ${orderTotal} GEL, the distance is ${distanceKm} km. ${deliveryFee === 0 ? "Delivery is free." : `The delivery fee is ${deliveryFee} GEL.`}`)
 //Error and solution -- SyntaxError – გამოვიყენე (" ") ფრჩხილი (` `) ამის ნაცვლად template literal ში, რის გამოც შედეგი არ იბეჭდებოდა.
 // Solution: AI დავიხმარე და შეცდომის გამოსწორების შემდეგ ტერმინალში მოსალოდნელი შედეგი დაიბეჭდა.
