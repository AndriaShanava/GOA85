// 1)დავალება 1 — რიცხვების ანალიზი
// შექმენი ფუნქცია analyzeNumbers, რომელსაც გადაეცემა ორი სავალდებულო პარამეტრი: name და ...numbers.
// ფუნქციამ უნდა:
// 1. გამოიტანოს მოსწავლის სახელი.
// 2. გამოთვალოს გადაცემული რიცხვების ჯამი.
// 3. იპოვოს ყველაზე დიდი რიცხვი.
// 4. იპოვოს ყველაზე პატარა რიცხვი.
// გამოიძახე ფუნქცია მინიმუმ 5 რიცხვით.
// შემდეგ შექმენი ახალი მასივი და Spread-ის გამოყენებით მასში გადაიტანე არსებული რიცხვები და დაამატე კიდევ 2 რიცხვი.

function analyzeNumbers(name, ...numbers) {
    console.log(name)
    let sum = 0
    let max = numbers[0]
    let min = numbers[0]
    for (const i of numbers) {
        sum += i
        if (i > max) {
            max = i
        }
        if (i < min) {
            min = i
        }
    }
    console.log(sum)
    console.log(max)
    console.log(min)
}

analyzeNumbers("Nika", 10, 20, 30, 40, 50)
const newNumbers = [...analyzeNumbers("Andria", 15, 25, 35, 45, 55), 60, 70]


// 2)შექმენი ფუნქცია createCart, რომელსაც გადაეცემა:
// - მომხმარებლის სახელი;
// - ...products — პროდუქტების სახელები.
// ფუნქციამ უნდა დააბრუნოს ობიექტი, რომელშიც იქნება მომხმარებლის სახელი და პროდუქტების მასივი.
// შემდეგ:
// 1. შექმენი მეორე მასივი სხვა პროდუქტებით.
// 2. Spread-ის გამოყენებით გააერთიანე ორივე მასივი.
// 3. მიღებული მასივი გადასცი ფუნქციას და შექმენი ახალი კალათა.

function createCart(userName, ...products) {
    return {
        userName: userName,
        products: products
    }
}

const products= ["Product 1", "Product 2", "Product 3"]
const combinedProducts = [...products, "Product 4", "Product 5"]
const newCart = createCart("Andria", ...combinedProducts)


// 3)
const scores = [95, 88, 76, 92, 65, 100, 81];
// 1. დესტრუქტურიზაციის გამოყენებით შეინახე პირველი ორი ქულა ცალკე ცვლადებში.
// 2. დანარჩენი ქულები შეინახე ...rest-ის გამოყენებით.
// 3. შექმენი ახალი მასივი, რომელშიც Spread-ის გამოყენებით გადაიტან პირველ ორ ქულას და დაამატებ 10-ს.
// 4. ახალ მასივში დაამატე Rest-ით მიღებული ყველა ქულა.
// 5. გამოთვალე ახალი მასივის ჯამი.
 
let [firstScore, secondScore, ...restScores] = scores
let newScores = [firstScore, secondScore, 10, ...restScores]
let total = 0
for (const i of newScores) {
    total += i
}
console.log(total)

// 4)
const players = ["Goga", "Nika", "Luka", "Gio", "Saba", "Davit"];
// 1. დესტრუქტურიზაციით შეინახე პირველი მოთამაშე captain ცვლადში.
// 2. მეორე მოთამაშე შეინახე viceCaptain ცვლადში.
// 3. დანარჩენი მოთამაშეები შეინახე Rest-ის გამოყენებით.
// 4. შექმენი ახალი მასივი, სადაც Spread-ის გამოყენებით გადაიტან ყველა მოთამაშეს და ბოლოში დაამატებ "Giorgi".
// 5. შექმენი კიდევ ერთი მასივი, სადაც პირველი მოთამაშე იქნება "New Captain", ხოლო დანარჩენი მოთამაშეები ძველი მასივიდან Spread-ის გამოყენებით გადაიტანე.

let [captain, viceCaptain, ...otherPlayers] = players
let newPlayers = [...players, "Giorgi"]
let updatedPlayers = ["New Captain", ...otherPlayers]


// 5)
const user = {
    name: "Goga",
    age: 22,
    city: "Tbilisi",
    profession: "Developer",
    experience: 3,
    salary: 2500
};
// 1. დესტრუქტურიზაციის გამოყენებით ცალკე ცვლადებში შეინახე name და age.
// 2. დანარჩენი თვისებები შეინახე Rest-ის გამოყენებით.
// 3. შექმენი ახალი ობიექტი Spread-ის გამოყენებით, რომელშიც ყველა ძველი ინფორმაცია იქნება, მაგრამ salary იქნება 3500.
// 4. ახალ ობიექტს დაამატე isEmployed: true.

let { name, age, ...otherInfo } = user
let updatedUser = { ...user, salary: 3500, isEmployed: true }


// 7)
const phone = {
    brand: "Samsung",
    model: "S24",
    price: 2500,
    color: "Black",
    storage: 256,
    battery: 95
};
// 1. დესტრუქტურიზაციით შეინახე brand და model.
// 2. დანარჩენი თვისებები შეინახე Rest-ის გამოყენებით.
// 3. შექმენი ახალი ობიექტი Spread-ის გამოყენებით.
// 4. შეცვალე ტელეფონის ფასი 2200-ით.
// 5. შეცვალე ფერი "White"-ით.
// 6. დაამატე ახალი თვისება isAvailable: true.

let { brand, model, ...otherProperties } = phone
let updatedPhone = { ...phone, price: 2200, color: "White", isAvailable: true }

// 8)
const exam = {
    student: "Nika",
    subject: "JavaScript",
    scores: [90, 85, 95, 80, 100],
    teacher: "Goga",
    status: "Completed"
};
// შეასრულე:
// 1. ობიექტის დესტრუქტურიზაციით შეინახე student და scores.
// 2. დანარჩენი თვისებები შეინახე Rest-ის გამოყენებით.
// 3. მასივის დესტრუქტურიზაციით შეინახე პირველი ორი ქულა, დანარჩენი კი Rest-ში.
// 4. Spread-ის გამოყენებით შექმენი ახალი ქულების მასივი და დაამატე მასში 100.
// 5. Spread-ის გამოყენებით შექმენი ახალი ობიექტი, რომელშიც განახლებული ქულები იქნება.
// 6. შეცვალე status მნიშვნელობით "Excellent".

let { student, scores, ...otherExamInfo } = exam
let [firstScore, secondScore, ...restScores] = scores
let updatedScores = [...scores, 100]
let updatedExam = { ...exam, scores: updatedScores, status: "Excellent" }


// 9)
const employee = {
    name: "Giorgi",
    position: "Frontend Developer",
    salary: 3000,
    age: 25,
    skills: ["HTML", "CSS", "JavaScript", "React"],
    city: "Tbilisi"
};
// შეასრულე:
// 1. ობიექტის დესტრუქტურიზაციით შეინახე name და skills.
// 2. დანარჩენი თვისებები შეინახე Rest-ში.
// 3. მასივის დესტრუქტურიზაციით შეინახე პირველი ორი უნარი, დანარჩენი კი Rest-ში.
// 4. Spread-ის გამოყენებით შექმენი ახალი უნარების მასივი და დაამატე "Node.js" და "MongoDB".
// 5. Spread-ის გამოყენებით შექმენი ახალი თანამშრომლის ობიექტი.
// 6. შეცვალე ხელფასი 4000-ით და დაამატე ახალი თვისება isSenior: true.

let { name, skills, ...otherEmployeeInfo } = employee
let [firstSkill, secondSkill, ...restSkills] = skills
let updatedSkills = [...skills, "Node.js", "MongoDB"]
let updatedEmployee = { ...employee, salary: 4000, isSenior: true, skills: updatedSkills }

