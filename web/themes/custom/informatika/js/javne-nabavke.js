
(function (Drupal, once) {
  Drupal.behaviors.javneNabavkeFilter = {
    attach(context) {
      once(
        'javne-nabavke-filter',
        '[data-javne-nabavke-filters]',
        context
      ).forEach((filters) => {
        const page = filters.closest('.javne-nabavke');
        const table = page?.querySelector('table');

        if (!table) {
          return;
        }

        const rows = Array.from(
          table.querySelectorAll('tbody tr')
        );

        const normalize = (value) =>
          value.trim().toLocaleLowerCase('sr').replace(/\s+/g, ' ');

        const items = rows.map((row) => {
          const cell = row.querySelector(
            'td[headers*="field-javna-nabavka-kategorija"]'
          );

          const name = cell?.textContent.trim() || '';

          return {
            row,
            name,
            key: normalize(name),
          };
        });

        const categories = new Map();

        items.forEach((item) => {
          if (item.key && !categories.has(item.key)) {
            categories.set(item.key, item.name);
          }
        });

        if (categories.size === 0) {
          filters.hidden = true;
          return;
        }

        filters.replaceChildren();
        filters.hidden = false;

        function createButton(label, category, active = false) {
          const button = document.createElement('button');

          button.type = 'button';
          button.className = 'javne-nabavke__filter';
          button.textContent = label;
          button.setAttribute('aria-pressed', String(active));

          if (active) {
            button.classList.add('is-active');
          }

          button.addEventListener('click', () => {
            items.forEach((item) => {
              item.row.hidden =
                category !== 'all' && item.key !== category;
            });

            filters.querySelectorAll('button').forEach((element) => {
              const isActive = element === button;

              element.classList.toggle('is-active', isActive);
              element.setAttribute('aria-pressed', String(isActive));
            });
          });

          return button;
        }

        filters.appendChild(
          createButton('Све набавке', 'all', true)
        );

        categories.forEach((name, key) => {
          filters.appendChild(createButton(name, key));
        });
      });
    },
  };
})(Drupal, once);
