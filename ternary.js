const test = undefined;
test ? console.log("truthy") : console.log("falsy");

const num = 15;
const result = (num > 10 && num < 20) ? "true" : "false"
console.log(result);

const isActive = true;
const showUser = () => console.log("Active");
const hideUser = () => console.log("Inactive");
isActive ? showUser() : hideUser();
isActive && showUser(); // when isActive is ture
isActive || hideUser(); // when isActive is false

