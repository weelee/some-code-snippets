/* Responsive Table jQuery */
$.fn.tableColEqSize = function () {
  var table = this;
  if ($(this).find ('th').length == 0) { return false; }

  var col_count = 0;

  $(table).find ('th').each (function (index, th) {
    col_count++;
    if ($(th).attr ('colspan') != undefined)
    {
      col_count += parseInt ($(th).attr ('colspan') - 1);
    }
  });

  var col_width = Math.floor (100 / col_count);
  $(table).find ('th').each (function (index, th) {
    $(th).css ({'width': col_width + "%", });
  });
};

function _apply_table_col_eq_size ()
{
  $('.table-col-eq').each (function (index, item) {
    $(item).tableColEqSize ();
  });
}

function _paginate_showhide (pager, visi_start, visi_stop)
{
  $(pager).find ('li a').filter (':not(.prev_link, .next_link)').each (function (index, item) {
    if (index >= visi_start && index <= visi_stop)
    {
      $(item).parents ('li').show ();
    }
    else
    {
      $(item).parents ('li').hide ();
    }
  });
}

$.fn.checkPagerOverflow = function (pager_visible_limit, ignore_prevnext)
{
  var pager = this;

  if ($(pager).attr ('item-overflow') != undefined)
  {
    return;
  }

  var pager_height = $(pager).height ();
  var single_pager_item = $(pager).find ('li a').filter (':not(.prev_link, .next_link)').first ().parents ('li');
  var single_pager_item_height = $(single_pager_item).height () + ($(single_pager_item).height () / 2);

  $(pager).attr ({ 'item-overflow': "true", });

  /* find top row items */
  var topffset = 0;
  var items_visible = 0;
  $(pager).find ('li a').each (function (index, item) {
    if (topffset == 0) { topffset = $(item).offset ().top; }
    if ($(item).offset ().top == topffset) 
    { 
      items_visible++; 
    }
    else 
    { 
      return false;
    }
  });

  if (pager_visible_limit != undefined)
  {
    if (ignore_prevnext == undefined || ignore_prevnext == false)
    {
      pager_visible_limit += 2; 
    }

    if (items_visible > pager_visible_limit)
    {
      items_visible = pager_visible_limit;
    }
  }

  var current_items_visible = $(pager).attr ('pager-items-visible');
  $(pager).attr ({ 'pager-items-visible': items_visible, });
  if (current_items_visible != items_visible)
  {
    return true;
  }
  else
  {
    return null;
  }
};

function _do_check_paginate_table_pager (pager)
{
  var has_new_overflow = $(pager).checkPagerOverflow (5);
  var prevnext_count = $(pager).find ('li a').filter ('.prev_link, .next_link').length;
  var total_pagination_items = $(pager).find ('li a').filter (':not(.prev_link, .next_link)').length;
  
  if ($(pager).attr ('item-overflow') == "true")
  {
    var current_active = pager.data ("curr");
    var items_visible = parseInt ($(pager).attr ('pager-items-visible')) - prevnext_count;
    var adjacent_left = Math.floor (items_visible / 2);
    var adjacent_right = (items_visible % 2 == 0) ? adjacent_left - 1 : adjacent_left;
    var visi_start = current_active - adjacent_left;
    var visi_stop = current_active + adjacent_right;
    var offset = 0;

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

    _paginate_showhide (pager, visi_start, visi_stop);
  }
}

function _check_paginate_table_pager (pager)
{
  if (pager == undefined)
  {
    $('.paginate-table-rendered .pagination.pager').each (function (index, item) {
      _do_check_paginate_table_pager ($(item));
    });
  }
  else
  {
    return _do_check_paginate_table_pager (pager);
  }
}

function _reset_pager_overflow ()
{
  $('.paginate-table-rendered .pagination.pager').each (function (index, item) {
    $(item).removeAttr ('item-overflow');
    $(item).find ('li a').filter (':not(.prev_link, .next_link)').parents ('li').show ();
  });
}

/* Paginate table code adapted from http://www.bootply.com/lxa0FF9yhw */
$.fn.xsPaginateTableRows = function (opts)
{
  var $this = this,
  defaults = {
    perPage: 7,
    showPrevNext: false,
    hidePageNumbers: false,
    scrollOnClick: true
  },
  settings = $.extend(defaults, opts);
  
  var listElement = $this;
  var perPage = settings.perPage; 
  var children = listElement.children ();
  var pager = $('.pager');
  var scrollTopOnClick = true;
  
  if (typeof settings.childSelector != "undefined") 
  {
    children = listElement.find (settings.childSelector);
  }
  
  if (typeof settings.pagerSelector != "undefined") 
  {
    pager = $(settings.pagerSelector);
  }

  if (typeof settings.scrollOnClick != "undefined") 
  {
    scrollTopOnClick = settings.scrollOnClick;
  }

  var numItems = children.length;
  var numPages = Math.ceil (numItems/perPage);
  var pager_prev = $('<li class="previous"><a href="#" class="prev_link">&nbsp;</a></li>');
  var pager_next = $('<li class="next"><a href="#" class="next_link">&nbsp;</a></li>');

  pager.data ("curr", 0);
  
  if (settings.showPrevNext)
  {
    $(pager_prev).appendTo (pager);
  }
  
  var curr = 0;
  while (numPages > curr && (settings.hidePageNumbers == false))
  {
    $('<li><a href="#" class="page_link">' + (curr + 1) + '</a></li>').appendTo (pager);
    curr++;
  }
  
  if (settings.showPrevNext)
  {
    $(pager_next).appendTo (pager);
  }
  
  pager.find ('.page_link:first').addClass ("active");

  pager.find ('.prev_link').addClass ("disabled");
  if (numPages <= 1) 
  {
    pager.find ('.next_link').addClass ("disabled");
  }
  pager.children ().eq (1).addClass ("active");
  
  children.hide ();
  children.slice (0, perPage).show ();
  
  pager.find ('li .page_link').on ("click.xsPaginateLinkClick", function (clickevent)
  {
    clickevent.preventDefault ();
    var clickedPage = $(this).html ().valueOf () - 1;
    goTo (clickedPage, perPage);
    return false;
  });

  pager.find ('li .prev_link').on ("click.xsPaginatePrevClick", function (clickevent)
  {
    clickevent.preventDefault ();
    previous ();
    return false;
  });

  pager.find ('li .next_link').on ("click.xsPaginateNextClick", function (clickevent)
  {
    clickevent.preventDefault ();
    next();
    return false;
  });

  function previous ()
  {
    var goToPage = parseInt (pager.data ("curr")) - 1;
    goTo (goToPage);
  }
  
  function next ()
  {
    goToPage = parseInt (pager.data ("curr")) + 1;
    goTo (goToPage);
  }
  
  function goTo (page)
  {
    var startAt = page * perPage,
    endOn = startAt + perPage;
    
    children.css ({'display':'none',}).slice (startAt, endOn).show ();
    
    if (page >= 1) 
    {
      pager.find ('.prev_link').removeClass ("disabled");
    }
    else 
    {
      pager.find ('.prev_link').addClass ("disabled");
    }
    
    if (page < (numPages - 1)) 
    {
      pager.find ('.next_link').removeClass ("disabled");
    }
    else 
    {
      pager.find ('.next_link').addClass ("disabled");
    }
    
    pager.data ("curr", page);
    pager.children ().removeClass ("active");
    pager.children ().eq (page + 1).addClass ("active");

    _check_paginate_table_pager (pager);
    if (scrollTopOnClick != false) { $(pager).parent ().scrollPageToThis (499); }
  }
};

$.fn.check_and_restructure_table = function ()
{
  var table = this;
  /* provide <thead> if has tr th */
  if ($(table).find ('thead').length == 0)
  {
    var new_thead = $('<thead></thead>');
    $(table).find ('tr').each (function (index, tr) {
      if ($(tr).find ('th').length > 0)
      {
        $(tr).appendTo ($(new_thead));
      }
    });

    if ($(new_thead).children ().length > 0)
    {
      $(new_thead).prependTo ($(table));
    }
  }

  /* wrap tr's in <tbody> but this is already done by default in most browsers */
  if ($(table).find ('tbody').length == 0)
  {
    /* but don't bother if the table is without any tr's */
    if ($(table).find ('tr').length > 0)
    {
      var new_tbody = $('<tbody></tbody>');
      $(table).find ('tr').each (function (index, tr) {
        /* ignore th's -- we are doing the body data here */
        if ($(tr).find ('th').length == 0)
        {
          $(tr).appendTo ($(new_tbody));
        }
      });
      $(new_tbody).appendTo ($(table));
    }
  }

  return table;
}

$.fn.responsiveTableFilterClassname = function (taboo_classnames) {
  var this_element = this;
  if (taboo_classnames == undefined)
  {
    taboo_classnames = Array ('paginate-xs', 'table-split-sm', 'table-xs-select-bycol', 'table-xs-select-byrow');
  }

  $(taboo_classnames).each (function (index, item) {
    $(this_element).removeClass (item);
  });
};

function _new_table (thead, table_classname)
{
  var new_table = $("<table></table>");
  var new_tbody = $("<tbody></tbody>");

  if (table_classname == undefined) { table_classname = "theme-table fillwidth"; }
  if (thead != undefined) { $(thead).appendTo ($(new_table)); }

  $(new_tbody).appendTo ($(new_table));
  $(new_table).addClass (table_classname);
  $(new_table).responsiveTableFilterClassname ();

  return $(new_table);
}

/* the complicated process of splitting a table into 3 columns by cell height instead of number of rows */
$.fn._build_bs_rowcol_table = function ()
{
  var table = this;
  var cols = 3;
  var col = $('<div class="col-xs-12 col-md-4"></div>');

  $(table).check_and_restructure_table (); /* ensure got thead and tbody */

  /* it involves creating a hidden 'buffer element' to calculate the total height and dividing it by 3 */
  function get_cellheight ()
  {
    var cellheight = 0;
    var buffertable = $(table).clone ();
    var bufferrow = $('<div class="row">');
    var buffercol = $('<div style="width:' + (100 / cols) + '%;">');
    
    $(buffercol).css ({
      'visibility':"hidden",
      'position':"absolute",
    });
    
    $(buffertable).check_and_restructure_table ();
    $(buffertable).appendTo ($(buffercol));
    $(buffercol).appendTo ($(bufferrow));
    
    if ($(table).parent ().css ('position') == "static")
    {
      $(table).parent ().css ({ 'position':"relative", });
    }
    
    $(table).after ($(bufferrow));
    $(buffertable).find ('tbody').find ('tr').each (function (ti, tr) {
      cellheight += $(tr).height ();
    });

    $(bufferrow).remove ();
    $(table).parent ().css ({ 'position':"", });

    return cellheight / cols;
  }

  var thead = $(table).find ('thead');
  var rows = $(table).find ('tbody').find ('tr');
  var row = $('<div class="row split-table-rendered hidden-xs hidden-sm"></div>');
  var new_thead = $(thead).clone ();
  var new_table = _new_table (new_thead, $(table).attr ('class'));
  var new_col = $(col).clone ();

  var cellheight = get_cellheight ();
  var heightsofar = 0;

  $(new_table).appendTo ($(new_col));
  $(new_col).appendTo ($(row));
  $(table).after ($(row));

  $.each (rows, function (index, table_row) {
    var new_tr = $(table_row).clone ();
    $(new_tr).appendTo ($(new_table).find ('tbody'));
    heightsofar += $(new_tr).height ();
    if (heightsofar >= cellheight)
    {
      new_col = $(col).clone ();
      new_thead = $(thead).clone ();
      new_table = _new_table (new_thead, $(table).attr ('class'));
      $(new_table).appendTo ($(new_col));
      $(new_col).appendTo ($(row));
      heightsofar = 0;
    }

  });

  $(row).find ('table').each (function (index, gentable) {
    if ($(gentable).find ('tbody').find ('tr').length == 0)
    {
      $(gentable).parent ().remove ();
    }
  });

  $(row).find ('table').matchHeight ();

  $(table).addClass ("has-split-rendered");
};

$.fn.smSplitTable = function ()
{
  var this_element = this;
  $(this_element)._build_bs_rowcol_table ();
};

function _apply_smsplit_table (check_has_split)
{
  if (check_has_split == undefined || check_has_split != true)
  {
    $('.table-split-sm').each (function (index, item) {
      $(item).show ();
      $(item).smSplitTable ();
      $(item).hide ();
    });
  }
  else if (check_has_split == true)
  {
    $('.table-split-sm').filter (':not(.has-split-rendered)').each (function (index, item) {
      $(item).show ();
      $(item).smSplitTable ();
      $(item).hide ();
    });
  }
}

function _clear_rendered_tables ()
{
  $('.paginate-table-rendered, .split-table-rendered').each (function (index, item) {
    $(item).remove ();
  });
}

$.fn.xsPaginateTable = function ()
{
  var this_element = this;
  $(this_element).check_and_restructure_table ();
  var new_wrapper = $('<div class="paginate-table-rendered hidden-md hidden-lg"></div>');
  var new_paginate = $('<ul class="pagination pager"></ul>');
  var new_thead = $(this_element).find ('thead').clone ();
  var new_table = _new_table (new_thead, $(this_element).attr ('class'));
  $(new_table).removeClass ("table-paginate-xs");
  var new_tbody = $(this_element).find ('tbody').clone ();
  $(new_tbody).appendTo ($(new_table));
  var rows_display = (screen.width > screen.height) ? 5 : 9;

  $(new_tbody).xsPaginateTableRows ({
    pagerSelector: new_paginate,
    showPrevNext: true,
    hidePageNumbers: false,
    perPage: rows_display,
    scrollOnClick: false,
  });

  $(new_table).appendTo ($(new_wrapper));
  $(new_paginate).appendTo ($(new_wrapper));
  $(this_element).after ($(new_wrapper));
  $(this_element).addClass ('has-paginate-rendered');

  _check_paginate_table_pager (new_paginate);
};

function _apply_xs_paginate_table (check_has_paginate)
{
  if (check_has_paginate == undefined || check_has_paginate != true)
  {
    $('.table-paginate-xs').each (function (index, item) {
      $(item).xsPaginateTable ();
    });
  }
  else if (check_has_paginate == true)
  {
    $('.table-paginate-xs').filter (':not(.has-paginate-rendered)').each (function (index, item) {
      $(item).xsPaginateTable ();
    });
  }
}

function _tableToArray (table) 
{
  var data = [];
  table.find ('tr').each (function (rowIndex, r) 
  {
    var cols = [];
    $(this).find ('th, td').each (function (colIndex, c) 
    {
      if (parseInt ($(c).attr ('colspan')) > 1)
      {
        for (var i = 0; i < parseInt ($(c).attr ('colspan')); i++)
        {
          cols.push ($(c).html ());
        }
      }
      else
      {
        cols.push ($(c).html ());
      }
    });

    data.push (cols);
  });

  return data;
}

$.fn.xsTableToSelectByRow = function () {
  var this_element = this;
  $(this_element).check_and_restructure_table ();
  if ($(this_element).find ('thead').length == 0)
  {
    console.log ("table header <th> not found");
    return false;
  }

  var table_data = _tableToArray ($(this_element));
  if (table_data.length == 0)
  {
    console.log ("no data in table");
    return false;
  }

  var new_div = $('<div class="selectbyrow-rendered hidden-md hidden-lg"></div>');
  var select_label_content = table_data[0][0];

  var form_group = $('<div></div>');
  $(form_group).addClass ("form-group");
  $(form_group).appendTo ($(new_div));

  var select_label = $('<label></label>');
  $(select_label).html (select_label_content);
  $(select_label).appendTo ($(form_group));

  var select_wrapper = $('<div></div>');
  $(select_wrapper).addClass ("gbly-select xs-enforce-maxwidth");
  $(select_wrapper).appendTo ($(form_group));

  var select_element = $('<select></select>');
  $(select_element).addClass ("form-control table-selectbyrow");
  $(select_element).appendTo ($(select_wrapper));

  for (var i = 1; i < table_data.length; i++)
  {
    var select_option = $('<option></option>');
    var option_val = table_data[i][0];
    $(select_option).attr ({ 'value': i, });
    $(select_option).html (option_val);
    $(select_option).appendTo ($(select_element));

    var select_result_div = $('<div></div>');
    $(select_result_div).attr ({ 'id':"table-selectbyrow-result-" + i, });
    $(select_result_div).addClass ("table-selectbyrow-result text-left");
    if (i != 1)
    {
      $(select_result_div).hide ();
      $(select_result_div).css ({ 'opacity':"0", });
    }
    $(select_result_div).appendTo ($(new_div));

    for (var j = 1; j < table_data[i].length; j++)
    {
      var field_header = $('<div class="title">' + table_data[0][j] + '</div>');
      $(field_header).appendTo ($(select_result_div));

      var field_content = $('<div class="desc">' + table_data[i][j] + '</div>');
      $(field_content).appendTo ($(select_result_div));

      if (j < table_data[i].length - 1)
      {
        $('<div class="clearfix">&nbsp;</div>').appendTo ($(select_result_div));
      }
    }
  }

  $(select_element).on ("change.table-selectbyrow", function () {
    $(select_element).parents ('.selectbyrow-rendered').find ('.table-selectbyrow-result').each (function (index, item) {
      if ($(item).attr ('id') == "table-selectbyrow-result-" + $(select_element).val ())
      {
        // $(item).show ();
        setTimeout (function () {
          /*console.log ("show " + $(item).attr ('id'));*/
          $(item).css ({ 'display': "", });
          $(item).animate ({ opacity: 1.0, }, 333);
        }, 333);
      }
      else
      {
        // $(item).hide ();
        /*console.log ("hide " + $(item).attr ('id'));*/
        $(item).animate ({ opacity: 0.0, }, 333, function () { $(item).css ({ 'display': "none", }); });
      }
    });
  });

  $(this_element).after ($(new_div));
  $(this_element).addClass ("has-selectbyrow-rendered hidden-xs hidden-sm");
};

function _apply_xs_tabletoselect_byrow (check_has_selectbyrow)
{
  if (check_has_selectbyrow == undefined || check_has_selectbyrow != true)
  {
    $('.table-xs-select-byrow, .table-sm-select-byrow').each (function (index, item) {
      $(item).xsTableToSelectByRow ();
    });
  }
  else if (check_has_selectbyrow == true)
  {
    $('.table-xs-select-byrow, .table-sm-select-byrow').filter (':not(.has-selectbyrow-rendered)').each (function (index, item) {
      $(item).xsTableToSelectByRow ();
    });
  }
}

$.fn.xsTableToSelectByCol_display = function (data_map, initial)
{
  if (initial == undefined) { initial = false; }
  var this_element = this;
  
  $(this_element).find ('.select-bycol').each (function (index, item) {
    $(item).css ({ 'display': "none", });
  });

  $(this_element).find ('.select-bycol').filter ('[data-map~="' + data_map + '"]').each (function (index, item) {
    $(item).css ({ 'display': "", });
  });
};

$.fn.xsTableToSelectByCol = function () {
  var this_element = this;
  $(this_element).check_and_restructure_table ();

  if ($(this_element).find ('thead').length == 0)
  {
    console.log ("table header <th> not found");
    return false;
  }

  $(this_element).addClass ("has-selectbycol-rendered");
  var new_div = $('<div class="selectbycol-rendered hidden-md hidden-lg"></div>');
  $(new_div).addClass ($(this_element).attr ('class')).removeClass ("hidden-xs hidden-sm theme-table");

  var form_group = $('<div></div>');
  $(form_group).addClass ("form-group");
  $(form_group).appendTo ($(new_div));

  var select_label = $('<label></label>');
  $(select_label).appendTo ($(form_group));

  var select_wrapper = $('<div></div>');
  $(select_wrapper).addClass ("gbly-select xs-enforce-maxwidth");
  $(select_wrapper).appendTo ($(form_group));

  var select_element = $('<select></select>');
  $(select_element).addClass ("form-control table-selectbyrow");
  $(select_element).appendTo ($(select_wrapper));

  /* clone the table */
  var result_table = $(this_element).clone ();
  $(result_table).removeClass ("hidden-xs hidden-sm table-xs-select-bycol").addClass ("table-selectbycol-rendered");
  $(result_table).appendTo ($(new_div));
  $(result_table).find ('thead tr th').removeClass ("th-secondary");

  /* get ready to handle colspans */
  var col_map_array = Array ();

  $(result_table).find ('tr').each (function (tr_index, tr) 
  {
    if (tr_index == 0)
    {
      /* first row */
      $(tr).hide ();
      $(tr).find ('th').each (function (th_index, th)
      {
        if (th_index == 0)
        {
          /* first row first column */
          $(select_label).html ($(th).html ());
          $(select_label).parent ().addClass ($(th).attr ('class'));
        }
        else
        {
          /* first row not first column */
          var select_option = $('<option></option>');
          $(select_option).attr ({'value':"col-" + th_index});
          $(select_option).html ($(th).html ());
          $(select_option).appendTo ($(select_element));

          if ($(th).attr ('colspan') != undefined && parseInt ($(th).attr ('colspan')) > 1)
          {
            var th_map_index = th_index;
            while (col_map_array[th_map_index] != undefined)
            {
              th_map_index++;
            }
            for (var i = 0; i < parseInt ($(th).attr ('colspan')); i++)
            {
              col_map_array[th_map_index + i] = th_index;
            }
          }
          else
          {
            col_map_array[th_index] = th_index;
          }
        }
      });
    }
    else
    {
      /* not first row */
      $(tr).find ('th, td').each (function (index, item) {
        if ($(item).attr ('colspan') != undefined && parseInt ($(item).attr ('colspan')) > 1)
        {
          for (var i = 0; i < parseInt ($(item).attr ('colspan')); i++)
          {
            if (col_map_array[i] != undefined)
            {
              $(item).attr ({
                'class': ($(item).hasClass ("select-bycol")) ? $(item).attr ('class') : $(item).attr ('class') + " select-bycol",
                'data-map': ($(item).attr ('data-map') != undefined) ? $(item).attr ('data-map') + " col-" + col_map_array[i] : "col-" + col_map_array[i],
              });
            }
          }
        }
        else
        {
          if (col_map_array[index] != undefined)
          {
            $(item).attr ({ 
              'class':"select-bycol", 
              'data-map': "col-" + col_map_array[index],
            });
          }
        }
      });
    }
  });

  $(result_table).xsTableToSelectByCol_display ($(select_element).find ('option').first ().attr ('value'));

  $(select_element).on ("change.table-selectbycol", function () {
    $(result_table).xsTableToSelectByCol_display ($(this).val ());
  });

  $(this_element).after ($(new_div));
  // $(new_div).before ($(form_group));
  $(this_element).addClass ("hidden-xs hidden-sm");
};

function _apply_xs_tabletoselect_byrcol (check_has_selectbycol)
{
  if (check_has_selectbycol == undefined || check_has_selectbycol != true)
  {
    $('.table-xs-select-bycol, .table-sm-select-bycol').each (function (index, item) {
      $(item).xsTableToSelectByCol ();
    });
  }
  else if (check_has_selectbycol == true)
  {
    $('.table-xs-select-bycol, .table-sm-select-bycol').filter (':not(.has-selectbycol-rendered)').each (function (index, item) {
      $(item).xsTableToSelectByCol ();
    });
  }
}

/* document ready functions */
$(document).ready (function () {
  _apply_smsplit_table ();
  _apply_xs_paginate_table ();
  _apply_xs_tabletoselect_byrow ();
  _apply_xs_tabletoselect_byrcol ();
  // _apply_table_col_eq_size ();
});

/* AJAX complete functions */
/* $(document).ajaxComplete (function () {
  _apply_smsplit_table ();
  _apply_xs_paginate_table (true);
  _apply_xs_tabletoselect_byrow (true);
  _apply_xs_tabletoselect_byrcol (true);
  // _apply_table_col_eq_size ();
}); */

/* Browser window resize functions */
$(window).resize (function () {
  if (_input_has_focus () == false)
  {
    /* remove split-tables and re-render them */
    _clear_rendered_tables ();
    _apply_smsplit_table ();
    _reset_pager_overflow ();
    _apply_xs_paginate_table ();
    // _apply_table_col_eq_size ();
  }
});
