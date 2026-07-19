"use strict";
// 1
let age = 50;
let userName = 'Max';
let toggle = true;
let empty = null;
let notInitialize = undefined;
let callback = (a) => { return 100 + a; };
console.log(age, userName, toggle, empty, notInitialize, callback(5));
// 2
let anything = -20;
anything = 'Text';
anything = {};
console.log(anything);
// 3
let some;
some = 'Text';
let str = '';
if (typeof some === 'string') {
    str = some;
}
console.log(str);
// 5
const person = ['Max', 21];
console.log(person);
// 6
var LoadingStatus;
(function (LoadingStatus) {
    LoadingStatus["LOADING"] = "LOADING";
    LoadingStatus["READY"] = "READY";
})(LoadingStatus || (LoadingStatus = {}));
let loadStatus = LoadingStatus.LOADING;
console.log(loadStatus);
// 7
let value;
value = 'hello';
console.log(value);
// 8
let mode;
mode = 'enable';
console.log(mode);
// 9
function showMessage(message) {
    console.log(message);
}
function calc(num1, num2) {
    return num1 + num2;
}
showMessage('Hello!');
console.log(calc(2, 3));
const page1 = {
    title: 'The awesome page',
    likes: 100,
    accounts: ['Max', 'Anton', 'Nikita'],
    status: 'open',
    details: {
        createAt: new Date('2021-01-01'),
        updateAt: new Date('2021-05-01'),
    }
};
console.log(page1);
//# sourceMappingURL=index.js.map