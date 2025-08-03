console.log("hello");


// !1.WRITE A FN TO THAT RETURN REVERSE OF A STRING
function reverseString(str) {
    return str.split("").reverse("").join("")
}
console.log(reverseString("Pruthviraj"));

//=======================================================

// !1.WRITE A FN TO THAT RETURN longest word in the sen
function findLongWord(sentence) {
    const words = sentence.split(" ")
    let longWord = ""
    for (let word of words) {
        if (word.length > longWord.length) {
            longWord = word
        }
    }
    return longWord
}
console.log(findLongWord("l love coding in javascript"));

//=======================================================

//!write a fn to checks whether a given string is a palindrome or not

function isPalidrome(str) {
    const reverseString = str.split("").reverse("").join("")
    return str === reverseString
}
console.log(isPalidrome("racecar"));

//=======================================================

//!write a fn to remove duplicate elements from an array
function removeDuplicate(arr) {
    return [...new Set(arr)]
}

console.log(removeDuplicate([1, 2, 3, 4, 4, 5, 6, 6]));

//=======================================================


//!write a fn that return number of vowel in a string
function countVowel(str) {
    const vowels = ['e', 'a', 'i', 'u', 'o']
    let count = 0
    for (let char of str.toLowerCase()) {
        if (vowels.includes(char)) {
            count++
        }
    }
    return count
}
console.log(countVowel("Pruthviraj"));

//=======================================================

//!write a fn that checks wheather two strings are anagrams
function areAnagrams(str1, str2) {
    const sortedStr1 = str1.split("").sort().join("")
    const sortedStr2 = str2.split("").sort().join("")
    return sortedStr1 === sortedStr2
}

console.log(areAnagrams("listen", "silent"));

//=======================================================

//! write a fn to calculate the factorial of a number
function factorial(num) {
    if (num === 0) {
        return 0
    }
    let factorial = 1
    for (let i = 1; i <= num; i++) {
        factorial *= i
    }
    return factorial
}
console.log(factorial(5));

//=======================================================

//!write a program to remove all whitespace char from a string
function removeWhiteSpace(str) {
    const result = str.replace(/\s/g, "")
    return result
}
const input = "Pruthvi     yadav"
console.log(removeWhiteSpace(input));

//=======================================================


// !how to validate user input as they type in a form
const inputField = document.getElementById("myInput")
inputField.addEventListener('input', function (event) {
    const inputValue = event.target.value
    if (inputValue.length < 3) {
        alert("input must be at least 3 character")
    }
    else {
        console.log("valid input");
    }
})

//=======================================================


//! how to implement pagination for displaying large sets of data

const data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
const itemPerPage = 10
const PageNumer = 1
const startIndex = (PageNumer - 1) * itemPerPage
const paginationData = data.slice(startIndex, startIndex + itemPerPage)
console.log(paginationData);


//=======================================================

// how to implement drag and drop functionality for element on a  page

const dragElement = document.getElementById("drag");
const dropZone = document.getElementById("dropZone");

// When dragging starts
dragElement.addEventListener("dragstart", (event) => {
    event.dataTransfer.setData("text/plain", event.target.id);
});

// Allow drop
dropZone.addEventListener("dragover", (event) => {
    event.preventDefault(); // Required to allow a drop
});

// When dropped
dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    const draggedId = event.dataTransfer.getData("text/plain");
    const draggedElement = document.getElementById(draggedId);
    dropZone.appendChild(draggedElement);
});

//=======================================================

// how to implement a feature that allows to perform live search suggestions as they type
const inputElement = document.getElementById("searchInput");
const suggestionBox = document.getElementById("suggestions");

const items = ["apple", "banana", "apricot", "blueberry", "avocado"];

inputElement.addEventListener("input", (event) => {
    const searchText = event.target.value.toLowerCase();
    const matches = items.filter(item => item.startsWith(searchText));

    suggestionBox.innerHTML = '';

    matches.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        suggestionBox.appendChild(li);
    });
});