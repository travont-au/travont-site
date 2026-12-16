/* Contact form.
   The site is static, so there is nowhere to post a form to yet. Until a form
   service is chosen (see HANDOVER.md), Send opens the visitor's own email app
   with their message filled in. Nothing is sent to or stored by this site. */
(function () {
  'use strict';

  var TO = 'hello@travont.com';
  var form = document.getElementById('hello-form');
  if (!form) return;
  var status = document.getElementById('hello-status');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    var data = new FormData(form);
    var name = String(data.get('name') || '').trim();
    var subject = 'Hello from ' + name + ' (' + data.get('need') + ')';
    var body = String(data.get('message') || '').trim() + '\n\n' + name + '\n' + String(data.get('email') || '').trim();

    window.location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

    if (status) {
      status.textContent = 'Your email app should now be open with the message ready to send. If nothing opened, write to ' + TO + '.';
    }
  });
})();
