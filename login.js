$(document).ready(function () {

    $("#submit").click(function (e) {

        e.preventDefault(); // stop page refresh

        var email = $("#email").val().trim();
        var password = $("#password").val().trim();

        // ===== CHECK EMPTY FIELDS =====
        if (email === "" && password === "") {

            Swal.fire({
                icon: "warning",
                title: "Missing Fields",
                text: "Please enter Username and Password"
            });

        }
        else if (email === "") {

            Swal.fire({
                icon: "warning",
                title: "Username Required",
                text: "Please enter your Username"
            });

        }
        else if (password === "") {

            Swal.fire({
                icon: "warning",
                title: "Password Required",
                text: "Please enter your Password"
            });

        }
        else {

            // ===== GET REGISTERED USER FROM localStorage =====
            var storedUser = JSON.parse(localStorage.getItem("registeredUser"));

            if (storedUser === null) {

                Swal.fire({
                    icon: "error",
                    title: "No Account Found",
                    text: "Please register first."
                });

            }
            else if (email === storedUser.gmail) {

                Swal.fire({
                    icon: "success",
                    title: "Login Successful",
                    text: "Welcome, " + storedUser.firstname + "!"
                });

                // Optional redirect
                // window.location.href = "index.html";

            }
            else {

                Swal.fire({
                    icon: "error",
                    title: "Login Failed",
                    text: "Incorrect Username"
                });

            }
        }
    });
});
