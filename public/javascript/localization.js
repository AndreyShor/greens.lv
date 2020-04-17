$(document).ready(function () {

  if (!$.cookie('language')) {
    $.cookie('language', 'lv');
  }

  $(".languageSwitcher").each(function () {
    
    $(this).on('change', function (event) {

      let option = JSON.stringify({
        language: $(this).val()
      });
     
      $.ajax({
        url: '/',
        method: 'POST',
        dataType: 'json',
        contentType: 'application/json',
        data: option
      }).done(function (data) {
  
        if (typeof data === 'object' && data.language) {
          $.cookie('language', data.language, {
            expires: 1,
            path: '/'
          });
        }
  
        setTimeout(function () {
          window.location.reload('/');
        }, 0);
      });
    });
  });
});