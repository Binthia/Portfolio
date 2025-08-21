const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    
    
const roles = ["Web Developer", "Frontend Developer", "Software Developer"];
let roleIndex = 0;
let charIndex = 0;
const element = document.getElementById("dynamic");

function typeText() {
    const currentRole = roles[roleIndex];
    if (charIndex < currentRole.length) {
        element.textContent += currentRole.charAt(charIndex);
        charIndex++;
        setTimeout(typeText, 100); 
    } else {
        setTimeout(eraseText, 1500); 
    }
}

function eraseText() {
    if (charIndex > 0) {
        element.textContent = element.textContent.slice(0, -1);
        charIndex--;
        setTimeout(eraseText, 50); 
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeText, 300); 
    }
}

typeText();
