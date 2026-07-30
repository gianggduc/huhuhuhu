document.addEventListener("DOMContentLoaded", function() {
    const container = document.getElementById('snow-container');
    if(!container) return;
    
    setInterval(() => {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Randomize dimensions to look like different pieces of confetti
        const width = Math.random() * 8 + 6; // 6px to 14px
        const height = Math.random() * 12 + 8; // 8px to 20px
        
        const left = Math.random() * 100;
        const duration = Math.random() * 4 + 4; // 4s to 8s falling duration
        
        confetti.style.width = width + 'px';
        confetti.style.height = height + 'px';
        confetti.style.left = left + 'vw';
        confetti.style.animationDuration = duration + 's';
        
        // Random slight rotation to make it look organic
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        container.appendChild(confetti);
        
        // Cleanup after fall
        setTimeout(() => {
            if(container.contains(confetti)) {
                confetti.remove();
            }
        }, duration * 1000);
    }, 300); // Create a confetti piece every 300ms
});
