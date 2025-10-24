        function validateForm() {
            let fullName = document.getElementById('fullname').value.trim();
            let email = document.getElementById('email').value.trim();
            let country = document.getElementById('country').value;
            let comment = document.getElementById('comment').value.trim();

            let isFormValid = true;

        
            if (fullName === "") {
                alert("Alert: Please enter your Full Name.");
                isFormValid = false;
            } 
            else if (email === "") {
                alert("Alert: Please enter your Email Address.");
                isFormValid = false;
            } 
            else if (country === "") {
                alert("Alert: Please select a Country from the list.");
                isFormValid = false;
            }
            else if (comment === "") {
                alert("Alert: Please enter your comments.");
                isFormValid = false;
            }
            

            if (isFormValid) {
                alert("Success! Form is filled and ready to submit.");
               
                return false; 
            } else {
                return false; 
            }
        }
    