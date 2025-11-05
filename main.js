let cardFeatures = document.querySelectorAll(".card-features");

//About
let imgAboutChoose = document.getElementById("img-about-choose");
let spanImg = document.querySelector(".span-img");
let titleAbout = document.querySelector(".title-about");
let subTitleAbout = document.querySelector(".subTitle-about");
let parAbout = document.getElementById("par-about");
let checkAbout = document.querySelector(".check-about");

// Add throttle function to prevent excessive scroll events
function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

let hasAnimated = false;

const handleScroll = throttle(function () {
  if (scrollY >= 279) {
    imgAboutChoose.style.marginLeft = "10px";
    imgAboutChoose.style.opacity = "1";
    imgAboutChoose.style.transition = ".7s";

    spanImg.style.marginRight = "-5rem";
    spanImg.style.opacity = "1";
    spanImg.style.transition = ".7s";

    function titTime(titleAbout) {
      titleAbout.style.opacity = "1";
      titleAbout.style.marginTop = "30px";
      titleAbout.style.transition = ".2s";
    }
    setTimeout(titTime, 1100, titleAbout);

    function subTitTime(subTitleAbout) {
      subTitleAbout.style.opacity = "1";
      subTitleAbout.style.marginLeft = "0px";
      subTitleAbout.style.transition = ".7s";
    }
    setTimeout(subTitTime, 600, subTitleAbout);

    function parTime(parAbout) {
      parAbout.style.marginTop = "0px";
      parAbout.style.opacity = "1";
      checkAbout.style.opacity = "1";
      checkAbout.style.transition = ".3s";
      parAbout.style.transition = "1s";
    }
    setTimeout(parTime, 200, parAbout);
  } else {
    function elseOpacity(opacity) {
      opacity.style.cssText = `
      opacity: 0;
      transition: .5s;
      `;
    }
    elseOpacity(imgAboutChoose);
    elseOpacity(spanImg);
    elseOpacity(titleAbout);
    elseOpacity(subTitleAbout);
    elseOpacity(parAbout);
  }

  if (scrollY >= 1150 && !hasAnimated) {
    hasAnimated = true;

    // First step: Move second, third and fourth cards together
    cardFeatures[1].style.cssText = `
      transform: translateX(300px);
      opacity: 1;
      transition: all 0.3s ease-out;
    `;
    cardFeatures[2].style.cssText = `
      transform: translateX(300px);
      opacity: 1;
      transition: all 0.3s ease-out;
    `;
    cardFeatures[3].style.cssText = `
      transform: translateX(300px);
      opacity: 1;
      transition: all 0.3s ease-out;
    `;

    // Second step: Move third and fourth cards
    setTimeout(() => {
      cardFeatures[2].style.cssText = `
        transform: translateX(610px);
        opacity: 1;
        transition: all 0.3s ease-out;
      `;
      cardFeatures[3].style.cssText = `
        transform: translateX(610px);
        opacity: 1;
        transition: all 0.3s ease-out;
      `;
    }, 300);

    // Third step: Move fourth card to final position
    setTimeout(() => {
      cardFeatures[3].style.cssText = `
        transform: translateX(910px);
        opacity: 1;
        transition: all 0.3s ease-out;
      `;
    }, 600);
  } else if (scrollY < 1150) {
    hasAnimated = false;
    // Reset cards to original position
    cardFeatures.forEach((card, index) => {
      if (index > 0) {
        card.style.cssText = `
          transform: translateX(0);
          opacity: 0;
          transition: all 0.3s ease-out;
        `;
      }
    });
  }
}, 50);

// Replace onscroll with addEventListener
window.addEventListener("scroll", handleScroll);

// تهيئة الحالة الأولية
function initializeElements() {
  imgAboutChoose.style.cssText = `
    margin-left: -50px;
    opacity: 0;
    transition: .7s;
  `;

  spanImg.style.cssText = `
    margin-right: 5rem;
    opacity: 0;
    transition: .7s;
  `;

  titleAbout.style.cssText = `
    margin-top: 0px;
    opacity: 0;
    transition: .2s;
  `;

  subTitleAbout.style.cssText = `
    margin-left: -50px;
    opacity: 0;
    transition: .7s;
  `;

  parAbout.style.cssText = `
    margin-top: 30px;
    opacity: 0;
    transition: 1s;
  `;

  checkAbout.style.cssText = `
    opacity: 0;
    transition: 1s;
  `;
}

// تنفيذ التهيئة عند تحميل الصفحة
initializeElements();
