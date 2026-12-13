$(function () {
  // highlight the current page in the menu
  $('nav a[data-p="' + $('body').data('page') + '"]').addClass('on');

  // fill the skill bars
  setTimeout(function () {
    $('.bar i').each(function () { $(this).css('width', $(this).data('w') + '%'); });
  }, 300);

  // print button
  $('#printBtn').on('click', function () { window.print(); });

  // contact form check
  $('#cform').on('submit', function (ev) {
    ev.preventDefault();
    var name = $.trim($('#n').val()), email = $.trim($('#e').val()), text = $.trim($('#m').val());
    var $msg = $('#msg').removeClass('ok err');
    if (!name || !text) { $msg.addClass('err').text('Please fill in your name and message.'); return; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { $msg.addClass('err').text('Please enter a valid email address.'); return; }
    $msg.addClass('ok').text('Thanks, ' + name + '! Your message is ready to send.');
    this.reset();
  });
});
