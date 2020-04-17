$(document).ready(function () {

  function addClass(elems, style, index) {
      for (let i = 0; i < elems.length; i += 1) {
        elems[i].eq(index).addClass(style);
      }
  }

  function removeClass(elems, style, index) {
    for (let i = 0; i < elems.length; i += 1) {
      elems[i].eq(index).removeClass(style);
    }
}

  function changeClass(elems, style, current, next) {
    removeClass(elems, style, current);
    addClass(elems, style, next);
  }

  let currentSlider = 0, nextSlider = 1, timer = null,
      [images, text, switcher] = [$("#images > li"), $("#text > li"), $("#switcher > li")];

  addClass([images, text, switcher], 'showing', currentSlider);

  $(switcher).on('click', function (event) {

    
    let elem = event.currentTarget;

    if (!$(elem).hasClass('showing')) {
      clearInterval(timer);

      changeClass([images, text, switcher], 'showing', currentSlider, elem.dataset.switch);

      currentSlider = +elem.dataset.switch;
      nextSlider = +currentSlider + 1;
      init();
    }

  });

  function init() {

    timer = setInterval(function () {
      nextSlider = currentSlider + 1;
  
      if (nextSlider == images.length) {
        nextSlider = 0;
      }
      
      changeClass([images, text, switcher], 'showing', currentSlider, nextSlider);
      currentSlider = nextSlider;
    }, 5000);
  }

  init();

});