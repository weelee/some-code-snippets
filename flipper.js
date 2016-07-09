/* flipper, courtesy of https://davidwalsh.name/css-flip */
$.fn.flipperSetHeightToContent = function (options) {
  var element = this;
  var settings = $.extend ({
    flipper_selector: ".flipper",
    front_selector: ".front",
    back_selector: ".back",
  }, options);

  var wrapper_content = $(element).parents ('.wrapper-content');
  var flipper = $(element).find (settings.flipper_selector);
  var front = $(element).find (settings.front_selector);
  var back = $(element).find (settings.back_selector);

  if ($(element).hasClass ('flip'))
  {
    $(flipper).css ({ 'height': $(back).height () + "px", });
  }
  else
  {
    /*$(flipper).css ({ 'height': $(front).height () + "px", });*/
    $(flipper).css ({ 'height': "", });
  }

  if (typeof (_apply_responsive_matchHeight) === "function")
  {
    _apply_responsive_matchHeight ();
  }
};

$.fn.flipperToggleWireUp = function (options) {
  var element = this;
  var settings = $.extend ({
    toggle_selector: ".flipper-toggle",
    flipper_selector: ".flipper",
    front_selector: ".front",
    back_selector: ".back",
    transeconds: 0.5,
  }, options);

  var toggler = $(element).find (settings.toggle_selector);
  var flipper = $(element).find (settings.flipper_selector);
  var front = $(element).find (settings.front_selector);
  var back = $(element).find (settings.back_selector);

  if ($(toggler).length != 2)
  {
    return false;
  }

  $(toggler).each (function (index, item) {
    $(item).on ("click.toggleFlip", function (clickevent) {
      $(element).toggleClass ("flip");
      $(element).one ("webkitTransitionEnd oTransitionEnd MSTransitionEnd transitionend", function (event) {
        $(element).trigger ("flip");
      });
    });
  });

  $(flipper).css ({ 'transition': settings.transeconds + "s", });
  $(front).css ({ 'transition': settings.transeconds + "s", });
  $(back).css ({ 'transition': settings.transeconds + "s", });

  $(element).addClass ('-js-flipper-wired-');
};

function _apply_flipper_toggle ()
{
  $('.-js-flipper').filter (':not(.-js-flipper-wired-)').each (function (index, element) {
    $(element).flipperToggleWireUp ();
  });
}

function _apply_flipper_set_height ()
{
  $('.-js-flipper').each (function (index, element) {
    $(element).flipperSetHeightToContent ();

    $(element).off ("flip").on ("flip", function () {
      $(element).flipperSetHeightToContent ();
    });
  });
}

$(document).ready (function () {
  _apply_flipper_toggle ();
  _apply_flipper_set_height ();
});

$(document).ajaxComplete (function () {
  _apply_flipper_toggle ();
  _apply_flipper_set_height ();
});

$(window).resize (function () {
  _apply_flipper_set_height ();
});
