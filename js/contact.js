document.addEventListener('DOMContentLoaded', function() {
    // Verify EmailJS is loaded
    if (typeof emailjs === 'undefined') {
        console.error('EmailJS is not loaded!');
        return;
    }

    document.getElementById('contactForm').addEventListener('submit', function(event) {
        event.preventDefault();

        // Show loading state
        const submitBtn = event.target.querySelector('.submit-btn');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        // Get form data
        const templateParams = {
            to_name: 'Nadeem Ali',
            from_name: document.getElementById('name').value,
            reply_to: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        console.log('Sending email with params:', templateParams);

        // Send email using EmailJS
        emailjs.send('service_d5ko59s', 'template_q0gzx0a', templateParams)
            .then(function(response) {
                console.log('SUCCESS!', response.status, response.text);
                // Show success message
                const successMessage = document.getElementById('successMessage');
                successMessage.style.display = 'block';
                
                // Reset form
                event.target.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            })
            .catch(function(error) {
                console.error('FAILED...', error);
                // Show more detailed error message
                if (error.status === 404) {
                    alert('Email service configuration error. Please check your EmailJS account settings.');
                } else {
                    alert('Failed to send message. Error: ' + (error.text || 'Unknown error'));
                }
            })
            .finally(function() {
                // Reset button state
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            });
    });
}); 