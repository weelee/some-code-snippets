/* <select> validator - not using the ".required" class to maintain consistency and control */
$.validator.addMethod ("required-select", function (value, element) {
  var element_value = $(element).find (":selected").attr ("value");
  return (element_value !== "" && element_value != undefined);
}, 
"You must select an option from the dropdown field.");

/* validate mobile, landline or account number */
jQuery.validator.addMethod ("accounType", function (value, element) {
  if (value == "") return true;

  var mobpatt = /^0[98](\d[\s-]*){9}$/;
  var lndpatt = /^0([1-7][\s-]*){1}(\d[\s-]*){7,8}$/;
  var accpatt = /^(\d[\s-]*){9}$/;
  return mobpatt.test (value) || lndpatt.test (value) || accpatt.test (value);
}, 
'Please enter a valid account number.');

/* validate mobile or landline phone numbers only */
jQuery.validator.addMethod ("validPhone", function (value, element) {
  if (value == "") return true;

  var mobpatt = /^0[98](\d[\s-]*){9}$/;
  var lndpatt = /^0([1-7][\s-]*){1}(\d[\s-]*){7,8}$/;
  return mobpatt.test (value) || lndpatt.test (value);
}, 
'Please enter a valid phone number.');

/* validate mobile phone numbers only */
jQuery.validator.addMethod ("validMobile", function (value, element) {
  if (value == "") return true;

  var mobpatt = /^0[98](\d[\s-]*){9}$/;
  return mobpatt.test (value);
}, 
'Please enter a valid mobile number.');

/* validate mobile phone numbers only */
jQuery.validator.addMethod ("validLandAccount", function (value, element) {
  if (value == "") return true;
  
  var lndpatt = /^0([1-7][\s-]*){1}(\d[\s-]*){7,8}$/;
  var accpatt = /^(\d[\s-]*){9}$/;
  return lndpatt.test (value) || accpatt.test (value);
}, 
'Please enter a valid account or landline number.');


/* require from group method */
$.validator.addMethod ("require_from_group", function (value, element, options) {
  var $fields = $(options[1], element.form);
  var $fieldsFirst = $fields.eq(0);
  var validator = $fieldsFirst.data("valid_req_grp") ? $fieldsFirst.data("valid_req_grp") : $.extend({}, this);
  var isValid = $fields.filter(function () {
    return validator.elementValue (this);
  }).length >= options[0];

  // Store the cloned validator for future validation
  $fieldsFirst.data("valid_req_grp", validator);

  // If element isn't being validated, run each require_from_group field's validation rules
  if (!$(element).data("being_validated")) {
    $fields.data("being_validated", true);
    $fields.each(function () {
      validator.element(this);
    });
    $fields.data("being_validated", false);
  }
  return isValid;
  }, 
  $.validator.format("Please fill at least {0} of these fields.")
);


/* build jQuery Validation rules and messages from the input fields' [form-validate-rule] and [form-validate-message] attributes */
function _validate_build_rules (form)
{
  var returnconfig = {};
  returnconfig['form_rules'] = {};
  returnconfig['form_messages'] = {};

  $(form).find ('[form-validate-rule]').each (function (index, field) {
    var fieldrules = $(field).attr ('form-validate-rule').split ('|');
    var fieldmessages = Array ();
    if ($(field).attr ('form-validate-message') != undefined)
    {
      fieldmessages = $(field).attr ('form-validate-message').split ('|');
    }

    var thisfieldrule = {};
    var thisfieldmessage = {};
    $(fieldrules).each (function (index, item) {
      /* field rules */
      var rule_item = item.split (':');
      if (rule_item[0] == "require_from_group")
      {
        var field_attr_val = "[form-validate-requiregroup='" + $(field).attr ('form-validate-requiregroup') + "']";
        thisfieldrule[rule_item[0]] = [parseInt ($(field).attr ('form-validate-requiregroupcount')), field_attr_val];
      }
      else
      {
        thisfieldrule[rule_item[0]] = (rule_item[1] == undefined) ? true : rule_item[1];
      }
      
      /* error messages */
      if (fieldmessages[index] != undefined && fieldmessages[index].length > 0)
      {
        thisfieldmessage[rule_item[0]] = fieldmessages[index];
      }
    });

    returnconfig['form_rules'][$(field).attr ('name')] = thisfieldrule;
    returnconfig['form_messages'][$(field).attr ('name')] = thisfieldmessage;
  });

  return returnconfig;
}

/* generic ".globe-form-validate" validation */
$.fn.globeFormValidateWireUp = function ()
{
  var form = this;

  var form_validate_config = _validate_build_rules (form);
  $(form).validate ({
    rules: form_validate_config.form_rules,
    messages: form_validate_config.form_messages,
    showErrors: function (errorMap, errorList) {
      if (this.numberOfInvalids () > 0)
      {
        $(form).trigger ("validate.ERROR");
      }
      else
      {
        $(form).trigger ("validate.VALID");
      }
      this.defaultShowErrors ();
    },
    invalidHandler: function (theform, thevalidator) {
      $(form).trigger ("validate.SUBMITERROR");
    },
    submitHandler: function(form) {
      // formSubmitHandler (form);

      /* the following is required because there is a <button.form-control> field type to validate */
      if ($(form).find ('[form-validate-rule].error').length == 0)
      {
        console.log ('Form ready to submit');
        $(form).trigger ("validate.SUBMIT");
      }
    },
  });

  $(form).addClass ("-form-validate-wired-");
};

/* special: validate <button.form-control> elements in forms with validator */
$.fn.globeFormValidateButtonField = function ()
{
  var form = this;
  var buttonfields = 0;
  var validator = $(form).validate ();

  /* validate each button after their respective dropdown is closed */
  $(form).find ('.dropdown-select').each (function (wrapper_index, wrapper) 
  { 
    var button = $(wrapper).find ('button.form-control[form-validate-rule]').filter (':visible');
    $(wrapper).on ("hidden.bs.dropdown", function () {
      setTimeout (function () {
        validator.element (button);
      }, 99);
    });
    buttonfields++;
  });

  if (buttonfields > 0)
  {
    /* have to manually trigger validation of (:visible) buttons on form submit */
    $(form).on ("submit.checkButtonField", function (event) {
      $(form).find ('button.form-control[form-validate-rule]').filter (':visible').each (function (buttonindex, button) {
        validator.element (button);
      });
    });
  }
};

function _apply_globe_validate_form ()
{
  $('.globe-validate-form').filter (':not(.-form-validate-wired-)').each (function (index, form) {
    $(form).globeFormValidateWireUp ();
    $(form).globeFormValidateButtonField ();
  });
}

/* document ready functions */
$(document).ready (function () {
  _apply_globe_validate_form ();
});

/* AJAX complete functions */
$(document).ajaxComplete (function () {
  _apply_globe_validate_form ();
});

/* Bootstrap on modal shown (after modal animation completed) */
$('.modal').each (function (index, modal) {
  $(modal).on ("shown.bs.modal", function (showevent) {
    _apply_globe_validate_form ();
  });
});
