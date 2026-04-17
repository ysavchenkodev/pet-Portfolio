import{b as u}from"./assets/vendor-0m3Iy1Si.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))t(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&t(l)}).observe(document,{childList:!0,subtree:!0});function i(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function t(o){if(o.ep)return;o.ep=!0;const s=i(o);fetch(o.href,s)}})();const g={textDescElem:document.querySelector(".main-about__description")},h=window.matchMedia("(max-width: 764px)"),m=g.textDescElem.textContent.trim(),j=m.indexOf("applications.");function _(e){if(e.matches){console.log(m);const n=m.slice(0,j+13);g.textDescElem.textContent=n}else g.textDescElem.textContent=m}_(h);h.addEventListener("change",_);function b(e){const{nameProject:n,category:i,imgMobile:t,imgMobile2x:o,ImgDesktop:s,imgDesktop2x:l}=e;return`<li class="main-portfolio__item">
        <a href="" class="main-portfolio__link">
          <div class="main-portfolio__wrapper-img">
            <picture>
              <source
                media="(min-width: 1440px)"
                srcset="
            ${s} 1x,
            ${l} 2x
                "
              />
              <img
              class="main-portfolio__img"
                src="${t}"
                srcset="
                  ${t} 1x,
                  ${o} 2x
                "
                alt="Project Image"
              />
            </picture>
          </div>
          <div class="main-portfolio__wrapper-name-project">
            <p class="main-portfolio__name-project">${n}</p>
            <p class="main-portfolio__categories-project">${i}</p>
          </div>
        </a>
      </li>`}function a(e){return e.map(b).join("")}function P(e,n){const i=JSON.stringify(n);return localStorage.setItem(e,i)}const d={formElem:document.querySelector(".js-main-form")};d.formElem.addEventListener("input",y);function y(){const e=new FormData(d.formElem),n={name:e.get("user-Name").trim(),phone:e.get("user-Phone").trim(),timeLine:e.get("user-TimeLine").trim(),email:e.get("user-Email").trim(),option:e.get("user-Category"),message:e.get("user-Message").trim()};P("data",n)}d.formElem.addEventListener("submit",x);function x(e){e.preventDefault(),d.formElem.reset()}document.addEventListener("DOMContentLoaded",()=>{});const v={btnBurgerElem:document.querySelector(".js-logo-burger")};document.addEventListener("click",L);function L(e){if(!e.target.closest(".js-main__btn"))return;u.create(`
    <div class="main-form">
         <form class="main-form__form modal-form" autocomplete="off">
        <div class="main-form__wrapper-right-column">
          <label>
            <input
              title="Please, enter your data"
              placeholder="Name"
              name="user-Name"
              type="text"
              class="main-form__stroke"
              required
            />
          </label>
          <label>
            <input
              title="Please, enter your data"
              placeholder="Phone number"
              name="user-Number"
              type="tel"
              class="main-form__stroke"
              required
            />
          </label>
          <label>
            <input
              title="Please, enter your data"
              placeholder="TimeLine"
              name="user-TimeLine"
              type="text"
              class="main-form__stroke"
              required
            />
          </label>
        </div>

        <div class="main-form__wrapper-left-column">
          <label>
            <input
              title="Please, enter your data"
              placeholder="Email"
              name="user-Email"
              type="email"
              class="main-form__stroke"
              required
            />
          </label>

          <select
            class="main-form__wrapper-select"
            title="Please, make chose"
            required
            name="userCategory"
          >
            <option name="user-Category" value="Fronted">Fronted</option>
            <option name="user-Category" value="Beckend">Beckend</option>
          </select>

          <textarea
            placeholder="Project Details..."
            title="Please, enter your message"
            name="user-Message"
            class="main-form__message"
          ></textarea>
          <button
            title="Please, enter your message"
            type="submit"
            class="main-form__btn-submit"
          >
            Send
          </button>
        </div>
      </form>
    </div>
`).show()}v.btnBurgerElem.addEventListener("click",M);function M(){u.create(`
    <div class="menu-modal">

    <nav class="menu-modal__menu">
      <ul class="menu-modal__menu-list">
      <li class="menu-modal__item is-active">
          <a href="./index.html" class="menu-modal__menu-link"><a href="./index.html" class="menu-modal__logo"><svg width="40" height="40" class="main-logo">
        <use href="./icons/icons.svg#icon-logo"></use>
      </svg></a></a>
        </li>
        <li class="menu-modal__item is-active">
          <a href="#header" class="menu-modal__menu-link">Home</a>
        </li>
        <li class="menu-modal__item">
          <a href="#abilities" class="menu-modal__menu-link">Abilities</a>
        </li>
        <li class="menu-modal__item">
          <a href="#about" class="menu-modal__menu-link">About me</a>
        </li>
        <li class="menu-modal__item">
          <a href="#portfolio" class="menu-modal__menu-link">Portfolio</a>
        </li>
        <li class="menu-modal__item">
          <a href="#contacts" class="menu-modal__menu-link">Contact me</a>
        </li>
      </ul>
    </nav>
    </div>
`).show();const n=document.querySelector(".menu-modal__menu"),i=document.querySelector(".basicLightbox");n.addEventListener("click",t);function t(o){o.target.closest(".menu-modal__menu-link")&&i.classList.remove("basicLightbox--visible")}}document.addEventListener("click",D);function D(e){if(!e.target.closest(".js-download-portfolio"))return;u.create(`<div class="modal-video">
        <video
      src="./video/video-portfolio.mp4"
      controls
      muted
      autoplay
      loop
      playsinline
      preload="auto"
      class="modal-video__video is-hidden"></video>
        </div>`).show();const i=document.querySelector(".modal-video .modal-video__video");i.readyState>=3?i.classList.remove("is-hidden"):i.addEventListener("canplay",()=>{i.classList.remove("is-hidden")})}const r={btnListElem:document.querySelector(".js-list-btn"),ulListProject:document.querySelector(".js-list-projects")},c=[{nameProject:"House Lite",category:"Commercial projects",imgMobile:"https://images.pexels.com/photos/34140/pexels-photo.jpg",imgMobile2x:"https://images.pexels.com/photos/34140/pexels-photo.jpg",ImgDesktop:"https://images.pexels.com/photos/34140/pexels-photo.jpg",imgDesktop2x:"https://images.pexels.com/photos/34140/pexels-photo.jpg"},{nameProject:"House Lite",category:"Commercial projects",imgMobile:"./img/desktop/Portfolio/2.jpg",imgMobile2x:"./img/desktop/Portfolio/2.jpg",ImgDesktop:"./img/desktop/Portfolio/2.jpg",imgDesktop2x:"./img/desktop/Portfolio/2.jpg"},{nameProject:"House Lite",category:"Commercial projects",imgMobile:"./img/desktop/Portfolio/1.jpg",imgMobile2x:"./img/desktop/Portfolio/1.jpg",ImgDesktop:"./img/desktop/Portfolio/1.jpg",imgDesktop2x:"./img/desktop/Portfolio/1.jpg"},{nameProject:"Girls",category:"Pet projects",imgMobile:"./img/desktop/Portfolio/2.jpg",imgMobile2x:"./img/desktop/Portfolio/2.jpg",ImgDesktop:"./img/desktop/Portfolio/2.jpg",imgDesktop2x:"./img/desktop/Portfolio/2.jpg"},{nameProject:"Lexus USVG",category:"My own products",imgMobile:"./img/desktop/Portfolio/3.jpg",imgMobile2x:"./img/desktop/Portfolio/3.jpg",ImgDesktop:"./img/desktop/Portfolio/3.jpg",imgDesktop2x:"./img/desktop/Portfolio/3.jpg"},{nameProject:"Food Masters",category:"My fall projects",imgMobile:"./img/desktop/Portfolio/4.jpg",imgMobile2x:"./img/desktop/Portfolio/4.jpg",ImgDesktop:"./img/desktop/Portfolio/4.jpg",imgDesktop2x:"./img/desktop/Portfolio/4.jpg"},{nameProject:"Adventure Time",category:"Await projects",imgMobile:"./img/desktop/Portfolio/5.jpg",imgMobile2x:"./img/desktop/Portfolio/5.jpg",ImgDesktop:"./img/desktop/Portfolio/5.jpg",imgDesktop2x:"./img/desktop/Portfolio/5.jpg"}],E=a(c);r.ulListProject.innerHTML=E;r.btnListElem.addEventListener("click",w);function w(e){if(!e.target.closest("button"))return;const i=e.target.textContent.trim();if(e.target.closest(".js-all")){const t=a(c);r.ulListProject.innerHTML=t}if(e.target.closest(".js-commercial")){const t=c.filter(s=>s.category===i);console.log(t);const o=a(t);r.ulListProject.innerHTML=o}if(e.target.closest(".js-pet")){const t=c.filter(s=>s.category===i);console.log(t);const o=a(t);r.ulListProject.innerHTML=o}if(e.target.closest(".js-fall")){const t=c.filter(s=>s.category===i);console.log(t);const o=a(t);r.ulListProject.innerHTML=o}if(e.target.closest(".js-own")){const t=c.filter(s=>s.category===i);console.log(t);const o=a(t);r.ulListProject.innerHTML=o}}const C="Yaroslav";console.log(C);const S="orange";console.log(`Мій улюблений колір — ${S}`);const $=45,H=55,q=$+H;console.log(q);const I=15,T=15,N=I*T;console.log(N);const O="Hello";console.log(O.length);const V="Hello",B=V[0];console.log(B);const k="Hello",F=k.length-1;console.log(k[F]);const A="Kyiv",G="Ukraine";console.log(`Я живу в місті ${A}, країна ${G}`);const J=1500,K=5,U=J*K;console.log(U);const W=10;console.log(`Через 5 років мені буде ${W+5} років`);const Y="Hello",z=Y.length;console.log(`У рядку ${z} символів`);const Q="Yaroslav",R="Savchenko",X=Q[0]+R[0];console.log(X);const p=15,Z=p*p;console.log(Z);const ee=18,oe=ee**3;console.log(oe);const te=12,se=2*3.14*te;console.log(se);const ie="Hello",ne="World",le=`${ie[0]}${ne[0]}`;console.log(le);const re="iPhone",ae=1500;console.log(`Товар: ${re}, ціна: ${ae} грн`);const ce=19454,me=String(ce).length;console.log(me);const de=15,ge=10,ue=10,pe=de+ge+ue;console.log(pe);const f="Hello World",fe=f[f.length-2];console.log(fe);
//# sourceMappingURL=index.js.map
