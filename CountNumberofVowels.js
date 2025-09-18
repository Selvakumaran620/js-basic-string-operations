function countVowels(phrase) {
    let vowels = "aeiouAEIOU";
    let total = 0;
    for (let char of phrase) {
        if (vowels.indexOf(char) !== -1) {
            total++;
        }
    }
    return total;
}

console.log(countVowels("Engineer"));
