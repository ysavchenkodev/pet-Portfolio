//*  ======================================================
import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";

import * as basicLightbox from "basiclightbox";
import "basiclightbox/dist/basicLightbox.min.css";
//*  ======================================================
const refs = {
    btnBurgerElem: document.querySelector('.js-logo-burger'),
}

//*  ======================================================

// Form
document.addEventListener('click', handleBtnHireClick )
function handleBtnHireClick(e) {
    if (!(e.target.closest('.js-main__btn'))) return;
    const instance = basicLightbox.create(`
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
`)

instance.show()
}

//*  ======================================================

// Burger
refs.btnBurgerElem.addEventListener('click', handleBtnBurgerClick);
function handleBtnBurgerClick() {
    const instance = basicLightbox.create(`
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
`)

    instance.show()
    
    const modalMenu = document.querySelector('.menu-modal__menu');
    const modal = document.querySelector('.basicLightbox');
    modalMenu.addEventListener('click', handleModalMenuClick);
    function handleModalMenuClick(event) {
        if (!(event.target.closest('.menu-modal__menu-link'))) return;
        modal.classList.remove('basicLightbox--visible');
    }
}

//*  ======================================================


//*  ======================================================