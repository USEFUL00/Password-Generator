const characters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?",
    "/"];

let outPutOne = document.getElementById("outone-el");
let outPutTwo = document.getElementById("outtwo-el");


let passwordLength = 15;

// function generate() {

//     let newWord = ""
//     let newWordt = ""

//     for (let i = 0; i < passwordLength; i++) {
//         let randomNumber = Math.floor(Math.random() * characters.length)
//         newWord += (characters[randomNumber])
//     }
//     outPutOne.textContent = newWord
//     for (let e = 0; e < passwordLength; e++) {
//         let randomNumberTwo = Math.floor(Math.random() * characters.length)
//         newWordt += (characters[randomNumberTwo])
//     }
//     outPutTwo.textContent = newWordt

// }

// create new genrate function with AI
//=====================================

function generate() {

    const length = document.getElementById("lengthInput").value;
    const useUpper = document.getElementById("uppercase").checked;
    const useLower = document.getElementById("lowercase").checked;
    const useNums  = document.getElementById("numbers").checked;
    const useSyms  = document.getElementById("symbols").checked;

    let pool = "";

    if (useUpper) pool += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (useLower) pool += "abcdefghijklmnopqrstuvwxyz";
    if (useNums)  pool += "0123456789";
    if (useSyms)  pool += "~`!@#$%^&*()_-+={[}]|:;<>.?/";

    if (pool.length === 0) {
        alert("You must select at least one option!");
        return;
    }

    outPutOne.textContent = generateSinglePassword(pool, length);
    outPutTwo.textContent = generateSinglePassword(pool, length);
}


function generateSinglePassword(pool, length) {
    let password = "";

    for (let i = 0; i < length; i++) {
        password += pool[Math.floor(Math.random() * pool.length)];
    }

    return password;
}


//======================================END OF IT====================

// COPY BUTTON LOGIC 
document.querySelectorAll(".copy").forEach(copyButton => {
    copyButton.addEventListener("click", () => {
        const targetElement = document.querySelector(copyButton.dataset.copy)
        const textToCopy = targetElement.textContent
            // replace the wight space which is not there in our code 
            .replace(/\s+/g, " ")
            .trim();

        navigator.clipboard.writeText(textToCopy).then(() => {
            const label = copyButton.querySelector(".copy-label")
            const originalText = label.textContent

            copyButton.disabled = true 
            label.textContent = ""

            setTimeout(() => {
                copyButton.disabled = false
                label.textContent = originalText
            }, 1000)
        })
        console.log(textToCopy)
    })
})