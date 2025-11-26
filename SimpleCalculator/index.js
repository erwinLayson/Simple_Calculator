const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
console.log("\n========================= Simple Calculator =============================");
handleCalculation();

function handleCalculation() {
    console.log("\n")
    rl.question("Enter Calculation: ", (calculate) => {
        const validate = /^\d+(\s*[+\-%*/]\s*\d+)+$/

        if (!validate.test(calculate)) {
            console.log("\nEnter a valid Calculation!!!");
            handleCalculation();
            return;
        }

        const calculated = eval(calculate);
        console.log(`============Total: ${calculated} ===================`);
        handleCalculation()
    })
}

rl.on("close", () => {
    console.log("\n \n ================= Bye Bye Crocodile ===================");
})