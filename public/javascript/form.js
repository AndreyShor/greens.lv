$(document).ready(function () {

  const patternEmail = /^([a-z0-9_\.-])+@[a-z0-9-]+\.([a-z]{2,4}\.)?[a-z]{2,4}$/i;

  let inputs = $('input');

  $('#payment').submit(function () {

    $('#error-message').remove();

    let isValid = true,
        emptyField = [],
        noValidField = [];

    $.each(inputs, (index, elem) => {
      
      if ($(elem).val() === '') {
        emptyField.push(elem);

        $(elem).addClass('no-valid').removeClass('is-valid');
      } else {
        $(elem).addClass('is-valid').removeClass('no-valid');
      }

      if ($(elem).prop('name') === 'email') {
        
        if (!patternEmail.test($(elem).val())) {
          noValidField.push(elem);

          $(elem).addClass('no-valid').removeClass('is-valid');
        } else {
          $(elem).addClass('is-valid').removeClass('no-valid');
        }
  

      }

      if ($(elem).prop('name') === 'promo' || $(elem).prop('name') === 'number') {
        
        if (!$.isNumeric($(elem).val())) {
          noValidField.push(elem);

          $(elem).addClass('no-valid').removeClass('is-valid');
        } else {
          $(elem).addClass('is-valid').removeClass('no-valid');
        }
  

      }

    });

    if (isValid === true && emptyField.length == 0 && noValidField.length === 0) {

      return true;

    } else {

      const error = $('<ul id="error-message"></ul>');

      // Check empty fields
      if (emptyField.length !== 0) {

        let emptyLi = $('<li></li>'),
        emptyText = "Fill fields: ";

        $.each(emptyField, function (index, input) {

          if (emptyField.length - 1 === index) {
            emptyText += `<b>'${ $(input).prop('placeholder') }'</b>.`;
          } else {
            emptyText += `<b>'${ $(input).prop('placeholder') }'</b>, `;
          }
      
        });

        emptyLi.append(emptyText);
        error.append(emptyLi)
      }


      // Check validation
      if (noValidField.length !== 0) {

        let noValidLi = $('<li></li>'),
            noValidText = "Invalid value entered: ";

        $.each(noValidField, function (index, input) {

          if (noValidField.length - 1 === index) {
            noValidText += `<b>'${ $(input).prop('placeholder') }'</b>.`;
          } else {
            noValidText += `<b>'${ $(input).prop('placeholder') }'</b>, `;
          }

        });

        noValidLi.append(noValidText);
        error.append(noValidLi);
      }

      $(this).prepend(error);

      return false;
    }

  });
});