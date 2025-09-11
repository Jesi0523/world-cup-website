const textarea = document.querySelector("textarea");

textarea.addEventListener('input', e => {
    // Altura mínima base
    const minHeight = 45;
    
    // Reset para que calcule bien el scrollHeight
    e.target.style.height = `${minHeight}px`;

    const newHeight = e.target.scrollHeight;

    // Ajusta entre el mínimo y el máximo (75px)
    if (newHeight > minHeight) {
        e.target.style.height = `${Math.min(newHeight, 75)}px`;
    } else {
        e.target.style.height = `${minHeight}px`;
    }
});
