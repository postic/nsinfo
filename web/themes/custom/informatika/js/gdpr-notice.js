
(function (Drupal, once) {
  Drupal.behaviors.gdprNotice = {
    attach(context) {
      once('gdpr-notice', '#gdpr-notice', context).forEach((notice) => {
        const acceptButton = notice.querySelector('#gdpr-accept');
        const storageKey = 'informatika_gdpr_notice_accepted';

        if (localStorage.getItem(storageKey) === 'true') {
          return;
        }

        notice.hidden = false;

        acceptButton.addEventListener('click', () => {
          localStorage.setItem(storageKey, 'true');
          notice.hidden = true;
        });
      });
    }
  };
})(Drupal, once);
