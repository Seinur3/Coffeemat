//Listen for form submission
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); //prevents page refresh and default form behavior
  
    //Get values from input fields
    let email = document.getElementById('email').value;
    let message = document.getElementById('message').value;
  
    //Regular expression for validating email format 
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    //Check whether the email matches the required format
    if (!emailPattern.test(email)) {
      alert('Wrong email format!');
      return; //Stop form submission
    }
  
    //Check whether the message is long enough
    if (message.length < 20) {
      alert('Message should have at least 20 symbols.');
      return; //Stop if message is too short
    }
  
    //Everything is correct = > show success message
    alert('Form sent successfully!');
  });
  