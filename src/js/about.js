//*  ======================================================
const refs = {
    textDescElem: document.querySelector('.main-about__description')
}
//*  ======================================================
const mediaMobile = window.matchMedia('(max-width: 764px)');
const text = refs.textDescElem.textContent.trim();
const endIndex = text.indexOf('applications.')

// Media
function media(e) {
    if (e.matches) {
        console.log(text);
        const changeText = text.slice(0, endIndex + 'applications.'.length);
        refs.textDescElem.textContent = changeText;
    } else {
        refs.textDescElem.textContent = text;
    }
}

media(mediaMobile);
mediaMobile.addEventListener('change', media);

//*  ======================================================