// 1. Form Submit ka logic (Contact page ke liye)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        const submission = { name, email, message };

        let submissions = JSON.parse(localStorage.getItem('formSubmissions')) || [];
        submissions.push(submission);
        localStorage.setItem('formSubmissions', JSON.stringify(submissions));

        contactForm.reset();
        alert("Form submitted successfully!");
    });
}

// 2. Data Display ka logic (Submissions page ke liye)
function displaySubmissions() {
    const submissionsGrid = document.getElementById('submissionsGrid');
    if (!submissionsGrid) return; // Agar ye page par grid nahi hai toh function ruk jaye

    const submissions = JSON.parse(localStorage.getItem('formSubmissions')) || [];

    if (submissions.length === 0) {
        submissionsGrid.innerHTML = '<p>No submissions found. Please fill the form first!</p>';
    } else {
        submissionsGrid.innerHTML = submissions.map(item => `
            <div class="feature-card">
                <h3>${item.name}</h3>
                <p><strong>Email:</strong> ${item.email}</p>
                <p>${item.message}</p>
            </div>
        `).join('');
    }
}