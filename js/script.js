const hastaTab = document.getElementById("hasta-tab");
const doktorTab = document.getElementById("doktor-tab");

const loginLabel = document.getElementById("login-label");
const loginIdentifier = document.getElementById("login-identifier");

const registerLink = document.getElementById("register-link");

if (hastaTab && doktorTab) {

    hastaTab.addEventListener("click", function(){

        hastaTab.classList.add("active");
        doktorTab.classList.remove("active");

        loginLabel.textContent = "E-posta";

        loginIdentifier.type = "email";
        loginIdentifier.name = "email";
        loginIdentifier.value = "";

        registerLink.style.display = "block";

    });

    doktorTab.addEventListener("click", function(){

        doktorTab.classList.add("active");
        hastaTab.classList.remove("active");

        loginLabel.textContent = "Personel Numarası";

        loginIdentifier.type = "text";
        loginIdentifier.name = "personel_no";
        loginIdentifier.value = "";

        registerLink.style.display = "none";

    });

}