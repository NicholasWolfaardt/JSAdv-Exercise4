// TODO: Create a function that validates user input
const username = "NWolf49"
const userPassword = "Password123!"

function userValidate(inputUsername, inputPassword ) {
  if (inputUsername === username && inputPassword === userPassword ) {
    return "Your user details are correct!"
  } else 
    throw new Error("Your username or password is incorrect")
}

console.log(userValidate(username, userPassword))
try{
console.log(userValidate("Wrong username", "Wrong password"));
} catch(e) {
  console.log(e.message);
}

// TODO: Create a function that demonstrates multiple error types
function errorDemo() {
  try {
    let user;
    console.log(user.name);
  }catch(e) {
    console.error(e.message); 
  }
  try {
    let arr = Array(-1)
  } catch(e) {
    console.error(e.message);
  }
  try{
    console.log(x);
  } catch(e) {
    console.error(e.message);
  }
  try{
    let n = 4
    n.toUpperCase()
  } catch(e) {
    console.error(e.message);
  }
}
errorDemo()

// TODO: Create a collection of helper functions for string manipulation
function capitalise(str) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
console.log(capitalise("nicholas"));

function reverse(str) {
  reverse = ""
  for (let i = str.length -1; i >= 0; i--) {
    reverse += str[i]
  }
  return `${str} -> ${reverse}`
} 
console.log(reverse("Nicholas"));

function countVowels(str) {
  let counter = 0
  for (let i = 0; i < str.length; i++) {
    if (str[i].toLowerCase() === 'a' || 
      str[i].toLowerCase() === 'e' ||
      str[i].toLowerCase() === 'i' ||
      str[i].toLowerCase() === 'o' ||
      str[i].toLowerCase() === 'u') 
      {
      counter += 1
    }
  }
  return `There are ${counter} vowels in ${str}`
}
console.log(countVowels("Nicholas"))

function truncate(str, maxLength) {
  return `${str.slice(0, maxLength)}...`
}
console.log(truncate("Supercalifragilisticexpialidocious", 5));

function toTitleCase(sentence) {
  const str = sentence.split(" ")
  for (let i = 0; i < str.length; i++) {
    str[i] = capitalise(str[i]);
  }
  return str.join(" ")
}
console.log(toTitleCase("The quick brown fox jumped over the lazy sleeping dog"));

// TODO: Create helper functions for array operations
arr = [1,2,3,4,5,5,5]
const contains = (arr, value) => `Does this Array contain ${value}? ${arr.includes(value)}`
console.log(contains(arr, 5));

const countOccurreneces = (arr, value) => `How many times does ${value} appear? ${arr.filter(x => x === value).length} times`
console.log(countOccurreneces(arr, 5));

const sum = (arr) => arr.reduce((a, b) => a + b, 0)
console.log("Sum: " + sum(arr))

const average = (arr) => sum(arr) / arr.length
console.log("Average: " + average(arr));



