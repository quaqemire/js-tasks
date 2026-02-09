// getDaysBetweenDates
// Реализуйте функцию getDaysBetweenDates которая принимает на вход две даты и возвращает количество полных дней между ними.
//
// getDaysBetweenDates('1-1-2020', '1-2-2020'); // -> 1
//
// Функция должна корректно работать с объектом Date
// getDaysBetweenDates(new Date(2011, 6, 2, 6, 0), new Date(2012, 6, 2, 18, 0)); // -> 366
//
// Функция должна корректно рабоать со значениями в миллисекундах
// getDaysBetweenDates(1409796000000, 1409925600000); // -> 1
//
// Если входные параметры - невалидные даты, то функция вовращает NaN:
//     getDaysBetweenDates('1-1-2020', 'дата'); // -> NaN
//
// Если аргументов меньше 2-х, то функция должна пробросить исключение TypeError
// getDaysBetweenDates(null); // -> TypeError
//
// new Date(null) - валидная запись, которая вернёт количество миллисекунд, прошедшее с 01.01.1970 https://en.wikipedia.org/wiki/Unix_time
// https://en.wikipedia.org/wiki/Unix_time


function getDaysBetweenDates(dateStart, dateEnd) {
    if (arguments.length < 2) {
        console.error('TypeError')
    }

    const dStart = new Date(dateStart).getTime();
    const dEnd = new Date(dateEnd).getTime();

    if (Number.isNaN(dStart) || Number.isNaN(dEnd)) {
        return NaN
    }

    let diff = Math.floor((dEnd - dStart) / 24 / 3600 / 1000)
    return diff
}

console.log(getDaysBetweenDates(new Date(null)))










