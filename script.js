let btn = document.getElementById("btn");

btn.onclick = function () {
    let login = document.getElementById("login").value;
    let password = document.getElementById("password").value;

    localStorage.setItem("login", login);
    localStorage.setItem("password", password);

    alert("Ma'lumot saqlandi!");
};
let login = document.getElementById("login");
let password = document.getElementById("password");
let btn = document.getElementById("btn");

// Oldingi saqlangan loginni chiqarish
login.value = localStorage.getItem("login") || "";

// Inputlar to'lganda button yonadi
function tekshir() {
    if (login.value.trim() !== "" && password.value.trim() !== "") {
        btn.style.background = "#F0400F";
        btn.disabled = false;
    } else {
        btn.style.background = "#F69E86";
        btn.disabled = true;
    }
}

tekshir();

login.addEventListener("input", tekshir);
password.addEventListener("input", tekshir);

btn.addEventListener("click", function (e) {
    e.preventDefault();

    // LocalStorage ga login saqlash
    localStorage.setItem("login", login.value);

    // SessionStorage ga parol saqlash
    sessionStorage.setItem("password", password.value);

    window.location.href = "1index.html";
});

