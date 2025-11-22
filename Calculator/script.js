let display = document.getElementById("display");
let buttons = document.querySelectorAll(".btn");
let historyList = document.getElementById("history-list");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.getAttribute("data-value");

        if (value === "C") {
            display.value = "";
        } 
        else if (value === "=") {
            try {
                let result = eval(display.value);

                let item = document.createElement("li");
                item.textContent = `${display.value} = ${result}`;
                historyList.prepend(item);

                display.value = result;
            } 
            catch {
                display.value = "Error";
            }
        } 
        else {
            display.value += value;
        }
    });
});
