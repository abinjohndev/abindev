// =========================================
// 1. 3D Mouse Tracking Logic
// =========================================
const tiltElements = document.querySelectorAll('.js-tilt');

tiltElements.forEach(element => {
    element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - (rect.width / 2);
        const y = e.clientY - rect.top - (rect.height / 2);
        
        const rotateX = -(y / 15); 
        const rotateY = (x / 15);

        element.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    element.addEventListener('mouseleave', () => {
        element.style.transition = 'transform 0.5s ease-out';
        element.style.transform = `rotateX(0deg) rotateY(0deg)`;
    });

    element.addEventListener('mouseenter', () => {
        element.style.transition = 'transform 0.1s ease-out';
    });
});

// =========================================
// 2. Floating Message Widget Logic
// =========================================
const chatToggleBtn = document.getElementById('chat-toggle-btn');
const chatCloseBtn = document.getElementById('chat-close-btn');
const chatWindow = document.getElementById('chat-window');
const dmForm = document.getElementById('dm-form');
const dmSuccess = document.getElementById('dm-success');

// Open/Close the chat window
chatToggleBtn.addEventListener('click', () => {
    chatWindow.classList.toggle('active');
});

// Close the chat window when clicking the 'X'
chatCloseBtn.addEventListener('click', () => {
    chatWindow.classList.remove('active');
});

// Handle the form submission
dmForm.addEventListener('submit', (e) => {
    e.preventDefault(); 
    
    // Hide form, show success message
    dmForm.style.display = 'none';
    dmSuccess.style.display = 'block';

    // Auto-close after 3 seconds and reset
    setTimeout(() => {
        chatWindow.classList.remove('active');
        
        setTimeout(() => {
            dmForm.reset();
            dmForm.style.display = 'block';
            dmSuccess.style.display = 'none';
        }, 300);
    }, 3000);
});