/* responsive datepicker handler */
function isInteger (n) 
{
  return n % 1 === 0;
}

/* convert Date object into formatted string */
function format_date2string (inputdate)
{
  if (isNaN (inputdate.getTime()))
  {
    return null;
  }

  var daystring;
  var monthstring;

  if (inputdate.getDate() < 10)
  {
    daystring = "0" + inputdate.getDate ();
  }
  else
  {
    daystring = "" + inputdate.getDate ();
  }

  if ((inputdate.getMonth () + 1) < 10)
  {
    monthstring = "0" + (inputdate.getMonth () + 1);
  }
  else
  {
    monthstring = "" + (inputdate.getMonth () + 1);
  }

  // console.log (daystring);
  var outstring = inputdate.getFullYear () + "-" + monthstring + "-" + daystring;

  return outstring;
}

/* convert string into date object */
function convert_string2date (inputstring)
{
  var outdate = new Date (inputstring.replace(/-/g, "/")); /* screw you, Safari 5 for Windows */
  if (isNaN (outdate.getTime()))
  { 
    return false;
  }

  return outdate;
}

function get_dateObj (input)
{
  /* is "YYYY-MM-DD" */
  var datepatt = /^\d{4}\-\d{2}\-\d{2}$/;

  if (datepatt.test (input))
  {
    return convert_string2date (input);
  }

  /* is digit */
  if (isInteger (input))
  {
    /* this is a valid datepicker numeric day constraint */
    return input;
  }

  return false;
}

function _validate_yyyymmdd (instring)
{
  var datepatt = /^\d{4}\-\d{2}\-\d{2}$/;
  if (datepatt.test (instring) == true)
  {
    return true;
  }
  else
  {
    return false;
  }
}

function get_dateStr (input)
{
  /* is "YYYY-MM-DD" */
  if (_validate_yyyymmdd (input))
  {
    return input;
  }

  /* is digit */
  if (isInteger (input))
  {
    var outdate = new Date ();
    outdate.setDate (outdate.getDate () + parseInt (input));
    return format_date2string (outdate);
  }

  return false;
}

/* 
Create a submission hidden input field that uses YYYY-MM-DD date format,
using the name of the original input field,
and prepending the original field name with "-display-".
*/
$.fn.createSubmitField = function (options) {
  var field = this;
  var submitfield = $('<input>');
  $(submitfield).attr ({
    'type': "hidden",
    'name': "-submit-" + $(field).attr ('name'),
  });

  $(field).after ($(submitfield));

  return submitfield;
};

/* set up datepicker field that uses Month Date, Year format for Philippines */
$.fn.toDatepicker = function (options) {
  var field = this;

  if ($(field).hasClass ("hasDatepicker")) { return; } // prevent double-fire on window.resize

  var form = $(field).parents ('form');
  var validata = $(form).data ('validator');

  var settings = $.extend ({
    dateFormat: "M dd, yy",
    constrainInput: true,
    altField: $(field).createSubmitField (),
    altFormat: "yy-mm-dd",
  }, options);

  if (validata != undefined)
  {
    settings.onClose = function (datetext, datepickobj) {
      validata.element ($(field));
    };
  }

  if ($(field).attr ('minDate') != undefined && $(field).attr ('minDate') != "")
  {
    var minDate = get_dateObj ($(field).attr ('minDate'));
    settings.minDate = minDate;
  }

  if ($(field).attr ('maxDate') != undefined && $(field).attr ('maxDate') != "")
  {
    var maxDate = get_dateObj ($(field).attr ('maxDate'));
    settings.maxDate = maxDate;
  }

  $(field).attr ({ 'type': "text", });
  $(field).datepicker (settings);

  if ($(field).val () != undefined && $(field).val () != "")
  {
    var dateObj = convert_string2date ($(field).val ());
    $(field).datepicker ("setDate", dateObj);
  }
  else if ($(field).attr ('value') != undefined && $(field).attr ('value') != "")
  {
    var dateObj = convert_string2date ($(field).attr ('value'));
    $(field).datepicker ("setDate", dateObj);
  }

};

$.fn.toTypeDate = function (options) {
  var field = this;
  if ($(field).attr ('type') == "date") { return; } // prevent repeat if browser fires window.resize twice

  var settings = $.extend ({}, options);
  var fielddate = $(field).datepicker ("getDate");
  var fieldvalue;

  if (fielddate != null)
  {
    fieldvalue = new Date (fielddate.getTime ());
  }

  if (fieldvalue == undefined)
  {
    if (_validate_yyyymmdd ($(field).attr ('value')))
    fieldvalue = convert_string2date ($(field).attr ('value'));
  }

  /* convert to type date and remove all traces of datepicker */
  $(field).datepicker ("destroy");
  $(field).removeClass ("hasDatepicker");
  $(field).attr ({ 'type':"date", });

  /* remove dynamically-created submission date field */
  $(field).parent ().find ('input[type="hidden"][name="-submit-' + $(field).attr ('name') + '"]').remove ();
  
  if ($(field).attr ('minDate') != undefined && $(field).attr ('minDate') != "")
  {
    var minDate = get_dateStr ($(field).attr ('minDate'));
    $(field).attr ({'min': minDate, });
  }

  if ($(field).attr ('maxDate') != undefined && $(field).attr ('maxDate') != "")
  {
    var maxDate = get_dateStr ($(field).attr ('maxDate'));
    $(field).attr ({'max': maxDate, });
  }

  if (fieldvalue != null)
  {
    $(field).val (format_date2string (fieldvalue));
  }
};

$.fn.checkDateFieldName = function (options) {
  var field = this;
  var settings = $.extend ({}, options);

  if ($(field).attr ('name') == "" || $(field).attr ('name') == undefined)
  {
    $(field).attr ({'name': "date-" + generateUUID (), });
  }
};

function _apply_responsive_datepicker ()
{
  /* hide opened datepicker window */
  $('.datepicker').each (function (index, item) {
    $(item).datepicker ("hide");
  });

  if (is_atleast_sm ())
  {
    $('.datepicker.sm-datepicker').filter (':not(.-sm-datepicker-wired-)').each (function (index, field) {
      $(field).checkDateFieldName ();
      $(field).toDatepicker ();
      $(field).addClass ("-sm-datepicker-wired-");
      $(field).prop ('readonly', true);
    });
  }
  else
  {
    $('.datepicker.sm-datepicker').each (function (index, field) {
      $(field).toTypeDate ();
      $(field).removeClass ("-sm-datepicker-wired-");
      $(field).prop ('readonly', false);
    });
  }
}

function _apply_responsive_daterange ()
{
  /* this should only be executed on datepickers */
  $('.-js-date-range').each (function (index, group) {
    var field_from = $(group).find ('.date-range.date-from');
    var field_to = $(group).find ('.date-range.date-to');
    if ($(field_from).length == 0 || $(field_to).length == 0) { return false; }

    switch ($(field_from).attr ('type'))
    {
      case "date":
        $(field_from).off ("change.rangecheck").on ("change.rangecheck", function () {
          $(field_to).attr ({ 'min': $(field_from).val (), });
        });

        $(field_to).off ("change.rangecheck").on ("change.rangecheck", function () {
          $(field_from).attr ({ 'max': $(field_to).val (), });
        });

        break;

      case "text":
      default:
        $(field_from).datepicker ("option", "onSelect", function (dateStr, dateObj) {
          var dateFrom = $(field_from).datepicker ("getDate");
          $(field_to).datepicker ("option", "minDate", dateFrom);
        });

        $(field_to).datepicker ("option", "onSelect", function (dateStr, dateObj) {
          var dateTo = $(field_to).datepicker ("getDate");
          $(field_from).datepicker ("option", "maxDate", dateTo);
        });
        break;
    }
  });
}

$(document).ready (function () {
  _apply_responsive_datepicker ();
  _apply_responsive_daterange ();
});

$(window).resize (function () {
  _apply_responsive_datepicker ();
  _apply_responsive_daterange ();
});

$(document).ajaxComplete (function () {
 _apply_responsive_datepicker ();
 _apply_responsive_daterange ();
});
