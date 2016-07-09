var isIE;

/* custom file upload handler */
function file_upload_check_undo  ()
{
  if ($('#_file-upload-recycle-bin').find ('.file-upload-wrapper').length > 0)
  {
    $('.undoFiles').show ();
  }
  else
  {
    $('.undoFiles').hide ();
  }
}

// Custom file upload on change
$.fn.custom_file_upload_onchange = function (input_element) {
  var files = [], fileArr, filename;

  $file = $(this);
  if (input_element == undefined) { input_element = $(this).parents('.file-upload-wrapper').find ('.file-upload-input'); }
  $file.parents ('.file-upload-wrapper').find ('.cancelUpload').css ({ display: "", });

  // If multiple is supported then extract
  // all filenames from the file array
  if (multipleSupport) {
    fileArr = $file[0].files;
    for (var i = 0, len = fileArr.length; i < len; i++) {
      files.push (fileArr[i].name);
    }

    filename = files.join(', ');

  // If not supported then just take the value
  // and remove the path to just show the filename
  } 
  else 
  {
    filename = $file.val().split('\\').pop();
  }

  // console.log ("Attached: " + filename);

  // Set the value, show the filename in title tooltip, and set focus
  $(input_element).val (filename).attr ('title', filename).focus ();
  $('.undoFiles').hide (); // hide Undo remove
  // inspectAllInputFields (); // check all required fields
};

// function for cancel file attach button click
$.fn.cancelUploadWireUp = function () {
  var this_element = this;
  $(this).unbind ("click.customCancelFileUpload").on ("click.customCancelFileUpload", function (e) {
    // console.log ("delete");
    var this_file_upload = $(this).parents ('.file-upload-wrapper');
    var this_file_element = $(this_file_upload).find ('input.custom-file-upload-hidden');
    // var this_file_input = $(this_file_upload).find ('input.file-upload-input');

    // resetFormField (this_file_element); // remove file upload values
    // resetFormField (this_file_input); // clear filename input field
    // $(this).hide(); // hide the cancel upload button
    var $replacement = $(this_file_element).clone ();
    $replacement.removeClass ("custom-file-upload-hidden");
    $(this_file_upload).after ($replacement);
    $(this_file_upload).appendTo ($('#_file-upload-recycle-bin'));
    $replacement.customFile ();

    // inspectAllInputFields (); // check all required fields
    file_upload_check_undo (); // check if there are any files left in the recycle bin
  });
};

$.fn.undoCancelUploadWireUp = function () {
  var this_element = this;
  $(this_element).unbind ("click.undoCancelFileUpload").on ("click.undoCancelFileUpload", function () {
    var pop_element = $('#_file-upload-recycle-bin').find ('.file-upload-wrapper').last ();
    var restore_container = $('#' + $(pop_element).attr ('data-restore'));

    $(restore_container).empty ();
    $(pop_element).appendTo ($(restore_container));
    // console.log ("Undos available: " + $('#_file-upload-recycle-bin').find ('.file-upload-wrapper').length);
    file_upload_check_undo (); // check if there are any files left in the recycle bin
    // inspectAllInputFields (); // check all required fields
    // resetErrorFields (); // clear all error messages
  });
};

$.fn.submitHasCustomFileUploadWireUp = function ()
{
  var this_element = this;
  $(this_element).unbind ("click.submitWithCustomFiles").on ("click.submitWithCustomFiles", function (event) {
    $('#_file-upload-recycle-bin').empty (); // purge file "recycle bin" before submitting
    // console.log ("recycled");
  });
};

// create file upload recycle bin
function _create_recycle_bin ()
{
  var $bin = $('<div>');
  $bin.attr ({ 'id': "_file-upload-recycle-bin" });
  $bin.css ({ 'display': "none", });
  $bin.appendTo ($('body'));
}

// Custom file upload
function define_custom_fileupload ()
{
  // Browser supports HTML5 multiple file?
  multipleSupport = typeof $('<input/>')[0].multiple !== 'undefined';
  // if (multipleSupport == true) { console.log ("Multiple file uploads supported."); }
  //isIE = /msie/i.test (navigator.userAgent);
  isIE = $('body').hasClass ("msie");
}

$.fn.customFile = function (can_cancel, label_placeholder, label_button) {

  if (label_placeholder == undefined) { label_placeholder = "Attach file"; }
  if (label_button == undefined) { label_button = "Browse"; }
  if (can_cancel == undefined) { can_cancel = false; }

  return this.each (function () {

    if (!$(this).hasClass ("custom-file-upload-hidden")) // do not process it again
    {
      var $file = $(this).addClass('custom-file-upload-hidden'); // the original file input
      var $wrap = $('<div class="file-upload-wrapper">');
      var $container = $(this).parent ();
      // Button that will be used in non-IE browsers
      var $button = $('<div class="btn medium primary file-upload-button">' + label_button + '</div>');
      // Hack for IE
      var $label = $('<label class="btn medium primary file-upload-button" for="'+ $file[0].id +'"><a>' + label_button + '</a></label>');
      var $input = $('<input type="text" class="file-upload-input" name="file-upload-input" placeholder="' + label_placeholder + '" />');
      var $cancel = $('<div class="cancelUpload">&times;</div>');

      $input.addClass ($(this).attr ('class')).removeClass ("custom-file-upload-hidden");
      // Hide by shifting to the left so we
      // can still trigger events
      $file.css({
        'position': "absolute",
        'visibility': "hidden",
      });

      // hide the cancel file attach button first
      $cancel.hide ();

      // build
      if (can_cancel == false)
      {
        $wrap.insertAfter ($file).append ($file, $input, ( isIE ? $label : $button ));  
      }
      else
      {
        $wrap.insertAfter ($file).append ($file, $input, ( isIE ? $label : $button ), $cancel);
      }

      // identify original location of the file
      if ($container.attr ('id') == undefined)
      {
        var new_id;
        do
        { 
          new_id = generateUUID ();
        }
        while ($('#' + new_id).length > 0);

        $container.attr ({ 'id': new_id, });
      }
      $wrap.attr ({ 'data-restore': $container.attr ('id'), });

      // Prevent focus
      $file.attr('tabIndex', -1);
      $button.attr('tabIndex', -1);

      $input.on ("click.customFileBrowse", function (clickEvent) {
        $file.click (); // Open file upload dialog
      });

      $button.on ("click.customFileBrowse", function (clickEvent) {
        clickEvent.preventDefault ();
        // console.log ("Custom file upload browse click");
        $file.click (); // Open file upload dialog
      });

      $file.unbind("click.defaultFileClick").on ("click.defaultFileClick", function () {
        // console.log ("Default file browse open");
      });

      $file.on ("change.customFileAddNew", function() {
        $(this).custom_file_upload_onchange ();
      });

      if (can_cancel == true)
      {
        $cancel.cancelUploadWireUp ();
      }

      if ($('body').find ('#_file-upload-recycle-bin').length == 0) { _create_recycle_bin (); }
      $('.undoFiles').undoCancelUploadWireUp ();
      $('.undoFiles').hide ();
      $(this).parents ('form').find ('.sendRequestBtn').submitHasCustomFileUploadWireUp ();

    } // if ($(this).hasClass ("custom-file-upload-hidden"))

  });

};

function custom_file_upload ()
{
  $('.custom-file-upload input[type=file]').customFile ();
  return "Custom file upload fields: " + $('.custom-file-upload .file-upload-input').length;
}

$.fn.customImageFile = function () {

  return this.each (function () {

    if (!$(this).hasClass ("custom-file-upload-hidden")) // do not process it again
    {
      var $form = $(this).parents ('form');
      var $file = $(this).addClass('custom-file-upload-hidden'); // the original file input

      var $container = $(this).parent ();

      // Button that will be used in non-IE browsers
      var $button = $container.find (".file-browser-trigger");

      // Hack for IE
      if (isIE == true)
      {
        var $label = $('<label for="'+ $file[0].id +'"></label>');
        $label.prependTo ($container);
        $button.appendTo ($label);
      }

      // Hide by shifting to the left so we
      // can still trigger events
      $file.css({
        'position': "absolute",
        'visibility': "hidden",
      });

      // Prevent focus
      $file.attr('tabIndex', -1);
      $button.attr('tabIndex', -1);

      $button.on ("click.customFileBrowse", function (clickEvent) {
        clickEvent.preventDefault ();
        // console.log ("Custom file upload browse click");
        $file.click (); // Open file upload dialog
      });

      $file.unbind("click.defaultFileClick").on ("click.defaultFileClick", function () {
        // console.log ("Default file browse open");
      });

      $file.on ("change.customImageFileAddNew", function() {
        $form.trigger ("update.customImageUpload");
      });

    }

  });

};

function custom_image_upload ()
{
  $('.custom-image-upload input[type=file]').customImageFile ();
  return "Custom image upload fields: " + $('.custom-image-upload .file-upload-input').length;
}

function handler_cancel_fileupload ()
{
  $('.cancelUpload').each (function (index, item) {
    $(item).cancelUploadWireUp ();
  });
}

$(document).ready (function () {
  define_custom_fileupload ();
  custom_file_upload ();
  custom_image_upload ();
});

$(document).ajaxComplete (function () {
  custom_file_upload ();
  custom_image_upload ();
});
