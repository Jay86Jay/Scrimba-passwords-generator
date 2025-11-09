const alfabethCharacters =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
const numberCharacters =["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const specialCharacters =["!","@","#","$","%","&","*","_","-","?",
"/"];
let a = 0
let code = ""
let randomB = ""
let firstCodeEl = document.getElementById("firstCode-El")
let secondCodeEl = document.getElementById("secondCode-El")
let special = document.getElementById("checkSpecial")
let numbers = document.getElementById("checkNumber")
var amount = ""

//amount = document.getElementById("passwordLength").value
let text = ""
let secondText = ""

//get random character from alfabethCharacters array
function randomAlfa() {
    a = Math.floor(Math.random() * alfabethCharacters.length)
    return alfabethCharacters[a]
}

//get random character from numberCharacters array
function randomNumb() {
    b = Math.floor(Math.random() * numberCharacters.length)
    return numberCharacters[b]
}

//get random character from specialCharacters array
function randomSpecial() {
    c = Math.floor(Math.random() * specialCharacters.length)
    return specialCharacters[c]
}

//get random characters according to amount
function randomTotal1() {
    randomB = ""
    amount = document.getElementById("passwordLength").value
    
    if (checkSpecial.checked === true && checkNumber.checked === true){
    generateBtn.innerHTML = 'Create different passwords';
        for (let i=0; i<amount; i++){
            t = Math.floor(Math.random() * 3)
            if (t === 0){
                randomB += randomNumb();
            } else if (t === 1) {
                randomB += randomSpecial();
            } else {
                randomB += randomAlfa();
            }
        }
    }
    else if (checkSpecial.checked === false && checkNumber.checked === false){
        for (let i=0; i<amount; i++){
        randomB += randomAlfa();  
        }
    }
    
    else if (checkSpecial.checked === true && checkNumber.checked === false){
        for (let i=0; i<amount; i++){
        t = Math.floor(Math.random() * 2)
            if (t === 0){
                randomB += randomAlfa();
            } else {
                randomB += randomSpecial();
            } 
        }     
    }
    
    //ergens nog een foutje in
    else if (checkSpecial.checked === false && checkNumber.checked === true){
        for (let i=0; i<amount; i++){
        t = Math.floor(Math.random() * 2)
            if (t === 0){
                randomB += randomAlfa();
            } else {
                randomB += randomNumb();
            }
        }     
    }
    
    firstCodeEl.textContent = randomB
}






//get random characters according to amount
function randomTotal2() {
    randomB = ""
    amount = document.getElementById("passwordLength").value
    
    if (checkSpecial.checked === true && checkNumber.checked === true){
    generateBtn.innerHTML = 'Create different passwords';
        for (let i=0; i<amount; i++){
            t = Math.floor(Math.random() * 3)
            if (t === 0){
                randomB += randomNumb();
            } else if (t === 1) {
                randomB += randomSpecial();
            } else {
                randomB += randomAlfa();
            }
        }
    }
    else if (checkSpecial.checked === false && checkNumber.checked === false){
        for (let i=0; i<amount; i++){
        randomB += randomAlfa();  
        }
    }
    
    else if (checkSpecial.checked === true && checkNumber.checked === false){
        for (let i=0; i<amount; i++){
        t = Math.floor(Math.random() * 2)
            if (t === 0){
                randomB += randomAlfa();
            } else {
                randomB += randomSpecial();
            } 
        }     
    }
    
    
    else if (checkSpecial.checked === false && checkNumber.checked === true){
        for (let i=0; i<amount; i++){
        t = Math.floor(Math.random() * 2)
            if (t === 0){
                randomB += randomAlfa();
            } else {
                randomB += randomNumb();
            }
        }     
    }
    
    secondCodeEl.textContent = randomB
}

//copy first to clipbord
function copyFirst() {
    text = firstCodeEl.textContent
    if (text) {
        navigator.clipboard.writeText(text)
        alert("Password copied")
    }
}

//copy first to clipbord
function copySecond() {
    secondText = secondCodeEl.textContent
    if (secondText) {
        navigator.clipboard.writeText(secondText)
        alert("Password copied")
    }
}

console.log()
