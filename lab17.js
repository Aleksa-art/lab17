let age = prompt("Ваш вік:");

if (age < 7) {
    console.log("Дитина");
} else if (age >= 12 && age < 16) {
    console.log("Підліток");
} else {
    console.log("Доросла особа");
}

for (let i = 1; i <= 15; i++) {
    console.log(i);
}

for (let i = 1; i <= 10; i++) {
    for (let j = 1; j <= 10; j++) {
        console.log(i + " * " + j + " = " + (i * j));
    }
}