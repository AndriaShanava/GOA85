// - შექმენი Car კლასი.
// - constructor-ში მიიღე 4 პარამეტრი: brand, model, year, color.
// - თითოეული პარამეტრი შეინახე ობიექტის შესაბამის თვისებაში.

// კლასში დაამატე შემდეგი მეთოდები:
// - getInfo() — დააბრუნოს მანქანის სრული ინფორმაცია ერთი წინადადების სახით.
// - changeColor(newColor) — შეცვალოს მანქანის ფერი.
// - getAge() — დააბრუნოს მანქანის ასაკი (მიმდინარე წლიდან გამომდინარე).
// - startEngine() — გამოიტანოს კონსოლში შეტყობინება, რომ მანქანის ძრავა ჩაირთო.

// ამ შექმნილ მანქანის ობიექტზე:
// 1. გამოიძახე getInfo() და გამოიტანე შედეგი.
// 2. შეცვალე მანქანის ფერი changeColor() მეთოდით.
// 3. ცვლილების შემდეგ კვლავ გამოიძახე getInfo().
// 4. გამოიძახე getAge() და გამოიტანე მანქანის ასაკი.
// 5. გამოიძახე startEngine().

class Car{
    constructor(brand, model, year, color){
        this.brand = brand
        this.model = model
        this.year = year
        this.color = color
    }

    getInfo() {
        return `${this.year} ${this.brand} ${this.model} ${this.color}`;
    }

    changeColor(newColor) {
        this.color = newColor;
    }

    getAge() {
       return this.year
    }

    startEngine() {
        console.log("Engine started!");
    }
}

const car = new Car("mercedes", "Benz", 2020, "black");
console.log(car.getInfo());
car.changeColor("white");
console.log(car.getInfo());
console.log(car.getAge());
car.startEngine();