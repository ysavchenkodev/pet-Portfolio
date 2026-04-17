//*  ======================================================
import * as basicLightbox from "basiclightbox";
import "basiclightbox/dist/basicLightbox.min.css";
//*  ======================================================

// Video
document.addEventListener('click', handleBtnDownloadClick )
function handleBtnDownloadClick(e) { 
    if (!(e.target.closest('.js-download-portfolio'))) return;
    const instance = basicLightbox.create(
        `<div class="modal-video">
        <video
      src="./video/video-portfolio.mp4"
      controls
      muted
      autoplay
      loop
      playsinline
      preload="auto"
      class="modal-video__video is-hidden"></video>
        </div>`
    )

    instance.show()
    const video = document.querySelector('.modal-video .modal-video__video')
    if (video.readyState >= 3) {
  video.classList.remove('is-hidden')
} else {
  video.addEventListener('canplay', () => {
    video.classList.remove('is-hidden')
  })
}
}

//*  ======================================================