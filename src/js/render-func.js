export function toMarkup(obj) {
    const { nameProject, category, imgMobile, imgMobile2x, ImgDesktop, imgDesktop2x } = obj
    return `<li class="main-portfolio__item">
        <a href="" class="main-portfolio__link">
          <div class="main-portfolio__wrapper-img">
            <picture>
              <source
                media="(min-width: 1440px)"
                srcset="
            ${ImgDesktop} 1x,
            ${imgDesktop2x} 2x
                "
              />
              <img
              class="main-portfolio__img"
                src="${imgMobile}"
                srcset="
                  ${imgMobile} 1x,
                  ${imgMobile2x} 2x
                "
                alt="Project Image"
              />
            </picture>
          </div>
          <div class="main-portfolio__wrapper-name-project">
            <p class="main-portfolio__name-project">${nameProject}</p>
            <p class="main-portfolio__categories-project">${category}</p>
          </div>
        </a>
      </li>`
}
export function toTotalmarkup(array) {
    return array.map(toMarkup).join('')
}
export function sendData(key,Data) {
    const formatJson = JSON.stringify(Data);
    const send = localStorage.setItem(key, formatJson);
    return send;
}

export async function getData(data) {
    try {
        const getData = await localStorage.getItem(data);
        const parse = JSON.parse(getData);
        return parse;
    } catch (error) {
        alert('Not good')
    }
}
