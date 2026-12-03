// 4)
let character = {
    username: "Shadow",
    level: 15,
    stats: [100, 80, 45],
    weapons: ["Sword", "Bow", "Dagger"]
};
// დავალება:
// 1. Object Destructuring-ით მიიღეთ username, level, stats და weapons.
// 2. Array Destructuring-ით stats მასივიდან მიიღეთ:
//    - health
//    - energy
//    - damage
// 3. Array Destructuring-ით weapons მასივიდან მიიღეთ პირველი ორი იარაღი.
// 4. გამოიტანეთ პერსონაჟის სრული ინფორმაცია.
// 5. თუ health 50-ზე ნაკლებია, გამოიტანეთ "Low Health!", სხვა შემთხვევაში "Character is Ready!".

let { username, level, stats, weapons } = character
let [health, energy, damage] = stats
let [firstWeapon, secondWeapon] = weapons
if (health < 50) {
    console.log("Low Health!");
}
console.log(`Character Info:
Username: ${username}
Level: ${level}
Health: ${health}
Energy: ${energy}
Damage: ${damage}
Weapons: ${firstWeapon}, ${secondWeapon}`);


// 5)
let product = {
    title: "Gaming Laptop",
    price: 2500,
    specifications: ["16GB RAM", "512GB SSD", "RTX 4060"],
    colors: ["Black", "White", "Gray"]
};

// დავალება:
// 1. Object Destructuring-ით მიიღეთ title, price, specifications და colors.
// 2. specifications მასივიდან ცალკე ცვლადებში შეინახეთ სამივე მახასიათებელი.
// 3. colors მასივიდან შეინახეთ პირველი და მესამე ფერი.
// 4. კონსოლში გამოიტანეთ პროდუქტის სრული ინფორმაცია.
// 5. თუ ფასი 2000-ზე მეტია, გამოიტანეთ "Expensive Product", სხვა შემთხვევაში "Affordable Product".

let { title, price, specifications, colors } = product
let [ram, storage, gpu] = specifications
let [firstColor, , thirdColor] = colors
if (price > 2000) {
    console.log("Expensive Product");
}
console.log(`Product Info:
Title: ${title}
Price: ${price}
RAM: ${ram}
Storage: ${storage}
GPU: ${gpu}
First Color: ${firstColor}
Third Color: ${thirdColor}`);


// 6)
let school = {
    schoolName: "Future Academy",
    location: "Tbilisi",
    students: [
        ["Nika", 16, 90],
        ["Ana", 17, 95],
        ["Gio", 15, 75]
    ],
    subjects: ["Math", "English", "Programming"]
};

// დავალება:
// 1. Object Destructuring-ით მიიღეთ schoolName, location, students და subjects.
// 2. Array Destructuring-ით subjects მასივიდან შეინახეთ სამივე საგანი ცალკე ცვლადში.
// 3. students მასივიდან Array Destructuring-ის გამოყენებით მიიღეთ პირველი მოსწავლის სახელი, ასაკი და ქულა.
// 4. იგივე გააკეთეთ მეორე მოსწავლისთვის.
// 5. გამოიტანეთ სკოლის სახელი, მდებარეობა და ორივე მოსწავლის ინფორმაცია.
// 6. შეამოწმეთ, აქვს თუ არა პირველ მოსწავლეს 80-ზე მეტი ქულა.

let { schoolName, location, students, subjects } = school
let [math, english, programming] = subjects
let [firstStudent, secondStudent] = students
let [firstName, firstAge, firstScore] = firstStudent
let [secondName, secondAge, secondScore] = secondStudent
if (firstScore > 80) {
    console.log(`${firstName} has more than 80 points.`);
}
