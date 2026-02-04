/*Есть подобный массив:
    ['молоко', 'вода', 'творог', 'золото', 'рама', 'яйцо', 'транспорт', 'конструктор']

Нужно создать новый массив, в который войдут только слова,
    в которых какая-то буква повторяется как минимум 2 раза.
    При этом каждый элемент должен быть вида:

{
    letter: 'а',
    source: 'рама',
    times: 2
}

Если в каком-то слове больше одной повторяющейся буквы, то нужно включить несколько элементов в массив, на каждую букву

const data = ['молоко', 'вода', 'творог', 'золото', 'рама',
    'яйцо', 'транспорт', 'конструктор', 'мамамааа', 'ффффффф',
    'собака', 'превысокомногорассмотрительствующий'];

console.log('1');*/

// результат:
// {letter: 'о', source: 'молоко', times: 3}
// {letter: 'о', source: 'творог', times: 2}
// {letter: 'о', source: 'золото', times: 3}
// {letter: 'а', source: 'рама', times: 2}
// {letter: 'т', source: 'транспорт', times: 2}
// {letter: 'р', source: 'транспорт', times: 2}
// {letter: 'к', source: 'конструктор', times: 2}
// {letter: 'о', source: 'конструктор', times: 2}
// {letter: 'т', source: 'конструктор', times: 2}
// {letter: 'р', source: 'конструктор', times: 2}
// {letter: 'м', source: 'мамамааа', times: 3}
// {letter: 'а', source: 'мамамааа', times: 5}
// {letter: 'ф', source: 'ффффффф', times: 7}
// {letter: 'а', source: 'собака', times: 2}
// {letter: 'р', source: 'превысокомногорассмотрительствующий', times: 3}
// {letter: 'е', source: 'превысокомногорассмотрительствующий', times: 2}
// {letter: 'в', source: 'превысокомногорассмотрительствующий', times: 2}
// {letter: 'с', source: 'превысокомногорассмотрительствующий', times: 4}
// {letter: 'о', source: 'превысокомногорассмотрительствующий', times: 5}
// {letter: 'м', source: 'превысокомногорассмотрительствующий', times: 2}
// {letter: 'т', source: 'превысокомногорассмотрительствующий', times: 3}
// {letter: 'и', source: 'превысокомногорассмотрительствующий', times: 2}




const data = ['молоко', 'вода', 'творог', 'золото', 'рама',
    'яйцо', 'транспорт', 'конструктор', 'мамамааа', 'ффффффф',
    'собака', 'превысокомногорассмотрительствующий'];

function findSameLetter(arr) {
    let result = []

    for (let word of arr) {
        let count = {}

        for (let letter of word) {
            count[letter] = (count[letter] || 0) + 1
        }

        for (let letter in count) {
            if (count[letter] > 1) {
                result.push({
                    letter,
                    source: word,
                    times: count[letter],
                })
            }
        }

        // console.log(count)
    }

    return result
}

console.log(findSameLetter(data))

