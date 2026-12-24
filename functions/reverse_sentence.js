function reverseSentence1(sentence){
    const words = sentence.split(" ");
    let reserveWord = [];

    for(let j = words.length-1; j >= 0; j--) {
        let word = words[j];
        let reserve = "";
        for(let i = word.length - 1; i >= 0; i--){
            reserve = reserve + word[i];
        }
        reserveWord.push(reserve);
    }
    return reserveWord.join(" ");
}

console.log(reverseSentence1("Javascript is fun"));

console.log("=============================================================================");
console.log();
// Way 2

function reverseSentence2(sentence){
    let result = "";
    for(let i = sentence.length - 1; i >= 0; i--){
        result = result + sentence[i];
    }
    return result;
}

console.log(reverseSentence2("hello world"));

console.log("=============================================================================");
console.log();

//Reverse Words from sentence

function reverseWords(sentence){
    const words = sentence.split(" ");
    let reverseWord = [];

    for(let word of words){
        let reverse = "";
        for(let i = word.length - 1; i >= 0; i--){
            reverse = reverse + word[i];
        }
        reverseWord.push(reverse);
    }
    return reverseWord.join(" ");
}

console.log(reverseWords("Tejshree is a nice girl"));