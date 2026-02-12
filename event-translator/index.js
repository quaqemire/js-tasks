class EventEmitter {
    constructor() {
        this.events = {};
    }

    on(event, callback) {
        if (!this.events[event]) {
            this.events[event] = [];
        }

        this.events[event].push(callback);
    }

    off(event, callback) {
        if (!this.events[event]) return;

        const arr = this.events[event];

        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === callback) {
                arr.splice(i, 1);
                i--;
            }
        }
    }

    once(event, callback) {
        const self = this;

        function wrapper(...args) {
            callback(...args);
            self.off(event, wrapper);
        }

        this.on(event, wrapper);
    }

    emit(event, ...args) {
        if (!this.events[event]) return;

        const arr = this.events[event];

        for (let i = 0; i < arr.length; i++) {
            arr[i](...args);
        }
    }
}


class BroadcastEventEmitter extends EventEmitter {
    emit(event, ...args) {
        if (event === "*") {
            for (let key in this.events) {
                const arr = this.events[key];

                for (let i = 0; i < arr.length; i++) {
                    arr[i](...args);
                }
            }
            return;
        }

        super.emit(event, ...args);
    }
}


/*let input = document.querySelector('input');
let button = document.querySelector('button');
let h1 = document.querySelector('h1');

let emitter = new EventEmitter();

emitter.on('event:name-changed', data => {
    h1.innerHTML = `New value is: ${data.name}`;
});
/!*
подписываемся на событие 'event:name-changed' и передаём обработчик вторым аргументом. Теперь при возникновении этого события, мы будем вызывать обработчик и обновим текст заголовка при возникновении этого события.
*!/

button.addEventListener('click', () => {
    emitter.emit('event:name-changed', {name: input.value});
});
/!*
добавляем обработчик события 'клик' на кнопку. Этот обработчик производит событие 'event:name-changed' и вызывает все функции, подписанные на это события, передавая им строку из input.
*!/*/

let emitter = new EventEmitter();

const multiplyTwo = (num) => console.log(num * 2);
const multiplyThree = (num) => console.log(num * 3);

const divideTwo = (num) => console.log(num / 2);
const divideThree = (num) => console.log(num / 3);

// Добавляем для события multiplication два обработчка
emitter.on('multiplication', multiplyTwo);
emitter.on('multiplication', multiplyThree);

// Вызываем событие multiplication, должны вызвать все обработчики для этого события - multiplyTwo и multiplyThree
emitter.emit('multiplication', 2);
// -> 4
// -> 6

// Удалим обработчик multiplyThree для события multiplication
emitter.off('multiplication', multiplyThree);

// Еще раз вызываем событие multiplication, теперь срабатывает только один обработчик multiplyTwo
emitter.emit('multiplication', 2);
// -> 4

// Создадим новое событие divideTwo и добавим два обработчика:
// divideTwo - срабатывает всегда, когда вызывается событие division (до тех пор, пока не удалим этот обработчик)
//  divideThree - сработает только ОДИН раз, во время первого ВЫЗОВА события division
emitter.on('division', divideTwo);
emitter.once('division', divideThree);

// Вызываем событие division - срабатывают обработчики divideTwo и divideThree
emitter.emit('division', 6);
// -> 3
// -> 2

// Вызываем еще раз событие division - срабатывает ТОЛЬКО обработчики divideTwo
emitter.emit('division', 6);
// -> 3

// Вызываем еще раз событие division - срабатывает ТОЛЬКО обработчики divideTwo
emitter.emit('division', 6);
// -> 3

let broadcastEmitter = new BroadcastEventEmitter();

broadcastEmitter.on('multiplication', multiplyTwo);
broadcastEmitter.on('multiplication', multiplyThree);
broadcastEmitter.on('division', divideTwo);
broadcastEmitter.on('division', divideThree);

// Вызываем все события (multiplication и division) => все обработчики для всех событий будут вызваны.
// Для события multiplication - вызовутся обработчики multiplyTwo и multiplyThree.
// Для события division - вызовутся обработчики divideTwo и divideThree.
broadcastEmitter.emit('*', 6);
// -> 12
// -> 18
// -> 3
// -> 2
