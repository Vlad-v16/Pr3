"use strict";

console.log("\n--- Самостійне завдання 4.1: Бібліотека користувачів ---");

class User {
    constructor(name, age, profession) {
        this._name = name;
        this._age = age;
        this.profession = profession;
    }

    get age() {
        return this._age;
    }

    set age(newAge) {
        if (typeof newAge === "number" && newAge > 0) {
            this._age = newAge;
        } else {
            console.error("Помилка ініціалізації: некоректний вік.");
        }
    }

    display() {
        return `[Користувач]\nІм'я: ${this._name}\nВік: ${this._age}\nПрофесія: ${this.profession}`;
    }
}

class Admin extends User {
    constructor(name, age, profession, role) {
        super(name, age, profession);
        this.role = role;
    }

    display() {
        return `[Адміністратор]\nІм'я: ${this._name}\nВік: ${this._age}\nПрофесія: ${this.profession}\nРоль: ${this.role}`;
    }
}

function runUserLibrary() {
    alert("Ласкаво просимо до 'Бібліотеки користувачів'! Давайте створимо картку користувача та адміна.");

    let userName = prompt("Введіть ім'я Користувача:");
    if (userName === null) return;

    let userAgeInput, userAge;
    do {
        userAgeInput = prompt(`Введіть вік користувача ${userName} (має бути числом більше 0):`);
        if (userAgeInput === null) return;
        userAge = Number(userAgeInput);
        if (isNaN(userAge) || userAge <= 0 || userAgeInput.trim() === "") {
            alert("Помилка! Будь ласка, введіть коректне додатне число.");
        }
    } while (isNaN(userAge) || userAge <= 0 || userAgeInput.trim() === "");

    let userProf = prompt("Введіть професію користувача:");
    if (userProf === null) return;

    const newUser = new User(userName, userAge, userProf);

    let adminName = prompt("Введіть ім'я Адміністратора:");
    if (adminName === null) return;

    let adminAgeInput, adminAge;
    do {
        adminAgeInput = prompt(`Введіть вік адміністратора ${adminName} (число більше 0):`);
        if (adminAgeInput === null) return;
        adminAge = Number(adminAgeInput);
        if (isNaN(adminAge) || adminAge <= 0 || adminAgeInput.trim() === "") {
            alert("Помилка! Будь ласка, введіть коректне додатне число.");
        }
    } while (isNaN(adminAge) || adminAge <= 0 || adminAgeInput.trim() === "");

    let adminProf = prompt("Введіть професію адміністратора:");
    if (adminProf === null) return;

    let adminRole = prompt("Введіть роль адміністратора (наприклад: Superadmin, Moderator):");
    if (adminRole === null) return;

    const newAdmin = new Admin(adminName, adminAge, adminProf, adminRole);

    const finalResult = `--- Створені об'єкти (Результат) ---\n\n${newUser.display()}\n\n${newAdmin.display()}`;
    alert(finalResult);
    console.log(finalResult);
}

console.log("\n--- Самостійне завдання 4.2: Власний проєкт ООП ---");

class Product {
    constructor(title, price) {
        this.title = title;
        this._price = price;
    }

    get price() {
        return this._price;
    }

    set price(newPrice) {
        if (newPrice >= 0) {
            this._price = newPrice;
        } else {
            console.error("Ціна не може бути від'ємною!");
        }
    }

    calculateFinalPrice() {
        return this._price;
    }

    getInfo() {
        return `${this.title} - Базова ціна: ${this.calculateFinalPrice().toFixed(2)} грн`;
    }
}

class DiscountedProduct extends Product {
    constructor(title, price, discountPercent) {
        super(title, price);
        this.discountPercent = discountPercent;
    }

    calculateFinalPrice() {
        const discountAmount = this._price * (this.discountPercent / 100);
        return this._price - discountAmount;
    }

    getInfo() {
        return `${this.title} [Знижка ${this.discountPercent}%] - Фінальна ціна: ${this.calculateFinalPrice().toFixed(2)} грн (Замість: ${this._price} грн)`;
    }
}

function runShopProject() {
    alert("Запуск власного проєкту ООП: 'Система онлайн-замовлень товарів'.");

    let prodTitle = prompt("[Товар 1] Введіть назву стандартного товару (наприклад, Ноутбук):");
    if (prodTitle === null) return;

    let prodPriceInput, prodPrice;
    do {
        prodPriceInput = prompt(`[Товар 1] Введіть ціну для '${prodTitle}':`);
        if (prodPriceInput === null) return;
        prodPrice = Number(prodPriceInput);
        if (isNaN(prodPrice) || prodPrice < 0 || prodPriceInput.trim() === "") {
            alert("Ціна має бути невід'ємним числом!");
        }
    } while (isNaN(prodPrice) || prodPrice < 0 || prodPriceInput.trim() === "");

    const simpleProduct = new Product(prodTitle, prodPrice);

    let discTitle = prompt("[Товар 2] Введіть назву акційного товару (наприклад, Смартфон):");
    if (discTitle === null) return;

    let discPriceInput, discPrice;
    do {
        discPriceInput = prompt(`[Товар 2] Введіть базову ціну для '${discTitle}':`);
        if (discPriceInput === null) return;
        discPrice = Number(discPriceInput);
        if (isNaN(discPrice) || discPrice < 0 || discPriceInput.trim() === "") {
            alert("Ціна має бути невід'ємним числом!");
        }
    } while (isNaN(discPrice) || discPrice < 0 || discPriceInput.trim() === "");

    let percentInput, percent;
    do {
        percentInput = prompt(`[Товар 2] Введіть відсоток знижки для '${discTitle}' (від 0 до 100):`);
        if (percentInput === null) return;
        percent = Number(percentInput);
        if (isNaN(percent) || percent < 0 || percent > 100 || percentInput.trim() === "") {
            alert("Відсоток має бути числом від 0 до 100!");
        }
    } while (isNaN(percent) || percent < 0 || percent > 100 || percentInput.trim() === "");

    const saleProduct = new DiscountedProduct(discTitle, discPrice, percent);

    const shopSummary = `--- Результат роботи системи замовлень ---\n\n${simpleProduct.getInfo()}\n${saleProduct.getInfo()}`;
    alert(shopSummary);
    console.log(shopSummary);
}