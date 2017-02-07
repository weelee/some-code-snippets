/* detect clicks outside element */
$.fn.listenClickOutside = function (options) {
  var settings = $.extend ({
    target: undefined,
  }, options);
  var this_element = this;
  var this_target = settings.target;

  $(document).on ("touchend.outsideElement click.outsideElement", function (clickevent)
  {
    var isclicked = ($(this_element).is (clickevent.target) || $(this_element).has (clickevent.target).length !== 0) ? true : false;
    if (this_target !== undefined)
    {
      var istargetclicked = ($(this_target).is (clickevent.target) || $(this_target).has (clickevent.target).length !== 0) ? true : false;
    }
    else
    {
      var istargetclicked = false;
    }

    if (!isclicked && !istargetclicked)
    {
      setTimeout (function () { $(this_element).trigger ("CUSTOM.clickOutside"); }, 99);
    }
  });
};
