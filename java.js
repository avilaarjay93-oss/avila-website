sessionStorage.removeItem("userStack");

document.addEventListener("DOMContentLoaded", function () {

    const registerBtn = document.getElementById("registerBtn");
    const stackList = document.getElementById("stackList");

    // ===== LOAD STACK FROM localStorage =====
    let userStack = JSON.parse(sessionStorage.getItem("userStack")) || [];

    displayStack();

    registerBtn.addEventListener("click", function () {

        let first  = document.getElementById("firstname").value.trim();
        let middle = document.getElementById("middle").value.trim();
        let last   = document.getElementById("lastname").value.trim();
        let age    = document.getElementById("age").value.trim();
        let gmail  = document.getElementById("gmail").value.trim();

        if (first === "" || last === "" || age === "" || gmail === "") {
            Swal.fire({
                icon: "warning",
                title: "Missing Fields",
                text: "Please fill in all required fields!"
            });
            return;
        }

        // ===== CREATE USER OBJECT =====
        let userData = {
            firstname: first,
            middle: middle,
            lastname: last,
            age: age,
            gmail: gmail
        };

        // ===== STACK PUSH =====
        userStack.push(userData);

        // ===== SAVE STACK =====
        sessionStorage.setItem("userStack", JSON.stringify(userStack));

        Swal.fire({
            icon: "success",
            title: "Registered!",
            text: first + " added"
        });

        displayStack();
        clearInputs();
    });

    // ===== DISPLAY USER INFO (First Name to Gmail) =====
    function displayStack() {
        stackList.innerHTML = "";

        for (let i = userStack.length - 1; i >= 0; i--) {

            let user = userStack[i];

            stackList.innerHTML += `
                <div style="border-bottom:1px solid #ddd; margin-bottom:6px; padding-bottom:4px;">
                    <b>First Name:</b> ${user.firstname} <br>
                    <b>Middle Initial:</b> ${user.middle || "-"} <br>
                    <b>Last Name:</b> ${user.lastname} <br>
                    <b>Age:</b> ${user.age} <br>
                    <b>Gmail:</b> ${user.gmail}
                </div>
            `;
        }
    }

    function clearInputs() {
        document.getElementById("firstname").value = "";
        document.getElementById("middle").value = "";
        document.getElementById("lastname").value = "";
        document.getElementById("age").value = "";
        document.getElementById("gmail").value = "";
    }

});
