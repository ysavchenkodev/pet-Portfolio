const refer = {
    btnListElem: document.querySelector('.js-list-btn'),
    ulListProject: document.querySelector('.js-list-projects'),
}

import { toTotalmarkup } from "./render-func";



const projects = [
    {
     nameProject: 'House Lite',
     category: 'Commercial projects',
     imgMobile: 'https://images.pexels.com/photos/34140/pexels-photo.jpg',
     imgMobile2x: 'https://images.pexels.com/photos/34140/pexels-photo.jpg',
     ImgDesktop: 'https://images.pexels.com/photos/34140/pexels-photo.jpg',
     imgDesktop2x: 'https://images.pexels.com/photos/34140/pexels-photo.jpg',
        },
    {
     nameProject: 'House Lite',
     category: 'Commercial projects',
     imgMobile: './img/desktop/Portfolio/2.jpg',
     imgMobile2x: './img/desktop/Portfolio/2.jpg',
     ImgDesktop: './img/desktop/Portfolio/2.jpg',
     imgDesktop2x: './img/desktop/Portfolio/2.jpg',
        },
    {
     nameProject: 'House Lite',
     category: 'Commercial projects',
     imgMobile: './img/desktop/Portfolio/1.jpg',
     imgMobile2x: './img/desktop/Portfolio/1.jpg',
     ImgDesktop: './img/desktop/Portfolio/1.jpg',
     imgDesktop2x: './img/desktop/Portfolio/1.jpg',
        },
    {
     nameProject: 'Girls',
     category: 'Pet projects',
     imgMobile: './img/desktop/Portfolio/2.jpg',
     imgMobile2x: './img/desktop/Portfolio/2.jpg',
     ImgDesktop: './img/desktop/Portfolio/2.jpg',
     imgDesktop2x: './img/desktop/Portfolio/2.jpg',
        },
    {
     nameProject: 'Lexus USVG',
     category: 'My own products',
     imgMobile: './img/desktop/Portfolio/3.jpg',
     imgMobile2x: './img/desktop/Portfolio/3.jpg',
     ImgDesktop: './img/desktop/Portfolio/3.jpg',
     imgDesktop2x: './img/desktop/Portfolio/3.jpg',
        },
    {
     nameProject: 'Food Masters',
     category: 'My fall projects',
     imgMobile: './img/desktop/Portfolio/4.jpg',
     imgMobile2x: './img/desktop/Portfolio/4.jpg',
     ImgDesktop: './img/desktop/Portfolio/4.jpg',
     imgDesktop2x: './img/desktop/Portfolio/4.jpg',
        },
    {
     nameProject: 'Adventure Time',
     category: 'Await projects',
     imgMobile: './img/desktop/Portfolio/5.jpg',
     imgMobile2x: './img/desktop/Portfolio/5.jpg',
     ImgDesktop: './img/desktop/Portfolio/5.jpg',
     imgDesktop2x: './img/desktop/Portfolio/5.jpg',
        },
    
    
]

const markup = toTotalmarkup(projects);
refer.ulListProject.innerHTML = markup;

refer.btnListElem.addEventListener('click', handleBtnListClick);


function handleBtnListClick(event) {
    const btn = event.target.closest('button');
    if (!btn) return;
    const text = event.target.textContent.trim();
    if (event.target.closest('.js-all')) {
        const markup = toTotalmarkup(projects);
        refer.ulListProject.innerHTML = markup;
    }
    if (event.target.closest('.js-commercial')) {
        const filtered = projects.filter((project) => {
            const isValid = project.category === text;
            return isValid;
        });
        console.log(filtered);
        const markup = toTotalmarkup(filtered);
        refer.ulListProject.innerHTML = markup;
    }
    if (event.target.closest('.js-pet')) {
        const filtered = projects.filter((project) => {
            const isValid = project.category === text;
            return isValid;
        });
        console.log(filtered);
        const markup = toTotalmarkup(filtered);
        refer.ulListProject.innerHTML = markup;
    }
    if (event.target.closest('.js-fall')) {
        const filtered = projects.filter((project) => {
            const isValid = project.category === text;
            return isValid;
        });
        console.log(filtered);
        const markup = toTotalmarkup(filtered);
        refer.ulListProject.innerHTML = markup;
    }
    if (event.target.closest('.js-own')) {
        const filtered = projects.filter((project) => {
            const isValid = project.category === text;
            return isValid;
        });
        console.log(filtered);
        const markup = toTotalmarkup(filtered);
        refer.ulListProject.innerHTML = markup;
    }
    
}


