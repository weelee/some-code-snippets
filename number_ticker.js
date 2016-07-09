/* number ticker handler */
$.fn.inputChangeTypeNumToText = function ()
{
	var this_element = this;
	$(this_element).attr ({ 
		'ticker-type-prev': $(this_element).attr ('type'), 
		'type':"text", 
	});
}

$.fn.inputRevertType = function ()
{
	var this_element = this;
	if ($(this_element).attr ('ticker-type-prev') != undefined)
	{
		$(this_element).attr ({ 'type': $(this_element).attr ('ticker-type-prev'), });
	}
}

$.fn.mdNumberTicker = function () {
	var this_element = this;
	var $wrap;
	var $tickdown;
	var $tickup;

	$(this_element).inputChangeTypeNumToText ();
	if ($(this_element).parents ('.md-number-ticker-wrapper').length == 0)
	{
		$wrap = $('<div class="md-number-ticker-wrapper">');
		$tickdown = $('<div class="ticker ticker-down">-</div>');
		$tickup = $('<div class="ticker ticker-up">+</div>');
		$wrap.insertAfter ($(this_element));
		$wrap.append ($(this_element), $tickdown, $tickup);
	}
	else
	{
		$wrap = $(this_element).parents('.md-number-ticker-wrapper');
		$tickdown = $wrap.find ('.ticker.ticker-down');
		$tickup = $wrap.find ('.ticker.ticker-up');
	}

	var val_min = (isNaN (parseInt ($(this_element).attr ('min')))) ? undefined : parseInt ($(this_element).attr ('min'));
	var val_max = (isNaN (parseInt ($(this_element).attr ('max')))) ? undefined : parseInt ($(this_element).attr ('max'));

	$tickdown.on ("click.ticker", function (clickevent) {
		var this_val = parseInt ($(this_element).val ());

		if (!isNaN (val_min))
		{
			if (this_val > val_min)
			{
				this_val -= 1;
				$(this_element).val (this_val);
			}
		}
		else
		{
			this_val -= 1;
			$(this_element).val (this_val);
		}

		$(this_element).trigger ("change");
	});

	$tickup.on ("click.ticker", function (clickevent) {
		var this_val = parseInt ($(this_element).val ());

		if (!isNaN (val_max))
		{
			if (this_val < val_max)
			{
				this_val += 1;
				$(this_element).val (this_val);
			}
		}
		else
		{
			this_val += 1;
			$(this_element).val (this_val);
		}

		$(this_element).trigger ("change");
	});

	$(this_element).addClass ("-number-ticker-done-");
};

$.fn.mdNumberTickerRemove = function () {
	var this_element = this;
	var $wrap = $(this_element).parent ('.md-number-ticker-wrapper');
	$(this_element).insertAfter ($wrap);
	$wrap.remove ();

	$(this_element).inputRevertType ();
	$(this_element).removeClass ("-number-ticker-done-")
};

function apply_mdNumberTicker ()
{
	if (get_windowidth () > windowidth_md)
	{
		$('.md-number-ticker').filter (':not(.-number-ticker-done-)').each (function (index, item) {
			$(item).mdNumberTicker ();
		});
	}
	else
	{
		$('.md-number-ticker').each (function (index, item) {
			$(item).mdNumberTickerRemove ();
		});
	}
}

$(document).ready (function () {
	apply_mdNumberTicker ();
});

$(document).ajaxComplete (function () {
	apply_mdNumberTicker ();
});

$(window).resize (function () {
	if (_input_has_focus () == false)
  {
		apply_mdNumberTicker ();
	}
});
