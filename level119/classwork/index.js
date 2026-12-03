// 1)შექმენი ფუნქცია calculateScores(), რომელსაც ექნება შემდეგი პარამეტრები:
//   studentName — მოსწავლის სახელი.
//   subject — საგანი.
//   ...scores — მოსწავლის ყველა მიღებული ქულა.
// პირობები:
// 1. ფუნქციამ უნდა დაითვალოს ქულების ჯამი.
// 2. გამოთვალოს ქულების საშუალო არითმეტიკული.
// 3. თუ საშუალო ქულა 90 ან მეტია, დააბრუნოს "Excellent".
// 4. თუ საშუალო ქულა 70 ან მეტია, დააბრუნოს "Good".
// 5. სხვა შემთხვევაში დააბრუნოს "Needs Improvement".
// გამოიყენეთ for of ლუპი და resttt ოპპერატორიი.
// გამოიძახეთ ფუნქცია სამჯერ სხვადასხვა არგუმენტებით და ნახე კონსოლი

function calculateScores(studentName, subject, ...scores){
    let total = 0
    for (const i of scores) {
        total += i
    }
    const sum = total / scores.length;
    console.log(sum)
    if(sum >= 90){
        return "Excellent"
    } else if(sum >= 70){
        return "Good"
    } else {
        return "Needs Improvement"
    }
}

console.log(calculateScores("Nika", "Math", 95, 90, 85))
console.log(calculateScores("Andria", "English", 90, 80, 70))
console.log(calculateScores("Gio", "Programming", 60, 65, 55))
// 2)
const students = ["Goga", "Nika", "Ana", "Luka", "Mariam", "Gio"];
// პირობები:
// 1. დესტრუქტურიზაციის გამოყენებით პირველ ცვლადში შეინახე პირველი მოსწავლის სახელი.
// 2. მეორე ცვლადში შეინახე მეორე მოსწავლის სახელი.
// 3. დანარჩენი ყველა მოსწავლის სახელი შეინახე ...otherStudents ცვლადში.
// 4. დაბეჭდე სამივე შედეგი.
// 5. otherStudents სიაში დაამატე ახალი მოსწავლე "Saba" Spread Operator-ის გამოყენებით.

let [firstStudent, secondStudent, ...otherStudents] = students
console.log(firstStudent)
console.log(secondStudent)
console.log(otherStudents)
otherStudents = [...otherStudents, "Saba"]
console.log(otherStudents)

// 3)
const employee = {
    name: "Goga",
    age: 22,
    position: "Developer",
    salary: 3000,
    city: "Tbilisi",
    experience: 3
};
// პირობები:
// 1. დესტრუქტურიზაციის გამოყენებით ცალკე ცვლადებში შეინახე name და position.
// 2. დანარჩენი ყველა property შეინახე ...otherInfo ცვლადში.
// 3. დაბეჭდე name და position.
// 4. დაბეჭდე otherInfo.
// 5. შექმენი ახალი ობიექტი updatedEmployee, რომელშიც Spread Operator-ის გამოყენებით გადაიტან otherInfo-ს ყველა property-ს და დაამატებ ახალ property-ს department: "IT".

let { name, position, ...otherInfo } = employee
console.log(name)
console.log(position)
console.log(otherInfo)
let updatedEmployee = { ...otherInfo, department: "IT" }
console.log(updatedEmployee)
