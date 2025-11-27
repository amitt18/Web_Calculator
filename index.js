let inputLine = document.getElementById("input");
let outputLine = document.getElementById("output");
let historyBtn = document.getElementById("historyBtn");
let historyBox = document.getElementById("historyBox");
let historyList = document.getElementById("historyList");

let inputValue = "";
let history = [];
document.querySelectorAll("button").forEach(btn =>{
    btn.addEventListener("click",() =>{
        let val = btn.innerText;
        if(val==="="){
            try{
                let result = eval(inputValue);
                outputLine.innerText = result;
                history.unshift(inputValue + "= "+result);
                if(history.length>3) history.pop();
                updateHistory();
            }
            catch{
                outputLine.innerText = "Error";
            }
        }
        else if(val ==="C"){
            inputValue = "";
            inputLine.innerText = "";
            outputLine.innerText = "";
        }
         else if(val ==="B"){
            inputValue = inputValue.slice(0,-1);
            inputLine.innerText = inputValue;
           
        }
        else if (val === "x²") {
            inputValue += "**2";
            inputLine.innerText = inputValue;
        }
        else if (val === "√") {
            inputValue += "Math.sqrt(";
            inputLine.innerText = inputValue;
        }

        else if (val === "xʸ") {
            inputValue += "**";
            inputLine.innerText = inputValue;
        }

        else if (val === "π") {
            inputValue += "3.14159";
            inputLine.innerText = inputValue;
        }
        else if (val === "History") {
            historyBox.style.display =
                historyBox.style.display === "block" ? "none" : "block";
        }

        else {
            inputValue += val;
            inputLine.innerText = inputValue;
        }
    })
})
function updateHistory() {
    historyList.innerHTML = "";
    history.forEach(item => {
        let li = document.createElement("li");
        li.innerText = item;
        historyList.appendChild(li);
    });
}