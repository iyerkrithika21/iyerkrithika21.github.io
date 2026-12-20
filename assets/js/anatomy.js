// All frames come from the original research outputs. Preserve the static figures
// until their interactive versions are ready, including when JavaScript is off.
(function () {
  'use strict';
  const studies = {
    ventricles: {
      label: 'Ventricular shape', files: ['ventricles-steps'], count: 36, delay: 360,
      width: 512, height: 325,
      draw(ctx, images, step) {
        ctx.drawImage(images[0], (step % 6) * 512, Math.floor(step / 6) * 325,
          512, 325, 0, 0, 512, 325);
      }
    },
    uncertainty: {
      label: 'SPI-CorrNet input', files: ['uncertainty'], options: ['Full scan', 'Three slices'],
      width: 550, height: 672,
      draw(ctx, images, step) {
        ctx.drawImage(images[0], step * 553, 0, 550, 672, 0, 0, 550, 672);
      }
    },
    atlas: {
      label: 'Atlas comparison', files: ['atlas-input', 'atlas-result', 'atlas-average'],
      options: ['Input', 'Atlas', 'Average'], width: 321, height: 320,
      draw(ctx, images, step) { ctx.drawImage(images[step], 0, 0); }
    }
  };

  function loadImage(url) {
    const image = new Image();
    image.src = url;
    return image.decode().then(() => image);
  }

  async function enhance(figure) {
    const study = studies[figure.dataset.sequence];
    const original = figure.querySelector('img');
    const images = await Promise.all(study.files.map(file =>
      loadImage(new URL(file + '.jpg', original.src))));
    const canvas = document.createElement('canvas');
    canvas.width = study.width;
    canvas.height = study.height;
    canvas.setAttribute('role', 'img');
    const ctx = canvas.getContext('2d');
    const controls = document.createElement('div');
    controls.className = 'study-controls';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', study.label);
    let step = 0;
    function show(index) {
      step = index;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      study.draw(ctx, images, index);
      const label = study.options ? study.options[index] : 'Step ' + (index + 1) + ' of ' + study.count;
      canvas.setAttribute('aria-label', study.label + ' — ' + label + '. ' + original.alt);
    }
    function button(label, click) {
      const element = document.createElement('button');
      element.type = 'button';
      element.className = 'btn';
      element.textContent = label;
      element.addEventListener('click', click);
      controls.appendChild(element);
      return element;
    }
    if (study.options) {
      const buttons = study.options.map((label, i) => button(label, () => {
        show(i);
        buttons.forEach((b, j) => {
          b.setAttribute('aria-pressed', j === i);
          b.classList.toggle('btn--inverse', j !== i);
        });
      }));
      buttons[0].click();
    } else {
      let timer;
      const slider = document.createElement('input');
      slider.type = 'range';
      slider.min = 1;
      slider.max = study.count;
      slider.value = 1;
      slider.setAttribute('aria-label', study.label + ' step');
      const progress = document.createElement('small');
      function update(index) {
        show(index);
        slider.value = index + 1;
        progress.textContent = slider.value + ' / ' + study.count;
      }
      function pause() {
        clearInterval(timer);
        timer = null;
        play.textContent = 'Play';
      }
      const play = button('Play', () => {
        if (timer) return pause();
        if (step === study.count - 1) update(0);
        play.textContent = 'Pause';
        timer = setInterval(() => {
          update(step + 1);
          if (step === study.count - 1) pause();
        }, study.delay);
      });
      slider.addEventListener('input', () => { pause(); update(Number(slider.value) - 1); });
      document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
      controls.append(slider, progress);
      update(0);
    }
    original.replaceWith(canvas, controls);
  }
  function initialize(figure) {
    enhance(figure).catch(() => { /* Retain the original image and caption. */ });
  }
  const figures = document.querySelectorAll('[data-sequence]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        initialize(entry.target);
      });
    }, { rootMargin: '300px' });
    figures.forEach(figure => observer.observe(figure));
  } else {
    figures.forEach(initialize);
  }
})();
