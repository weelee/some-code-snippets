/* handle .gbly-select-separate .select-trigger click */
$.fn.separateSelectCreateBlock = function ()
{
  var this_element = this;
  var trigger = $('<div class="select-block"></div>');
  $(trigger).prependTo ($(this_element));
};

$.fn.separateSelectCreateTrigger = function ()
{
  var this_element = this;
  var trigger = $('<div class="select-trigger"></div>');
  $(trigger).appendTo ($(this_element));
};

$.fn.separateSelectStructure = function () {
  var this_element = this;
  
  if ($(this_element).find ('.select-block').length == 0)
  {
    $(this_element).separateSelectCreateBlock ();
  }

  if ($(this_element).find ('.select-trigger').length == 0)
  {
    $(this_element).separateSelectCreateTrigger ();
  }

  $(this_element).addClass ("select-separate-processed");
};

function _apply_separateSelectStructure ()
{
  $('.gbly-select-separate').filter (':not(.select-separate-processed)').each (function (index, item) {
    $(item).separateSelectStructure ();
  });
}

/* document ready functions */
$(document).ready (function () {
  _apply_separateSelectStructure ();
});

/* AJAX complete functions */
$(document).ajaxComplete (function () {
  _apply_separateSelectStructure ();
});