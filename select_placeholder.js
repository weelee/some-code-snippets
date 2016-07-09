/* give <select> a placeholder colour */
$.fn.selectPlaceholder = function () {
  var this_element = this;

  function _check_value ()
  {
    var selected_value = $(this_element).find ('option:selected').attr ('value');

    if (selected_value == "" || selected_value == undefined)
    {
      $(this_element).addClass ("value-empty");
    }
    else
    {
      $(this_element).removeClass ("value-empty");
    }
  }

  $(this_element).on ("change.selectplaceholder", function () {
    _check_value ();
  });

  $(this_element).addClass ("has-placeholder");
  _check_value ();
};

function _apply_selectPlaceholder ()
{
  $('select').filter (':not(.has-placeholder)').each (function (index, item) {
    $(item).selectPlaceholder ();
  });
}

/* document ready functions */
$(document).ready (function () {
  _apply_selectPlaceholder ();
});

/* AJAX complete functions */
$(document).ajaxComplete (function () {
  _apply_selectPlaceholder ();
});
