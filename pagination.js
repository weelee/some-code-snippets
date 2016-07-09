/* pagination limiter */
$.fn.paginateRefresh = function (activepage, options)
{
  var pager = this;
  var visi_start;
  var visi_stop;
  var total_pagination_items;
  var current_active;
  var adjacent_left;
  var adjacent_right;
  var offset;
  var page_items;
  var attr_page_limit = parseInt ($(pager).attr ('page-limit'));

  if (isNaN (attr_page_limit))
  {
    console.log ("Invalid page-limit attribute - overriding to default");
    attr_page_limit = 5;
  }

  var settings = $.extend ({
    limiter: attr_page_limit,
    prevlink_selector: ".page-prev",
    prevpage_data: "prev",
    nextlink_selector: ".page-next",
    nextpage_data: "next",
    firstpage_selector: ".page-first",
    lastpage_selector: ".page-last",
  }, options);

  page_items = $(pager).find ('li').filter (':not(' + settings.prevlink_selector + ", " + settings.nextlink_selector + ", " + settings.firstpage_selector + ", " + settings.lastpage_selector + ')');

  function update_active ()
  {
    if (activepage == settings.prevpage_data)
    {
      get_current_active ();
      if (current_active > 0)
      {
        activepage = current_active - 1;
      }
      else
      {
        activepage = current_active;
      }
    }
    else if (activepage == settings.nextpage_data)
    {
      get_current_active ();
      if (current_active < $(page_items).length - 1)
      {
        activepage = current_active + 1;
      }
      else
      {
        activepage = current_active;
      }
    }
    else if (!isNaN (activepage))
    {
      activepage -= 1;
    }
    else
    {
      activepage = 0;
    }

    $(page_items).each (function (index, item) {
      if (index == activepage)
      {
        $(item).addClass ("active");
      }
      else
      {
        $(item).removeClass ("active");
      }
    });
  }

  function get_current_active ()
  {
    if ($(page_items).filter (".active").length == 0)
    {
      current_active = -1;
    }
    else
    {
      $(page_items).each (function (index, item) {
        if ($(item).hasClass ("active"))
        {
          current_active = index;
        }
      });
    }

    if (current_active == -1)
    {
      $(page_items).first ().addClass ("active");
      current_active = 0;
    }
  }

  function paginate_showhide ()
  {
    total_pagination_items = $(page_items).length;

    if ($(page_items).filter (".active").length > 1)
    {
      console.log ("Pagination ERROR: cannot have more than 1 .active item. Please check your code.");
      return false;
    }

    get_current_active ();

    $(settings.prevlink_selector).removeClass ("disabled");
    $(settings.firstpage_selector).removeClass ("disabled");
    $(settings.nextlink_selector).removeClass ("disabled");
    $(settings.lastpage_selector).removeClass ("disabled");

    if (current_active == 0)
    {
      $(settings.prevlink_selector).addClass ("disabled");
      $(settings.firstpage_selector).addClass ("disabled");
    }

    adjacent_left = Math.floor (settings.limiter / 2);
    adjacent_right = (settings.limiter % 2 == 0) ? adjacent_left - 1 : adjacent_left;
    visi_start = current_active - adjacent_left;
    visi_stop = current_active + adjacent_right;
    offset = 0;

    if (visi_start < 0)
    {
      offset = visi_start * (-1);
      visi_stop += offset;
      visi_start += offset;
    }

    if (visi_stop >= total_pagination_items)
    {
      offset = visi_stop - total_pagination_items + 1;
      visi_start -= offset;
      visi_stop -= offset;
    }

    if (current_active >= total_pagination_items - 1)
    {
      $(settings.nextlink_selector).addClass ("disabled");
      $(settings.lastpage_selector).addClass ("disabled");
    }

    $(page_items).each (function (index, item) {
      if (index >= visi_start && index <= visi_stop)
      {
        $(item).show ();
      }
      else
      {
        $(item).hide ();
      }
    });
  }

  if (activepage != undefined)
  {
    update_active ();
  }

  paginate_showhide ();
  $(pager).removeClass ("hide");

};

$.fn.paginateClickListen = function ()
{
  var pager = this;
  var page_items = $(pager).find ('li');
  var clicked_value;

  $(page_items).each (function (index, item) {
    $(item).on ("click.paginateItemClick", function (clickevent) {
      clickevent.preventDefault ();
      clicked_value = $(item).attr ('data-value');
      if (clicked_value == undefined) 
      { 
        clicked_value = $(item).find ('[data-value]').attr ('data-value'); 
      }
      $(pager).paginateRefresh (clicked_value);
    });
  });
}

$(document).ready (function () {
  $('.-js-pagination').each (function (index, item) {
    $(item).paginateRefresh ();
    $(item).paginateClickListen ();
  });
});

/*
$(document).ajaxComplete (function () {
  $('.pagination').each (function (index, item) {
    $(item).paginateRefresh ();
  });
});
*/

