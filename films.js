'use strict';
(() => {
  const films = {
    'spring-orchids-mexico': { title: 'Spring Orchids: Mexico', videos: { en: 'XlOR4z7b86s', es: 'XgqaLVp87U4', ja: 'NOPCfVVstzY' } },
    'oaks-and-legacies': { title: 'Encinos y Legados / Oaks and Legacies', videos: { en: 'FnWHSy2JaUc', es: 'yUY1sdDmgKI' } },
    'lily-of-allsaints': { title: 'Lily of Allsaints', videos: { en: '9ozJdv3ggG0', es: '-iy_hTD1Fsc' } }
  };
  const languages = { en: 'English', es: 'Español', ja: '日本語' };
  document.querySelectorAll('.film-watch').forEach(details => {
    const id = details.dataset.film;
    const film = films[id];
    const select = document.getElementById('language-' + id);
    const shell = details.querySelector('.film-video');
    const summary = details.querySelector('summary');
    if (!film || !select || !shell || !summary) return;
    function updatePlayer() {
      const language = select.value;
      const video = film.videos[language];
      if (!video) return;
      summary.textContent = 'Watch here in ' + languages[language];
      // Closed players have no iframe: no third-party request or background audio.
      if (!details.open) { shell.replaceChildren(); return; }
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + video + '?rel=0';
      iframe.title = film.title + ' — ' + languages[language];
      iframe.allow = 'encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      shell.replaceChildren(iframe);
    }
    select.addEventListener('change', updatePlayer);
    details.addEventListener('toggle', () => {
      if (details.open) {
        document.querySelectorAll('.film-watch').forEach(other => {
          if (other !== details) other.open = false;
        });
      }
      updatePlayer();
    });
    updatePlayer();
    details.closest('.film-player-controls').hidden = false;
  });
  const helper = document.getElementById('screening-helper');
  const link = document.getElementById('screening-email');
  if (helper && link) {
    function prepareEnquiry() {
      const get = id => document.getElementById(id).value.trim();
      const title = get('enquiry-film');
      const body = [
        'Dear Andrés,', '', 'I would like to discuss a film screening.', '',
        'Film / programme: ' + title,
        'Preferred language: ' + get('enquiry-language'),
        'Proposed date: ' + (get('enquiry-date') || 'To be confirmed'),
        'Organisation / city: ' + (get('enquiry-place') || 'To be confirmed'),
        '', 'Audience and approximate size: ', 'In person or online: ',
        'Time available / interest in a talk or Q&A: ', '', 'Other questions: ', '', 'Best wishes,'
      ].join('\n');
      link.href = 'mailto:andresr@orchidarc.org?subject=' + encodeURIComponent('Screening enquiry: ' + title) + '&body=' + encodeURIComponent(body);
    }
    helper.addEventListener('input', prepareEnquiry);
    helper.addEventListener('change', prepareEnquiry);
    prepareEnquiry();
    helper.hidden = false;
  }
})();
