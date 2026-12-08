// შექმენი class სახელად BankAcc
// კონსტრუქტორში უნდა გქონდეთ მომხმარებლის სახელი და აქაუნთის ნომერი
// 1. შექმენით Private Property #balance, რომლის საწყისი მნიშვნელობა იქნება 1000.
// 2. შექმენით Getter balance, რომელიც დააბრუნებს ანგარიშზე არსებულ თანხას.
//    - თუ თანხა 0 ია დააბრუნოს "broke"
//    - სხვა შემთხვევაშ დააბრუნოს თანხა
// 3. შექმენით Setter balance, რომელიც მიიღებს ახალ თანხას, მაგრამ:
//    - თუ თანხა 0-ზე ნაკლებია, დაბეჭდოს "Invalid balance!".
//    - სხვა შემთხვევაში განაახლოს ანგარიშის ბალანსი.
// 4. შექმენით მეთოდი deposit(amount), რომელიც ანგარიშზე დაამატებს თანხას.
// 5. შექმენით მეთოდი withdraw(amount), რომელიც ანგარიშიდან თანხას გამოიტანს, მაგრამ თუ ანგარიშზე საკმარისი თანხა არ არის, დაბეჭდოს "Not enough money!".
// 6. შექმენით მეთოდი showAccountInfo(), რომელიც დაბეჭდავს:
//    - მფლობელის სახელს;
//    - ანგარიშის ნომერს;
//    - მიმდინარე ბალანსს.
// შექმენით ორი ანგარიში და ორივე ანგარიშზე გამოიძახეთ ყველა მეთოდი რაც ამ კლასს გააჩნია

class BankAcc {
    #balance = 1000;
    constructor(name, accountNumber) {
        this.name = name;
        this.accountNumber = accountNumber;
    }
    get balance() {
        if (this.#balance === 0) {
            return "broke";
        }
        return this.#balance;
    }
    set balance(newBalance) {
        if (newBalance < 0) {
            console.log("Invalid balance!");
        } else {
            this.#balance = newBalance;
        }
    }
    deposit(amount) {
        this.#balance += amount;
    }
    withdraw(amount) {
        if (this.#balance >= amount) {
            this.#balance -= amount;
        } else {
            console.log("Not enough money!");
        }
    }
    showAccountInfo() {
        console.log(`${this.name}, ${this.accountNumber}, ${this.#balance}`);
    }
}

let account1 = new BankAcc("Nika", "123456");
account1.showAccountInfo();
account1.deposit(500);
let account2 = new BankAcc("Andria", "654321");
account2.showAccountInfo();
account2.withdraw(200);
account2.showAccountInfo();
console.log(account1.balance);
console.log(account2.balance);