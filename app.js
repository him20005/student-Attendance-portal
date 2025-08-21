// app.js

const showSignup = document.getElementById('showSignup');
const signupPopup = document.getElementById('signupPopup');
const closeSignup = document.getElementById('closeSignup');
const signupForm = document.getElementById('signupForm');

// Signup popup show karna
showSignup.addEventListener('click', function(event) {
    event.preventDefault();
    signupPopup.style.display = 'flex';
});

// Signup popup close karna
closeSignup.addEventListener('click', function() {
    signupPopup.style.display = 'none';
});

// Signup form submit hone par data lena aur console me print karna
signupForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const email = document.getElementById('signupEmail').value;
    const roll = document.getElementById('signupRoll').value;
    const course = document.getElementById('signupCourse').value;
    const section = document.getElementById('signupSection').value;
    const year = document.getElementById('signupYear').value;
    const password = document.getElementById('signupPassword').value;

    // Console me sabhi data print karna
    console.log('Signup Details:');
    console.log('Email:', email);
    console.log('Roll Number:', roll);
    console.log('Course:', course);
    console.log('Section:', section);
    console.log('Year:', year);
    console.log('Password:', password);

    // Form reset kar dena (optional)
    signupForm.reset();

    // Popup band kar dena (optional)
    signupPopup.style.display = 'none';

    // Yahan aap backend ko bhi call kar sakte hain data bhejne ke liye
});
