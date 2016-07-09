/* make an fill remaining <body> height until the page footer */
$.fn.heightToRemaining = function (options)
{
  var element = this;
  var settings = $.extend ({}, options);

  var bodyheight = $('body').height ();
  var element_height = $(element).outerHeight ();
  var element_top = $(element).offset ().top;

  if ((element_height + element_top) < bodyheight)
  {
    var balancer = bodyheight - (element_height + element_top) + element_height;
    $(element).css ({
      'min-height': balancer + "px",
    });
  }
  else
  {
    $(element).css ({
      'min-height': "",
    });
  }
};

function _apply_height_remaining ()
{
  /* check if the <body> meets the terms and conditions */
  if ($('body').css ('min-height') == "100%" && $('body').css ('position') == "absolute")
  {
    /* at the moment, only one such item per page is allowed. thank you. */
    if ($('.-js-height-fill').length == 1)
    {
      $('.-js-height-fill').heightToRemaining ();
    }
  }
}

$(document).ready (function () {
  _apply_height_remaining ();
});

$(window).resize (function () {
  _apply_height_remaining ();
});
