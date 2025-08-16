function validateForm() {
                var username = document.getElementById("username").value;
                var password = document.getElementById("password").value;
                var validUsername = "Hruthik";
                var validPassword = "1234";
   
                if (username === validUsername && password === validPassword) {
                   
                    alert("Login successful!");
              
                   
                }
                else {
                   
                    document.getElementById("error-message").innerText = "Invalid username or password";
                }
            }