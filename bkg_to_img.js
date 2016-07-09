/* create an <img> element for background image on small devices */
$.fn.xsToImage = function (options) {
  var bkg = this;
  var settings = $.extend ({
    container: ".wrapper-item-image",
  }, options);

  var bkg_url = $(bkg).css ('background-image');
  var bkg_img = bkg_url.replace (/.*\s?url\([\'\"]?/, '').replace (/[\'\"]?\).*/, '');
  var img_div = $('<div>');
  var img_element = $('<img>');

  $(img_div).css ({ 'background-color': "#fff", });
  $(img_element).attr ({ 'src': bkg_img, });
  $(img_element).addClass ("fillwidth hidden-md hidden-lg");
  $(img_element).appendTo ($(img_div));

  if ($(bkg).parents (settings.container).length > 0)
  {
    var container = $(bkg).parents (settings.container);
    $(container).addClass ("hidden-xs hidden-sm");
    $(container).before ($(img_div));
  }
  else
  {
    $(bkg).addClass ("hidden-xs hidden-sm");
    $(bkg).before ($(img_div));
  }

  $(bkg).addClass ("-xs-imgelement-wired-");
};

function _apply_xsToImg ()
{
  $('.xs-image-element').filter (':not(.-xs-imgelement-wired-)').each (function (index, item) {
    $(item).xsToImage ();
  });
}

/* document ready functions */
$(document).ready (function () {
  _apply_xsToImg ();
});

/* AJAX complete functions */
$(document).ajaxComplete (function () {
  _apply_xsToImg ();
});
