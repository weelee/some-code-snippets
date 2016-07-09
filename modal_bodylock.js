/* touch and drag events are not affected by pointer-events:none; */
function _apply_modal_touchlock ()
{
  $('.modal').filter (':not(.-body-touch-locked-)').each (function (index, modal) {

    var modal_content = $(modal).find ('.modal-content');

    $(modal).on ("shown.bs.modal", function (showevent) {
      $(modal).on ('touchstart.stopdrag touchmove.stopdrag', function (touchevent) {
        if (!modal_content.is (touchevent.target) && !modal_content.has (touchevent.target).length)
        {
          touchevent.preventDefault ();
        }
      });
    });

    $(modal).on ("hide.bs.modal", function (hiddenevent) {
      $(modal).off ('touchstart.stopdrag touchmove.stopdrag');
    });

    $(modal).addClass ('-body-touch-locked-');
  });
}

$(document).ready (function () {
  _apply_modal_touchlock ();
});

$(document).ajaxComplete (function () {
  _apply_modal_touchlock ();
});
