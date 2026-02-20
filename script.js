let coin = document.getElementById("flip-button");
let result = document.getElementById("result");
let tail = 1;
let head = 0;

coin.addEventListener("click", function() {
    coin.classList.add("flipping");
    
    let randomNumber = Math.floor(Math.random() * 2);
    if (randomNumber === head) {
        result.textContent = "Head !";
    } else if (randomNumber === tail) {
        result.textContent = "Tail !";
    }
    else {
        result.textContent = "Error !";
    }
    
    setTimeout(function() {
        coin.classList.remove("flipping");
    }, 1000);
}
);