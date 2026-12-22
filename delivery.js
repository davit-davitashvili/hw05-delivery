// delivery.js - მიტანის კალკულატორი
// წესები: მიტანა უფასოა წევრებისთვის ან 50 ლარის და მეტი შეკვეთისთვის
// სხვა შემთხვევაში საფასური = 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე

// data
const orderTotal = 20;      // შეკვეთის ჯამი
const distanceKm = 12;       // მანძილი
const isMember = false;     // წევრია თუ არა

// calculation
const baseFee = 3;          // ფიქსირებული საბაზისო საფასური
const perKmFee = 0.5        // დამატებითი საფასური თითო კილომეტრზე
let deliveryFee = baseFee + distanceKm * perKmFee;   // მიტანის საფასურის გამოთვლა


// decision
// ვამოწმებთ, ეკუთვნის თუ არა მომხმარებელს უფასო მიტანა

let finalFee;                   // საბოლოო მიტანის ფასი
if (isMember || orderTotal >= 50){
    finalFee = 0;               // უფასო მიტანა
} else {
    finalFee = deliveryFee;     // ფასიანი მიტანა
}


// result - შედეგის დაბეჭდვა
if (finalFee === 0) {
  console.log(`შეკვეთა ${orderTotal} ლარი, მანძილი ${distanceKm} კმ - მიტანა უფასოა.`);
} else {
  console.log(`შეკვეთა ${orderTotal} ლარი, მანძილი ${distanceKm} კმ - მიტანის ფასი ${finalFee} ლარია.`);
}