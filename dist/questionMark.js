"use strict";
// ? : ternary opearator : decision making
// ?? : nullish coalescing operator : null/undefined
// ?. optional chaining
Object.defineProperty(exports, "__esModule", { value: true });
const biyerJonnoEligible = (age) => {
    // if(age>21){
    //     console.log("you are elegable");
    // }else{
    //     console.log("you are not elegable");
    // }
    const result = age >= 21 ? "you are elegable" : "you are not elegable";
    console.log(result);
};
biyerJonnoEligible(21);
const userTheme = "Green theme";
const selectedTheme = userTheme ?? "Light theme";
console.log(selectedTheme);
// const isAuthenticated = "";
// const resultWithTernary = isAuthenticated ? isAuthenticated : "You are guest !";
// const resultWithNulish = isAuthenticated ?? '"You are guest !';
// console.log({ resultWithTernary }, { resultWithNulish });
// //optional chaining
// const user: {
//   address: {
//     city: string;
//     town: string;
//     postalCode?: string;
//   };
// } = {
//   address: {
//     city: "Dhaka",
//     town: "Banani",
//   },
// };
// const postalCode = user?.address?.postalCode;
// console.log(postalCode);
//# sourceMappingURL=questionMark.js.map