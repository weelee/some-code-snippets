/* scroll page to vertical offset */
$.fn.scrollPageToThis = function (scrollduration)
{
  function scrollPageTo (vpos, scrollduration)
  {
    if (scrollduration == undefined) { scrollduration = 999; }
    $('html, body').stop ();
    $('html, body').animate ({ scrollTop: vpos, }, scrollduration);
  }

  var this_element = this;
  var vpos = $(this_element).offset ().top;
  if (scrollduration == undefined) { scrollduration = 999; }

  scrollPageTo (vpos, scrollduration);
}

/* handle anchor scrolls when there are images involved */
/* http://stackoverflow.com/questions/416805/why-do-page-anchors-sometimes-miss */
function scrollToAnchor ()
{
  hash = document.location.hash;
  if (hash !="") {
    setTimeout (function () {
      var loc_obj;
      if (location.hash) {
        window.scrollTo (0, 0);
        // window.location.href = hash;
        if ($(hash).length > 0)
        {
          loc_obj = $(hash);
        }
        else
        {
          var anchor = $('a[name=' + hash.replace ('#', '') + ']');
          if ($(anchor).length > 0)
          {
            loc_obj = anchor;
          }
        }

        if ($(loc_obj).length > 0)
        {
          $(window).load (function () {
            $(loc_obj).scrollPageToThis ();
          });
        }
      }
    }, 1);
  }
  else {
    return false;
  }
}

$.fn.applyClickScrollTo = function (options) {
  var item = this;
  $(item).on ("click.scrollPageToOnClick", function (clickevent) {
    var delayed_reaction = parseInt ($(item).attr ('data-clickscrollto-delay'));
    if (isNaN (delayed_reaction)) { delayed_reaction = 333; }
    setTimeout (function () { $(item).scrollPageToThis (); }, delayed_reaction);
    $(item).addClass ("-click-scrollto-wired-");
  });
};

function _apply_scrollToClickElement ()
{
  $('.click-scrollto').filter (':not(.-click-scrollto-wired-)').each (function (index, item) {
    $(item).applyClickScrollTo ();
  });
}

$(document).ready (function () {
  scrollToAnchor ();
  _apply_scrollToClickElement ();
});

$(document).ajaxComplete (function () {
  _apply_scrollToClickElement ();
});

$(window).resize (function () {
  _apply_scrollToClickElement ();
});
