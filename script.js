function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(s => {
        s.classList.remove('active');
        // Resetăm animațiile de appear când ieșim dintr-o secțiune
        const animatedElements = s.querySelectorAll('.animate-appear');
        animatedElements.forEach(el => el.classList.remove('show'));
    });

    const activeSection = document.getElementById(sectionId);
    activeSection.classList.add('active');

    // Pornim animația de titlu (Typewriter)
    const subTitle = activeSection.querySelector('.sub-title');
    if (subTitle) {
        animateSubTitle(subTitle);
    }

    // Pornim animația de appear pentru imagini și text după un scurt delay
    setTimeout(() => {
        const animatedElements = activeSection.querySelectorAll('.animate-appear');
        animatedElements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('show');
            }, index * 200); // Apar pe rând, frumos
        });
    }, 300);
}

function startMainTypewriter() {
    const title = document.getElementById('typewriter');
    if(!title) return;
    const text = title.innerText;
    title.innerText = '';
    let i = 0;
    function type() {
        if (i < text.length) {
            title.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    type();
}

function animateSubTitle(element) {
    const text = element.innerText;
    element.innerText = '';
    let i = 0;
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 50);
        }
    }
    type();
}

document.addEventListener('DOMContentLoaded', () => {
    startMainTypewriter();
});