
(function (Drupal, once) {
  Drupal.behaviors.pojasnjenjeServisa = {
    attach(context) {
      once(
        'pojasnjenje-servisa',
        '.service-explanations',
        context
      ).forEach((wrapper) => {
        const searchInput = wrapper.querySelector(
          '.service-explanations__search-input'
        );

        const searchButton = wrapper.querySelector(
          '.service-explanations__search-button'
        );

        const rows = Array.from(
          wrapper.querySelectorAll('.service-explanations__row')
        );

        const emptyMessage = wrapper.querySelector(
          '.service-explanations__empty'
        );

        // ACCORDION
        rows.forEach((row) => {
          const item = row.querySelector(
            '.service-explanations__item'
          );

          if (!item) {
            return;
          }

          const trigger = item.querySelector(
            '.service-explanations__trigger'
          );

          const content = item.querySelector(
            '.service-explanations__content'
          );

          if (!trigger || !content) {
            return;
          }

          trigger.addEventListener('click', () => {
            const isOpen = trigger.getAttribute('aria-expanded') === 'true';

            trigger.setAttribute('aria-expanded', String(!isOpen));
            content.hidden = isOpen;
            item.classList.toggle('is-open', !isOpen);
          });
        });

        // SEARCH
        const normalizeText = (text) => {
          return text
            .toLocaleLowerCase('sr-Latn')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
        };

        const filterServices = () => {
          const query = normalizeText(searchInput.value);
          let visibleCount = 0;

          rows.forEach((row) => {
            const item = row.querySelector(
              '.service-explanations__item'
            );

            if (!item) {
              return;
            }

            const searchableText = normalizeText(item.textContent);

            const matches = searchableText.includes(query);

            row.hidden = !matches;

            if (matches) {
              visibleCount++;
            }
          });

          if (emptyMessage) {
            emptyMessage.hidden = visibleCount > 0;
          }
        };

        searchInput.addEventListener('input', filterServices);

        searchButton.addEventListener('click', filterServices);
      });
    }
  };
})(Drupal, once);
