// ハンバーガーメニュー
const ham = document.querySelector('.hamburger');
const nav = document.querySelector('.nav');
const mask = document.querySelector('.nav__mask');

ham.addEventListener('click', () => {
  ham.classList.toggle('active');
  nav.classList.toggle
    ('active');
  mask.classList.toggle('active');

  mask.addEventListener('click', () => {
    ham.classList.remove('active');
    nav.classList.remove
      ('active');
    mask.classList.remove('active');
  });
});



/* FV */
window.addEventListener('load', () => {
  const fv = document.querySelector('.hero')
  fv.classList.add('show');
  document.querySelector('.heading-Lv1__mask').classList.add('show');
  document.querySelector('.heading-Lv1').classList.add('show');

});



/* コンセプトキャッチコピー */
window.addEventListener('load', () => {
  const targets = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });

  targets.forEach((target) => {
    observer.observe(target);
  })
});

/* reserveの表示 */
window.addEventListener('load', () => {
  const reserveBar = document.querySelector('.reserve');
  const menuSection = document.querySelector('.menu');
  const gallerySection = document.querySelector('.gallery');
  const footer = document.querySelector('.footer');

  /* メニューが見えたらreverseを表示*/
  const reserveObserve = new IntersectionObserver((entrise) => {
    const entry = entrise[0];
    if (entry.isIntersecting) {
      reserveBar.classList.add('active');
    }
  },
    {
      threshold: 0.3,
    });

  /* フッターが見えたらreserveを解除 */
  const hideReserveObserver = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (entry.isIntersecting) {
      reserveBar.classList.remove('active');
    }
  }, {
    threshold: 0,
  });

  // ギャラリーが半分以上見えたらreserve表示
  const galleryObserve = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (entry.isIntersecting) {
      reserveBar.classList.add('active');
    }
  }, {
    threshold: 0.5,
  });

  reserveObserve.observe(menuSection);
  hideReserveObserver.observe(footer);
  galleryObserve.observe(gallerySection);
});











/* 背景画像の固定処置 */
// const heroSections = document.querySelectorAll('.heroBg');
// document.addEventListener('DOMContentLoaded', () => {

//   const footer = document.querySelector('footer');


//   window.addEventListener('scroll', () => {

//     heroSections.forEach((section) => {
//       const bg = section.querySelector('.heroBg__img');
//       const mask = section.querySelector('.bg__mask');
//       const text = section.querySelector('.bg__text');

//       const sectionRect = section.getBoundingClientRect();
//       const footerRect = footer.getBoundingClientRect();



// セクションが画面に入ったら固定
//       if (sectionRect.top <= 0) {
//         bg.classList.add('fixed');
//       } else {
//         bg.classList.remove('fixed');
//       }

//       // マスクの不透明度調整
//       const opacity = Math.min(0.7, Math.max(0, (0 - sectionRect.top) / 600));
//       if (mask) mask.style.opacity = opacity;

//       // テキストのアニメーション表示
//       const textRect = text.getBoundingClientRect();
//       if (textRect.top < window.innerHeight * 0.2) {
//         text.classList.add('visible');
//       } else {
//         text.classList.remove('visible');
//       }

//     });
//   });  
// });

// リサイズ時にfixed解除（必要なら）
// window.addEventListener('resize', () => {
//   if (window.innerWidth > 780) {
//     heroSections.forEach((section) => {
//       const bg = section.querySelector('.heroBg__img');
//       bg.classList.remove('fixed');
//     });
//   }
// });



const heroSections = document.querySelectorAll('.heroBg');

document.addEventListener('DOMContentLoaded', () => {
  const footer = document.querySelector('footer');

  // アニメーション処理：関数として定義
  function handleScroll() {
    // 780px以上の場合は何もしない（解除）
    if (window.innerWidth > 780) {
      heroSections.forEach((section) => {
        const bg = section.querySelector('.heroBg__img');
        const mask = section.querySelector('.bg__mask');
        const text = section.querySelector('.bg__text');

        if (bg) bg.classList.remove('fixed');
        if (mask) mask.style.opacity = '';
        if (text) text.classList.remove('visible');
      });
      return; // 処理中断
    }

    heroSections.forEach((section) => {
      const bg = section.querySelector('.heroBg__img');
      const mask = section.querySelector('.bg__mask');
      const text = section.querySelector('.bg__text');

      if (!bg || !mask || !text) return;

      const sectionRect = section.getBoundingClientRect();

      // 背景を固定
      if (sectionRect.top <= 0) {
        bg.classList.add('fixed');
      } else {
        bg.classList.remove('fixed');
      }

      // マスクの不透明度
      const opacity = Math.min(0.7, Math.max(0, (0 - sectionRect.top) / 600));
      mask.style.opacity = opacity;

      // テキストの表示
      const textRect = text.getBoundingClientRect();
      if (textRect.top < window.innerHeight * 0.2) {
        text.classList.add('visible');
      } else {
        text.classList.remove('visible');
      }
    });
  }

  // スクロール時のイベント
  window.addEventListener('scroll', handleScroll);

  // リサイズ時にもチェック
  window.addEventListener('resize', handleScroll);
});