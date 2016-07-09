/* handle ".responsive-position" - THIS FUNCTION IS EXPERIMENTAL */
$.fn.responsivePosition = function () {
  var this_element = this;

  if (get_windowidth () >= windowidth_md)
  {
    var this_first = $(this_element).find ('.responsive-pos.md-first').first ();
    $(this_first).prependTo ($(this_element));
  }

  if (get_windowidth () < windowidth_md)
  {
    var this_first = $(this_element).find ('.responsive-pos.xs-first').first ();
    $(this_first).prependTo ($(this_element));
  }
};

function _apply_responsivePosition ()
{
  $('.responsive-pos-wrapper').each (function (index, item) {
    $(item).responsivePosition ();
  });
}

/* document ready functions */
$(document).ready (function () {
  _apply_responsivePosition ();
});

/* AJAX complete functions */
$(document).ajaxComplete (function () {
  _apply_responsivePosition ();
});

/* window resize functions */
$(window).resize (function () {
  if (_input_has_focus () == false)
  {
    _apply_responsivePosition ();
  }
});