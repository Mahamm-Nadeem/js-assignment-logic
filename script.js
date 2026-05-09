// --- ASSIGNMENT 02 SMART SHOPPING CART SYSTEM ---
function assignment01() {
    var items = ["Watch", "Shoes", "Cap", "Bracelet"];
    var prices = [25000, 10000, 250, 250];
    
    
    var menuText = "Select a product by number:\n";
    for (var i = 0; i < items.length; i++) {
        menuText += (i + 1) + ". " + items[i] + " (Rs. " + prices[i] + ")\n";
    }

    
    var menu = prompt(menuText);
    var quantity = prompt("How many do you want to buy?");

    var itemIndex = Number(menu) - 1;
    var qty = Number(quantity);

    if (itemIndex >= 0 && itemIndex < items.length && qty > 0) {
        
        var subtotal = prices[itemIndex] * qty;

        
        var tax = subtotal * 0.05;
        var totalWithTax = subtotal + tax;

        
        var deliveryCharges;
        if (totalWithTax > 5000) {
            deliveryCharges = 0;
        } else {
            deliveryCharges = 200;
        }

        
        var finalBill = totalWithTax + deliveryCharges;

        
        alert("--- Receipt ---\n" +
              "Product: " + items[itemIndex] + "\n" +
              "Quantity: " + qty + "\n" +
              "Subtotal: Rs. " + subtotal + "\n" +
              "Tax (5%): Rs. " + tax + "\n" +
              "Delivery: " + (deliveryCharges === 0 ? "Free" : "Rs. " + deliveryCharges) + "\n" +
              "------------------\n" +
              "Total Bill: Rs. " + finalBill);
              
    } else {
        alert("Invalid selection or quantity. Please try again!");
    }
}

// --- ASSIGNMENT 02 STUDENT PERFORMANCE SYSTEM ---
function assignment02() {
    var students = ["Ali", "Sara", "Zain", "Hadiya"]; 
    var marks = [90, 82, 70, 88]; 
    
    
    var reportText = "--- Student Performance Report ---\n\n";

    
    for (var i = 0; i < students.length; i++) {
        
        
        var grade;
        if (marks[i] >= 85) {
            grade = "A";
        } else if (marks[i] >= 70) {
            grade = "B";
        } else if (marks[i] >= 60) {
            grade = "C";
        } else {
            grade = "Fail";
        }

        
        var scholarshipStatus = (marks[i] >= 85) ? "Eligible" : "Not Eligible";

        
        reportText += "Name: " + students[i] + 
                      " | Marks: " + marks[i] + 
                      " | Grade: " + grade + 
                      " | Scholarship: " + scholarshipStatus + "\n";
    }
    
    
    alert(reportText);
}


// --- ASSIGNMENT 03 CONTACT SEARCH SYSTEM ---
function assignment03() {
    var names = ["Maham","Subhan","Hadiya", "Hania", "Aisha"];
    var phoneNumbers = ["0314-6916449","0300-1112223", "0300-4445556", "0300-7778889", "0300-9990001"];

    
    var searchName = prompt("Enter the name you want to search for:");
    
    
    var found = false;

    
    for (var i = 0; i < names.length; i++) {
        if (names[i].toLowerCase() === searchName.toLowerCase()) {
            
            alert("Contact Found!\nName: " + names[i] + "\nPhone: " + phoneNumbers[i]);
            found = true;
            break; 
        }
    }

    
    if (found === false) {
        alert("Contact Not Found");
    }
}



// --- ASSIGNMENT 04 QUIZ APPLICATION ---
function assignment04() {
    var questions = [
        "What is 5 + 5?",
        "What is the capital of Pakistan?",
        "Which language is used for web styling?"
    ];
    var correctAnswers = ["10", "Islamabad", "CSS"];
    
    var score = 0; 


    for (var i = 0; i < questions.length; i++) {
        var userAnswer = prompt("Question " + (i + 1) + ": " + questions[i]);

        
        if (userAnswer !== null && userAnswer.toLowerCase() === correctAnswers[i].toLowerCase()) {
            score++; 
        }
    }

    
    var resultMessage;
    if (score === questions.length) {
        resultMessage = "Excellent!";
    } else if (score >= 1) {
        resultMessage = "Good";
    } else {
        resultMessage = "Try Again";
    }

    alert("Your Score: " + score + "/" + questions.length + "\nResult: " + resultMessage);
}



// --- ASSIGNMENT 05 NUMBER GUESSING ---
function assignment05() {
    var targetNumber = Math.floor(Math.random() * 10) + 1;
    
    var attempts = 3;
    var won = false;

    alert("Welcome to the Number Guessing Game!\nI have picked a number between 1 and 10. You have 3 attempts.");


    for (var i = 1; i <= attempts; i++) { 
        var guess = prompt("Attempt " + i + ": Enter your guess (1-10):");

        
        if (Number(guess) === targetNumber) {
            alert("You Win!");
            won = true;
            break;
        } else {
            if (i < attempts) {
                alert("Wrong! Try again.");
            }
        }
    }

    if (!won) {
        alert("Better Luck Next Time! \nThe number was: " + targetNumber);
    }
}