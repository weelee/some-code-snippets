/* handle inline form */
$.fn.formInlineEdit = function () {

	function formInlineGenerateField (item)
	{
		var this_type = $(item).attr ('type');
		var this_name = $(item).attr ('name');
		var this_value = $(item).text ();
		var this_required = "";
		if ($(item).attr ('required') == "true")
		{
			this_required = "required";
		}

		var editfield = $('<input class="form-control inline-edit-field" data-target="' + $(item).attr ("data-name") + '" type="' + this_type + '" name="' + this_name + '" value="" placeholder="' + this_value + '" ' + this_required + '>');

		return editfield;
	}

	function formInlineGenerateSave (data_target)
	{
		var editsave = $('<a data-target="' + data_target + '" class="inline-edit-save">Save</a>');
		return editsave;
	}

	var this_form = this;

	if ($(this_form).find (".inline-edit-toggle").length == 0)
	{
		return false;
	}

	$(this_form).find (".inline-edit-toggle").each (function (index, item) {
		var this_target = $(item).attr ('data-target');
		var target_element = $(this_form).find ('[data-name="' + this_target + '"]');
		if ($(target_element).length == 0) { console.log ('abort'); return; }

		var editfield = $(this_form).find ('.inline-edit-field[data-target="' + this_target + '"]');
		if ($(editfield).length == 0)
		{
			console.log ("editfield not found");
			return false;
		}

		$(editfield).hide ();
		

		var editsave = $(this_form).find ('.inline-edit-save[data-target="' + this_target + '"]');
		if ($(editsave).length == 0)
		{
			console.log ("savelink not found");
			return false;
		}

		$(editsave).hide ();

		function trigger_edit ()
		{
			$(item).hide ();
			$(target_element).hide ();
			$(editsave).show ();
			$(editfield).show ();
			$(editfield).focus ();
		}

		function cancel_edit ()
		{
			$(item).show ();
			$(target_element).show ();
			$(editsave).hide ();
			$(editfield).hide ();
			$(this_form).data ('validator').resetForm ();
		}

		function trigger_save ()
		{
			if ($(this_form).find ('[aria-invalid="true"]').length > 0)
			{
				return false;
			}

			$(item).show ();
			
			if ($(editfield).val () != "")
			{ 
				$(target_element).text ($(editfield).val ()); 
				$(editfield).attr ({ 'placeholder': $(editfield).val (), });
			}
			$(editfield).hide ();

			$(target_element).show ();
			$(editsave).hide ();

			$(this_form).trigger ("ajaxsubmit.inlineFormEdit");
		}
		
		$(item).on ("click.triggerInlineEdit", function (clickevent) {
			clickevent.preventDefault ();
			trigger_edit ();
		});

		$(editsave).on ("click.triggerInlineEditSave", function (clickevent) {
			clickevent.preventDefault ();
			trigger_save ();
		});

		$(editfield).on ("blur.cancelInlineEdit", function () {
			/* in case user clicked on Save, set dely before cancelling */
			if (!$(editfield).hasClass ("error"))
			{
				setTimeout (function () { cancel_edit (); }, 99);
			}
		});

		$(document).on ("keyup.handleKeyboardEvent", function (keynote) {
			if (keynote.key == "Escape" || keynote.keyCode == 27)
			{
				if ($(editfield).is (':focus'))
				{
					cancel_edit ();
				}
			}
			if (keynote.key == "Enter" || keynote.keyCode == 13)
			{
				if ($(editfield).is (':focus'))
				{
					trigger_save ();
				}
			}
		});

	});

	$(this_form).addClass ("-form-inline-edit-wired-");
};

function form_inline_edit_wireup ()
{
	$(".-js-form-inline-edit").filter (":not(.-form-inline-edit-wired-)").each (function (index, item) {
		$(item).formInlineEdit ();
	});
}

$(document).ready (function () {
  form_inline_edit_wireup ();
});