function setLanguage(lang){

    document
        .querySelectorAll('.en, .ja')
        .forEach(el => {

            el.classList.remove('show');
            el.classList.remove('show-inline');

        });

    document
        .querySelectorAll('.lang-btn')
        .forEach(btn => {

            btn.classList.remove('active-lang');

        });

    document
        .querySelectorAll(`[data-lang="${lang}"]`)
        .forEach(btn => {

            btn.classList.add('active-lang');

        });

    document
        .querySelectorAll('.' + lang)
        .forEach(el => {

            if(el.tagName.toLowerCase() === 'span'){
                el.classList.add('show-inline');
            }
            else{
                el.classList.add('show');
            }

        });

    document.documentElement.lang = lang;

    localStorage.setItem(
        'enora_lang',
        lang
    );
}

document
    .querySelectorAll('.lang-btn')
    .forEach(btn => {

        btn.addEventListener('click', () => {

            setLanguage(
                btn.dataset.lang
            );

        });

    });

const savedLang =
localStorage.getItem('enora_lang');

const browserLang =
navigator.language.startsWith('ja')
? 'ja'
: 'en';

setLanguage(
    savedLang || browserLang
);

const menuToggle =
document.getElementById('menuToggle');

const mainNav =
document.getElementById('mainNav');

menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    mainNav.classList.toggle('open');
    menuToggle.classList.toggle('open');
    menuToggle.setAttribute(
        'aria-expanded',
        mainNav.classList.contains('open')
    );
});

document.addEventListener('click', (event) => {
    const clickedInsideMenu =
        mainNav.contains(event.target);
    const clickedMenuButton =
        menuToggle.contains(event.target);
    if(
        !clickedInsideMenu &&
        !clickedMenuButton
    ){
        mainNav.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute(
            'aria-expanded',
            'false'
        );
    }
});

document
.querySelectorAll('#mainNav a')
.forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute(
            'aria-expanded',
            'false'
        );
    });
});

window.addEventListener('scroll', () => {

    document
    .querySelector('.header')
    .classList.toggle(
        'header-scrolled',
        window.scrollY > 20
    );

});
