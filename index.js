const age = prompt("Please enter your age:");
        const messageElement = document.getElementById("Age-message");
        
        function CheckAge(age) {
        if (age >= 0 && age <= 12) {
            messageElement.textContent = "You are a child.";
        } else if (age >= 13 && age < 19) {
            messageElement.textContent = "You are a teenager.";
        } else if (age >= 20 && age < 35) {
            messageElement.textContent = "You are a young adult.";
        } else if (age >= 35 && age < 59) {
            messageElement.textContent = "You are a senior citizen.";
        } else {
            messageElement.textContent = "You are a senior citizen.";
        }
    }
    CheckAge(age);