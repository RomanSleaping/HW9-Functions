// 1
// Напиши функцію logItems(array), яка отримує масив і використовує цикл for, який для кожного елемента масиву буде виводити в консоль повідомлення в форматі [номер елемента] - [значення елемента].

const nigodyai = ['Onufka', 'Akimka', 'Nikodimka']

function nigodyayNumber(array) {   
    let n = 0
    for(let nigodyay of array) {
        n += 1
        console.log(""+n+"-"+nigodyay)
    }
}
nigodyayNumber(nigodyai)
// 2
// Напиши скрипт підрахунку вартості гравіювання прикрас. Для цього створи функцію calculateEngravingPrice(message, pricePerWord) приймаючу рядок (в рядку будуть тільки слова і прогалини) і ціну гравіювання одного слова, і повертає ціну гравіювання всіх слів в рядку.
const calculateEngravingPrice = function (message, pricePerWord) {
  const wordsCount = message.split(' ').length;
  
  return wordsCount * pricePerWord;
};

console.log(calculateEngravingPrice("miyagi kasandra igrivaya padra", 10)); 

// 3
// Напиши функцію findLongestWord(string), яка приймає параметром довільний рядок (в рядку будуть тільки слова і прогалини) і повертає найдовше слово в цьому рядку.
     const someString = "lalala lala lal kosyl yaz konushinu"
     function findLongestWord(string) {
     const arrayString = someString.split(" ")
     let longestWord = ""
        for (const word of arrayString) {
            if (word.length > longestWord.length) {
                longestWord = word
            }            
        }
        console.log(longestWord)
        return longestWord
}
findLongestWord(someString)

// 4
// Напиши функцію formatString(string) яка приймає рядок і форматує його якщо необхідно.
// Якщо довжина рядка не перевищує 40 символів, функція повертає її в початковому вигляді.
// Якщо довжина більше 40 символів, то функція обрізає рядок до 40-ка символів і додає в кінець рядка три крапки '...', після чого повертає укорочену версію.
const anyString = "Напиши функцію checkForSpam(message), приймаючу 1 параметр message — рядок. Функція перевіряє її на вміст слів spam sale. Якщо знайшли заборонене слово, то функція повертає true, якщо заборонених слів немає функція повертає false. Слова в рядку можуть бути в довільному регістрі"


function formatString(string) {
    if (string.length <= 40) {
        console.log(string);
        return string
    }
    else if (string.length > 40) {
        const stringArray = string.split("")
        const reduceString = stringArray.slice(0,40)
        const newString = reduceString.join("")
        console.log(newString + "...");
        return newString + "..."
    
    }
}
formatString(anyString)

// 5
// "Напиши функцію checkForSpam(message), приймаючу 1 параметр message — рядок. Функція перевіряє її на вміст слів spam sale. Якщо знайшли заборонене слово, то функція повертає true, якщо заборонених слів немає функція повертає false. Слова в рядку можуть бути в довільному регістрі"
const messageString = "EEEEEEEEEEEEEEEEEEEEAAAAAAAAAAAAAAA zyz lol lel SPaM"
function checkForSpam(message) {
const messageLowercase = message.toLowerCase()
if (messageLowercase.includes("spam")) {
    console.log(true);
    return true
} else 
    return false
}
checkForSpam(messageString)

// 6
// Напиши скрипт з наступним функціоналом:

// При завантаженні сторінки користувачеві пропонується в prompt ввести число. Введення зберігається в змінну input і додається в масив чисел numbers.
// Операція введення числа користувачем і збереження в масив триває до тих пор, пір, поки користувач не натисне Cancel в prompt.
// Після того як користувач припинив введення натиснувши Cancel, якщо масив не порожній, необхідно порахувати суму всіх елементів масиву і записати її в змінну total. Використовуй цикл for або for...of. Після чого в консоль виведи рядок 'Загальна сума чисел дорівнює [сума]'.
const extensionArray = []

while(true) {
    input = prompt("Введіть число:");
    extensionArray.push(input)
    if (input === null) {

    break;
  }
} 

let total = 0
for(const extension of extensionArray) {
total += Number.parseFloat(extension)

}
console.log(total);
//6: зробив всьо шо мог...

