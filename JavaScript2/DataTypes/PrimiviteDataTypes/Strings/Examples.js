let username = "sirisha_n";
if (username.length > 12) {
  console.log("Username too long!");
}

let email = "User123@GMAIL.COM".toLowerCase();
console.log(email); // "user123@gmail.com"

let msg = "You won 1 lakh rupees!";
if (msg.includes("won")) {
  console.log("Suspicious message");
}

let emailAddress = "testgmail.com";
if (emailAddress.indexOf("@") === -1) {
  console.log("Invalid email");
}

let phone = "+91-9876543210";
let countryCode = phone.slice(0, 3);  
console.log(countryCode); // +91

