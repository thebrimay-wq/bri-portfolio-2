(() => {
  const priority = document.getElementById('priority');
  const coaching = document.querySelector('#coaching img');
  const question = document.querySelector('#coaching blockquote');
  function showCoaching() {
    const option = priority.selectedOptions[0];
    coaching.src = option.dataset.src;
    coaching.alt = 'Maya reviews the raise with ' + option.text + ' selected and can save a step to her Journal.';
    question.textContent = option.dataset.question;
    const zoom = coaching.closest('.zoom');
    if (zoom) zoom.setAttribute('aria-label', 'Enlarge screenshot. ' + coaching.alt);
  }
  priority.hidden = false;
  priority.addEventListener('change', showCoaching);
  window.addEventListener('pageshow', showCoaching);
  showCoaching();

  // These are captured runs of the prototype with one choice changed.
  const outcomes = {
    3: {
      deposit: '$150', match: '$75', left: '$450', income: '$4,433',
      takeaway: 'Tess has $150 more each month for her wedding. At 65, she’s $567 short of her $5,000 monthly goal.'
    },
    6: {
      deposit: '$300', match: '$150', left: '$300', income: '$5,229',
      takeaway: 'Tess puts in an extra $150 and her employer adds another $75 each month. At 65, she’s $229 above her monthly goal.'
    }
  };
  const panel = document.querySelector('.paycheck');
  panel.querySelector('fieldset').hidden = false;
  function showOutcome() {
    const rate = panel.querySelector('input:checked').value;
    panel.querySelectorAll('[data-value]').forEach(el => {
      el.textContent = outcomes[rate][el.dataset.value];
    });
    panel.querySelectorAll('img').forEach(img => {
      img.hidden = img.dataset.rate !== rate;
    });
  }
  panel.addEventListener('change', showOutcome);
  window.addEventListener('pageshow', showOutcome);
  showOutcome();

  // Open the full screen, including the labels that get small in side-by-side views.
  const dialog = document.getElementById('screen-detail');
  if (!dialog.showModal) return;
  const full = dialog.querySelector('img');
  document.querySelectorAll('.someday figure img, .retirement img').forEach(img => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'zoom';
    button.setAttribute('aria-label', 'Enlarge screenshot. ' + img.alt);
    button.setAttribute('aria-haspopup', 'dialog');
    img.replaceWith(button);
    button.append(img);
    button.addEventListener('click', () => {
      full.src = img.src;
      full.alt = img.alt;
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
})();
