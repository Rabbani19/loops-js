// ===============================
// for Loop Demo
// ===============================
function forLoopDemo() {
    console.log("FOR LOOP:");

    for (let i = 1; i <= 5; i++) {
        console.log(i);
    }
}


// ===============================
// while Loop Demo
// ===============================
function whileLoopDemo() {
    console.log("WHILE LOOP:");

    let i = 1;

    while (i <= 5) {
        console.log(i);
        i++;
    }
}


// ===============================
// do...while Demo
// ===============================
function doWhileDemo() {
    console.log("DO WHILE LOOP:");

    let i = 1;

    do {
        console.log(i);
        i++;
    } while (i <= 5);
}


// ===============================
// for...of Demo (Array)
// ===============================
function forOfDemo() {
    console.log("FOR...OF LOOP:");

    let fruits = ["Apple", "Mango", "Banana", "Orange"];

    for (let fruit of fruits) {
        console.log(fruit);
    }
}


// ===============================
// for...in Demo (Object)
// ===============================
function forInDemo() {
    console.log("FOR...IN LOOP:");

    let student = {
        name: "Yasir",
        course: "JavaScript",
        year: 2026
    };

    for (let key in student) {
        console.log(key + " : " + student[key]);
    }
}


// ===============================
// Break Example
// ===============================
function breakDemo() {
    console.log("BREAK EXAMPLE:");

    for (let i = 1; i <= 10; i++) {
        if (i === 6) {
            break;
        }
        console.log(i);
    }
}


// ===============================
// Continue Example
// ===============================
function continueDemo() {
    console.log("CONTINUE EXAMPLE:");

    for (let i = 1; i <= 5; i++) {
        if (i === 3) {
            continue;
        }
        console.log(i);
    }
}


// ===============================
// Nested Loop Pattern
// ===============================
function nestedLoopDemo() {
    console.log("NESTED LOOP PATTERN:");

    for (let i = 1; i <= 5; i++) {
        let pattern = "";

        for (let j = 1; j <= i; j++) {
            pattern += "* ";
        }

        console.log(pattern);
    }
}