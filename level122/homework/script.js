// 1)შექმენი მშობელი კლასი Vehicle, რომელსაც ექნება შემდეგი თვისებები:
// - brand — მწარმოებელი;
// - model — მოდელი;
// - year — გამოშვების წელი.
// კლასში შექმენი ორი მეთოდი:
// - start() — გამოიტანს, რომ კონკრეტული მანქანა დაიქოქა.
// - stop() — გამოიტანს, რომ კონკრეტული მანქანა გაჩერდა.
// შექმენი ორი შვილი კლასი:
// Car
// - დამატებითი თვისება: doors — კარების რაოდენობა.
// - მეთოდი: drive() — გამოიტანს, რომ მანქანა მოძრაობს.
// Motorcycle
// - დამატებითი თვისება: engine — ძრავის მოცულობა.
// - მეთოდი: wheelie() — გამოიტანს, რომ მოტოციკლი მოძრაობს უკანა ბორბლით.
// დავალება:
// 1. ორივე შვილი კლასი უნდა მემკვიდრეობდეს Vehicle-ისგან.
// 2. გამოიყენე super() მშობელი კლასის თვისებების მისაღებად.
// 3. შექმენი მინიმუმ ერთი Car და ერთი Motorcycle ობიექტი.
// 4. გამოიტანე ორივე ობიექტი მთლიანად.
// 5. გამოიძახე როგორც მშობელი, ასევე შვილი კლასების მეთოდები.

class Vehicle {
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log(`${this.brand} ${this.model} has started.`);
    }
    stop() {
        console.log(`${this.brand} ${this.model} has stopped.`);
    }
}

class Car extends Vehicle {
    constructor(brand, model, year, doors) {
        super(brand, model, year);
        this.doors = doors;
    }
    drive() {
        console.log(`${this.brand} ${this.model} is driving.`);
    }
}

class Motorcycle extends Vehicle {
    constructor(brand, model, year, engine) {
        super(brand, model, year);
        this.engine = engine;
    }
    wheelie() {
        console.log(`${this.brand} ${this.model} is doing a wheelie.`);
    }
}

let myCar = new Car("Toyota", "Camry", 2020, 4);
console.log(myCar);
myCar.start();
myCar.drive();
myCar.stop();

let myMotorcycle = new Motorcycle("Harley-Davidson", "Street 750", 2020, 750);
console.log(myMotorcycle);
myMotorcycle.start();
myMotorcycle.wheelie();
myMotorcycle.stop();

// 2)შექმენი მშობელი კლასი Person.
// კონსტრუქტორს გადაეცემა:
// - name
// - surname
// - age
// შექმენი მეთოდი introduce(), რომელიც გამოიტანს ადამიანის სრულ სახელსა და ასაკს.
// შექმენი ორი შვილი კლასი:
// Student
// - grade — კლასი, რომელშიც სწავლობს.
// - subject — საყვარელი საგანი.
// - მეთოდი study() — გამოიტანს, რომ მოსწავლე სწავლობს კონკრეტულ საგანს.
// Teacher
// - salary — ხელფასი.
// - subject — საგანი, რომელსაც ასწავლის.
// - მეთოდი teach() — გამოიტანს, რომ მასწავლებელი ასწავლის კონკრეტულ საგანს.
// დავალება:
// 1. გამოიყენე extends და super.
// 2. ორივე კლასში დაამატე საკუთარი თვისებები.
// 3. შექმენი ორი მოსწავლე და ორი მასწავლებელი.
// 4. გამოიძახე ყველა ობიექტის introduce() მეთოდი.
// 5. გამოიძახე თითოეული შვილი კლასის საკუთარი მეთოდი.


class Person {
    constructor(name, surname, age) {
        this.name = name;
        this.surname = surname;
        this.age = age;
    }
    introduce() {
        console.log(`Hello, my name is ${this.name} ${this.surname} and I am ${this.age} years old.`);
    }
}

class Student extends Person {
    constructor(name, surname, age, grade, subject) {
        super(name, surname, age);
        this.grade = grade;
        this.subject = subject;
    }
    study() {
        console.log(`${this.name} is studying ${this.subject}.`);
    }
}

class Teacher extends Person {
    constructor(name, surname, age, salary, subject) {
        super(name, surname, age);
        this.salary = salary;
        this.subject = subject;
    }
    teach() {
        console.log(`${this.name} is teaching ${this.subject}.`);
    }
}

let student1 = new Student("Andria", "Shanava", 16, 10, "Math");
let student2 = new Student("Nika", "Gogoladze", 17, 11, "Physics");
let teacher1 = new Teacher("Giorgi", "Kapanadze", 35, 2000, "Math");
let teacher2 = new Teacher("Ana", "Tsereteli", 30, 1800, "Physics");
student1.introduce();
student1.study();
student2.introduce();
student2.study();
teacher1.introduce();
teacher1.teach();
teacher2.introduce();
teacher2.teach();

// 3)შექმენი მშობელი კლასი Character.
// კონსტრუქტორის პარამეტრები:
// - name
// - health
// - level
// მეთოდები:
// - introduce() — გამოიტანს პერსონაჟის სახელსა და დონეს.
// - showHealth() — გამოიტანს პერსონაჟის ჯანმრთელობის რაოდენობას.
// შექმენი სამი შვილი კლასი:
// Warrior
// - weapon — იარაღის სახელი.
// - მეთოდი attack() — გამოიტანს, რომ მებრძოლი თავს ესხმის მოწინააღმდეგეს კონკრეტული იარაღით.
// Mage
// - magicType — მაგიის ტიპი.
// - მეთოდი castSpell() — გამოიტანს, რომ ჯადოქარი იყენებს კონკრეტული ტიპის მაგიას.
// Archer
// - arrowCount — ისრების რაოდენობა.
// - მეთოდი shoot() — გამოიტანს, რომ მშვილდოსანი ისვრის ისარს.
// დავალება:
// 1. სამივე კლასი უნდა მემკვიდრეობდეს Character-ისგან.
// 2. თითოეულ კლასში გამოიყენე super().
// 3. შექმენი თითოეული პერსონაჟის მინიმუმ ორი ობიექტი.
// 4. გამოიძახე მშობელი კლასის ორივე მეთოდი.
// 5. გამოიძახე თითოეული პერსონაჟის საკუთარი მეთოდი.
// 6. თითოეული ობიექტი გამოიტანე მთლიანად.

class Character {
    constructor(name, health, level) {
        this.name = name;
        this.health = health;
        this.level = level;
    }
    introduce() {
        console.log(`I am ${this.name}, a level ${this.level} character.`);
    }
    showHealth() {
        console.log(`${this.name}'s health is ${this.health}.`);
    }
}

class Warrior extends Character {
    constructor(name, health, level, weapon) {
        super(name, health, level);
        this.weapon = weapon;
    }
    attack() {
        console.log(`${this.name} attacks with ${this.weapon}.`);
    }
}

class Mage extends Character {
    constructor(name, health, level, magicType) {
        super(name, health, level);
        this.magicType = magicType;
    }
    castSpell() {
        console.log(`${this.name} casts a ${this.magicType} spell.`);
    }
}

class Archer extends Character {
    constructor(name, health, level, arrowCount) {
        super(name, health, level);
        this.arrowCount = arrowCount;
    }
    shoot() {
        console.log(`${this.name} shoots an arrow.`);
    }
}

let warrior1 = new Warrior("Giorgi", 100, 5, "Sword");
let warrior2 = new Warrior("Nika", 90, 4, "Axe");
let mage1 = new Mage("Ana", 80, 6, "Fire");
let mage2 = new Mage("Luka", 70, 5, "Ice");
let archer1 = new Archer("Mariam", 85, 4, 20);
let archer2 = new Archer("Gio", 75, 3, 15);

warrior1.introduce();
warrior1.showHealth();
warrior1.attack();
console.log(warrior1);

mage1.introduce();
mage1.showHealth();
mage1.castSpell();
console.log(mage1);

archer1.introduce();
archer1.showHealth();
archer1.shoot();
console.log(archer1);

// 4)შექმენი მშობელი კლასი LibraryItem.
// კონსტრუქტორი:
// - title
// - author
// - year
// მეთოდები:
// - showInfo() — გამოიტანს წიგნის ან ჟურნალის ინფორმაციას.
// - getAge() — დააბრუნებს, რამდენი წელი გავიდა გამოცემიდან. გამოიყენე return.
// შექმენი ორი შვილი კლასი:
// Book
// - pages — გვერდების რაოდენობა.
// - genre — ჟანრი.
// - მეთოდი read() — გამოიტანს, რომ წიგნს კითხულობენ.
// Magazine
// - issueNumber — გამოცემის ნომერი.
// - month — გამოცემის თვე.
// - მეთოდი open() — გამოიტანს ჟურნალის გახსნის შეტყობინებას.
// დავალება:
// 1. გამოიყენე მემკვიდრეობა.
// 2. ორივე შვილ კლასში დაამატე საკუთარი კონსტრუქტორი.
// 3. გამოიყენე super().
// 4. შექმენი მინიმუმ ორი წიგნი და ორი ჟურნალი.
// 5. ყველა ობიექტზე გამოიძახე showInfo().
// 6. გამოიძახე getAge() და მიღებული შედეგი გამოიტანე.
// 7. გამოიძახე შვილ კლასებში შექმნილი მეთოდები.


class LibraryItem {
    constructor(title, author, year) {
        this.title = title
        this.author = author
        this.year = year
    }
    showInfo() {
        console.log(`Title: ${this.title}, Author: ${this.author}, Year: ${this.year}`);
    }
    getAge() {
        return 2026 - this.year
    }
}

class Book extends LibraryItem {
    constructor(title, author, year, pages, genre) {
        super(title, author, year)
        this.pages = pages
        this.genre = genre
    }
    read() {
        console.log(`Reading ${this.title}`);
    }
}

class Magazine extends LibraryItem {
    constructor(title, author, year, issueNumber, month) {
        super(title, author, year)
        this.issueNumber = issueNumber
        this.month = month
    }
    open() {
        console.log(`Opening ${this.title} (Issue ${this.issueNumber})`);
    }
}

let book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald", 1925, 218, "Novel");
let book2 = new Book("1984", "George Orwell", 1949, 328, "Dystopian");
let magazine1 = new Magazine("National Geographic", "Various", 2020, 1, "January");
let magazine2 = new Magazine("Time", "Various", 2021, 2, "February");

book1.showInfo();
console.log(`Age: ${book1.getAge()} years`);
book1.read();

book2.showInfo();
console.log(`Age: ${book2.getAge()} years`);
book2.read();

magazine1.showInfo();
console.log(`Age: ${magazine1.getAge()} years`);
magazine1.open();

magazine2.showInfo();
console.log(`Age: ${magazine2.getAge()} years`);
magazine2.open();

// 5)შექმენი მშობელი კლასი Product.
// კონსტრუქტორი:
// - name
// - price
// - brand
// მეთოდები:
// - showInfo() — გამოიტანს პროდუქტის ინფორმაციას.
// - showPrice() — გამოიტანს პროდუქტის ფასს.
// შექმენი სამი შვილი კლასი:
// Phone
// - storage — მეხსიერება.
// - camera — კამერის მონაცემი.
// - მეთოდი takePhoto() — გამოიტანს, რომ ტელეფონი იღებს ფოტოს.
// Laptop
// - ram — ოპერატიული მეხსიერება.
// - processor — პროცესორი.
// - მეთოდი runProgram() — გამოიტანს, რომ ლეპტოპი პროგრამას უშვებს.
// Headphones
// - wireless — უსადენოა თუ სადენიანი.
// - battery — ელემენტის ხანგრძლივობა.
// - მეთოდი playMusic() — გამოიტანს, რომ ყურსასმენები უკრავს მუსიკას.
// დავალება:
// 1. შექმენი მშობელი და სამი შვილი კლასი.
// 2. გამოიყენე extends, constructor, super და this.
// 3. თითოეულ კლასში დაამატე საკუთარი თვისებები და მეთოდები.
// 4. შექმენი თითოეული პროდუქტის მინიმუმ ორი ობიექტი.
// 5. ყველა ობიექტზე გამოიძახე მშობელი კლასის მეთოდები.
// 6. გამოიძახე თითოეული შვილი კლასის საკუთარი მეთოდი.
// 7. ყველა ობიექტი გამოიტანე კონსოლში.

class Product {
    constructor(name, price, brand) {
        this.name = name
        this.price = price
        this.brand = brand
    }
    showInfo() {
        console.log(`Product: ${this.name}, Price: ${this.price}, Brand: ${this.brand}`);
    }
    showPrice() {
        console.log(`Price of ${this.name} is ${this.price}`);
    }
}

class Phone extends Product {
    constructor(name, price, brand, storage, camera) {
        super(name, price, brand)
        this.storage = storage
        this.camera = camera
    }
    takePhoto() {
        console.log(`${this.name} is taking a photo with ${this.camera} camera.`);
    }
}

class Laptop extends Product {
    constructor(name, price, brand, ram, processor) {
        super(name, price, brand)
        this.ram = ram
        this.processor = processor
    }
    runProgram() {
        console.log(`${this.name} ${this.processor} ${this.ram}`);
    }
}

class Headphones extends Product {
    constructor(name, price, brand, wireless, battery) {
        super(name, price, brand)
        this.wireless = wireless
        this.battery = battery
    }
    playMusic() {
        console.log(`${this.name} is playing music with ${this.battery} battery life.`);
    }
}

let phone1 = new Phone("iPhone 13", 999, "Apple", "128GB", "12MP");
let phone2 = new Phone("Galaxy S21", 799, "Samsung", "256GB", "108MP");
let laptop1 = new Laptop("MacBook Pro", 1299, "Apple", "16GB", "M1");
let laptop2 = new Laptop("Dell XPS 13", 999, "Dell", "8GB", "Intel i7");
let headphones1 = new Headphones("AirPods Pro", 249, "Apple", true, "24 hours");
let headphones2 = new Headphones("Sony WH-1000XM4", 349, "Sony", true, "30 hours");

phone1.showInfo();
phone1.showPrice();
phone1.takePhoto();

phone2.showInfo();
phone2.showPrice();
phone2.takePhoto();

laptop1.showInfo();
laptop1.showPrice();
laptop1.runProgram();

laptop2.showInfo();
laptop2.showPrice();
laptop2.runProgram();

headphones1.showInfo();
headphones1.showPrice();
headphones1.playMusic();

headphones2.showInfo();
headphones2.showPrice();
headphones2.playMusic();

