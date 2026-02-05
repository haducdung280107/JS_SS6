let Original = ["JavaScript", 0, null, true, 7, " "];

let Filtered = [];
for (let i = 0; i < Original.length; i++) {
    if (Original[i]) {
        Filtered.push(Original[i]);
    }
}

console.log(Filtered);