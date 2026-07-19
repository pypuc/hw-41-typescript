// 1
let age: number = 50;
let userName: string = 'Max';
let toggle: boolean = true;
let empty: null = null;
let notInitialize: undefined = undefined;
let callback: (a: number) => number = (a) => { return 100 + a };
console.log(age, userName, toggle, empty, notInitialize, callback(5));

// 2
let anything: any = -20;
anything = 'Text';
anything = {};
console.log(anything);

// 3
let some: unknown;
some = 'Text';
let str: string = '';
if (typeof some === 'string') {
  str = some;
}
console.log(str);

// 5
const person: readonly [string, number] = ['Max', 21];
console.log(person);

// 6
enum LoadingStatus {
  LOADING = 'LOADING',
  READY = 'READY',
}
let loadStatus: LoadingStatus = LoadingStatus.LOADING;
console.log(loadStatus);

// 7
let value: string | number;
value = 'hello';
console.log(value);

// 8
let mode: 'enable' | 'disable';
mode = 'enable';
console.log(mode);

// 9
function showMessage(message: string): void {
  console.log(message);
}
function calc(num1: number, num2: number): number {
  return num1 + num2;
}
showMessage('Hello!');
console.log(calc(2, 3));

// 10
interface PageDetails {
  createAt: Date;
  updateAt: Date;
}
interface Page {
  title: string;
  likes: number;
  accounts: string[];
  status: 'open' | 'close';
  details?: PageDetails;
}
const page1: Page = {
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