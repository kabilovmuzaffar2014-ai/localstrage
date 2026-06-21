
localStorage.setItem("name", "Muzaffar Kabilov");
localStorage.setItem("teacher", "Azim Kurbanov");

sessionStorage.setItem("coin", "1800");
sessionStorage.setItem("xp", "300");


let name = localStorage.getItem("name");
let teacher = localStorage.getItem("teacher");

let coin = sessionStorage.getItem("coin");
let xp = sessionStorage.getItem("xp");


document.querySelector(".h21").textContent = name;
document.querySelector(".h41").textContent = `nF-3063 | ${teacher}`;

document.querySelectorAll(".pp")[0].textContent = coin;
document.querySelectorAll(".pp")[1].textContent = xp;