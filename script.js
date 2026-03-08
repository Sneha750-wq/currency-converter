let input = document.getElementById("input");
let result = document.getElementById("result");
function append(v) {
    let rates = {
        US: 90.57,
        EU: 107.85,
        UK: 123.82,
        CA: 68.96
    };

    let amount = input.value;
    if (amount === "") {
        alert("Enter amount first");
        return;
    }

    result.innerHTML = (amount/rates[v]).toFixed(2);
}