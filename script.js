// const age = Number(prompt("შეიყვანეთ თქვენი ასაკი:"));
// const hasStudentCard = prompt("გაქვთ სტუდენტური ბარათი? (yes/no):").toLowerCase();

// let price = 20;

// let discount = 0;

// if (age < 12) {
//   discount = 0.5;
// } else if (age >= 12 && age < 18) {
//   discount = 0.25;
// } else {
//   if (hasStudentCard === "yes") discount = 0.15;
//   else discount = 0.15;
// }

// discount = 0;
// if (age < 12) {
//   discount = 0.5;
// } else if (age >= 12 && age < 18) {
//   discount = 0.25;
// } else if (age >= 18 && hasStudentCard === "yes") {
//   discount = 0.15;
// } else {
//   discount = 0;
// }

// const finalPrice = price * (1 - discount);

// console.log("ასაკი:", age);
// console.log("საბოლოო თანხა:", finalPrice);
// alert("საბოლოო თანხა: " + finalPrice + " ლარი");




// const orderAmount = Number(prompt("შეიყვანეთ შეკვეთის თანხა (ლარი):"));
// const hasDiscountCode = prompt("გაქვთ ფასდაკლების კოდი? (yes/no):").toLowerCase();

// let delivery = orderAmount >= 100 ? 0 : 8;

// let discountedAmount = orderAmount;
// if (hasDiscountCode === "yes") {
//   discountedAmount = orderAmount * 0.9;
// }

// const finalTotal = discountedAmount + delivery;

// console.log("ფასდაკლებული თანხა:", discountedAmount);
// console.log("მიწოდების ღირებულება:", delivery);
// console.log("საბოლოო გადასახდელი თანხა:", finalTotal);

// alert(
//   "ფასდაკლებული თანხა: " + discountedAmount +
//   "მიწოდება: " + delivery +
//   "საბოლოო: " + finalTotal
// );




// const age = Number(prompt("შეიყვანეთ ასაკი:"));
// const daysPerWeek = Number(prompt("კვირაში რამდენ დღეში ვარჯიში გსურთ? (1-7):"));
// const hasDoctorPermission = prompt("გაქვთ ექიმის ნებართვა? (yes/no):").toLowerCase();

// let canRegister = false;
// let message = "";

// if (age >= 16) {
//   if (daysPerWeek >= 1 && daysPerWeek <= 7) {
//     if (age >= 18) {
//       canRegister = true;
//       message = "რეგისტრაცია წარმატებულია";
//     } else {
//       if (hasDoctorPermission === "yes") {
//         canRegister = true;
//         message = "რეგისტრაცია წარმატებულია";
//       } else {
//         canRegister = false;
//         message = "რეგისტრაცია ვერ ხერხდება: 18 წლამდე საჭიროა ექიმის ნებართვა";
//       }
//     }
//   } else {
//     canRegister = false;
//     message = "რეგისტრაცია ვერ ხერხდება: კვირაში ვარჯიშის დღეები უნდა იყოს 1-დან 7-მდე";
//   }
// } else {
//   canRegister = false;
//   message = "რეგისტრაცია ვერ ხერხდება: რეგისტრაცია შესაძლებელია მხოლოდ 16 წლის ან უფროსისთვის";
// }

// console.log(message);
// alert(message);





// const packageCode = prompt("შეიყვანეთ პაკეტის კოდი (S, M ან L):").toUpperCase();
// const neededGB = Number(prompt("რამდენ GB ინტერნეტი გჭირდებათ?"));

// let packageGB = 0;
// let price = 0;

// switch (packageCode) {
//   case "S":
//     packageGB = 5;
//     price = 10;
//     break;
//   case "M":
//     packageGB = 15;
//     price = 20;
//     break;
//   case "L":
//     packageGB = 30;
//     price = 35;
//     break;
//   default:
//     console.log("ასეთი პაკეტი არ არსებობს");
//     alert("ასეთი პაკეტი არ არსებობს");
//     throw new Error("Invalid package code");
// }

// let msg = "";
// if (neededGB <= packageGB) {
//   msg = `პაკეტის ფასი: ${price} ლარი\nპაკეტი შეესაბამება თქვენს მოთხოვნას`;
// } else {
//   msg = "აირჩიეთ უფრო დიდი პაკეტი";
// }

// console.log(msg);
// alert(msg);




// const age = Number(prompt("შეიყვანეთ ასაკი:"));
// const hasInvitation = prompt("გაქვთ მოწვევა? (yes/no):").toLowerCase() === "yes";
// const isMember = prompt("ხართ კლუბის წევრი? (yes/no):").toLowerCase() === "yes";

// let allowed = false;

// if (age >= 18) {
//   if (hasInvitation || isMember) {
//     allowed = true;
//   } else {
//     allowed = false;
//   }
// } else {
//   if (hasInvitation && isMember) {
//     allowed = true;
//   } else {
//     allowed = false;
//   }
// }

// const message = allowed
//   ? "შესვლა დაშვებულია"
//   : "შესვლა აკრძალულია";

// console.log("შედეგი:", message);
// alert(message);
