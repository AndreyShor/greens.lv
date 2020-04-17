$(document).ready(function () {

  $.each($('#flip > *'), function (index, value) {
    
    let cooldown = false;

    $(value).on('click', function () {

      if (!cooldown) {
        cooldown = true;
        $(this).toggleClass('hover');

        setTimeout(function () {
          cooldown = false;
        }, 1000);
      } else {
        $(this).toggleClass('hover');
      }

    });
  });
});