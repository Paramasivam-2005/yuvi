const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function randomEven() {
    let nums = [2, 4, 6, 8, 10, 12, 14, 16];
    return nums[Math.floor(Math.random() * nums.length)];
}

function printLine(size) {
    let line = "   +";
    for (let i = 0; i < size; i++) {
        line += "----+";
    }
    console.log(line);
}

function printTable(arr, highlight = -1) {
    let size = arr.length;

    let head = "    ";
    for (let i = 0; i < size; i++) {
        head += i.toString().padStart(2, "0") + "  ";
    }
    console.log(head);

    printLine(size);

    for (let i = 0; i < size; i++) {
        let row = i.toString().padStart(2, "0") + " |";

        for (let j = 0; j < size; j++) {

            if (arr[i][j] == highlight) {
                row += "[" + arr[i][j].toString().padStart(2, " ") + "]|";
            } else {
                row += " " + arr[i][j].toString().padStart(2, " ") + " |";
            }

        }

        console.log(row);
        printLine(size);
    }
}

function askSize() {
    rl.question("Enter array size (for P×P array): ", function (input) {

        let size = parseInt(input);

        if (isNaN(size) || size <= 0) {
            console.log("Invalid input. Enter a positive number.\n");
            askSize();
            return;
        }

        let arr = [];

        for (let i = 0; i < size; i++) {
            arr[i] = [];
            for (let j = 0; j < size; j++) {
                arr[i][j] = randomEven();
            }
        }

        console.log("\nGenerated 2D array:\n");
        printTable(arr);

        askNumber(arr);

    });
}

function askNumber(arr) {

    rl.question("\nEnter a number to highlight (even number 2-16): ", function (input) {

        let num = parseInt(input);

        if (
            isNaN(num) ||
            num < 2 ||
            num > 16 ||
            num % 2 != 0
        ) {
            console.log("Invalid input. Enter an even number between 2 and 16.\n");
            askNumber(arr);
            return;
        }

        let count = 0;

        for (let i = 0; i < arr.length; i++) {
            for (let j = 0; j < arr.length; j++) {
                if (arr[i][j] == num) {
                    count++;
                }
            }
        }

        console.log("\nHighlighted Table:\n");
        printTable(arr, num);

        console.log("\n" + num + " occurred " + count + " time(s).");

        rl.close();

    });

}

askSize();