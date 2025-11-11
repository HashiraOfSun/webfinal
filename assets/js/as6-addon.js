

(function(){
  const on = (el, ev, fn) => el && el.addEventListener(ev, fn);
  const qs = (sel, ctx=document) => ctx.querySelector(sel);
  const qsa = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));
  const beep = new Audio('assets/sounds/click.wav');

  function addCSS(){

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'assets/css/addon.css';
    document.head.appendChild(link);
  }

  function toolbar(){

    const nav = qs('#top-banner .nav') || qs('nav') || qs('#navbar') || qs('.nav');
    const wrap = qs('#top-banner .nav-wrap') || nav?.parentElement || document.body;
    const bar = document.createElement('div');
    bar.id = 'ttf-toolbar';
    bar.className = 'ttf-card';
    bar.setAttribute('role','group');
    // тема
    const themeBtn = document.createElement('button');
    themeBtn.id = 'ttf-theme';
    themeBtn.type = 'button';
    themeBtn.setAttribute('aria-pressed','false');
    themeBtn.textContent = 'Day / Night';
    // ыремя 
    const timeBtn = document.createElement('button');
    timeBtn.id = 'show-time-top';
    timeBtn.type = 'button';
    timeBtn.textContent = 'Show Time';
    const timeArea = document.createElement('span');
    timeArea.id = 'time-area-top';

    bar.appendChild(themeBtn);
    bar.appendChild(timeBtn);
    bar.appendChild(timeArea);

    if (nav) { nav.appendChild(bar); (wrap || nav).appendChild(timeArea); }
    else { document.body.prepend(bar); }


    const html = document.documentElement;
    const apply = (dark) => {
      if (dark) { html.classList.add('theme-dark'); themeBtn.setAttribute('aria-pressed','true'); }
      else { html.classList.remove('theme-dark'); themeBtn.setAttribute('aria-pressed','false'); }
    };

    apply(false);

    on(themeBtn,'click', ()=>{
      const dark = !html.classList.contains('theme-dark');
      apply(dark);
      try { beep.currentTime = 0; beep.play(); } catch(e){}
    });

    on(timeBtn,'click', ()=>{
      const now = new Date();
      timeArea.textContent = now.toLocaleTimeString();
      try { beep.currentTime = 0; beep.play(); } catch(e){}
    });
  }

  function mountSection(title){

    let container = qs('main');
    if (!container) { container = document.body; }
    const sec = document.createElement('section');
    sec.className = 'ttf-section';
    const h = document.createElement('h3');
    h.textContent = title;
    sec.appendChild(h);
    container.appendChild(sec);
    return sec;
  }

  function rating(){
    const sec = mountSection('⭐ Рейтинг TamTamFood');
    const wrap = document.createElement('div');
    wrap.className = 'ttf-card';
    const stars = document.createElement('div');
    stars.className = 'ttf-stars';
    const value = document.createElement('strong');
    value.style.marginLeft = '8px';
    value.textContent = '(0/5)';

    let current = 0;
    for (let i=1;i<=5;i++){
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ttf-star';
      b.setAttribute('aria-pressed','false');
      b.setAttribute('aria-label', `Рейтинг ${i}`);
      b.textContent = '★';
      on(b,'click', ()=>{
        current = i;
        qsa('.ttf-star', stars).forEach((el, idx)=>{
          el.setAttribute('aria-pressed', idx < current ? 'true' : 'false');
        });
        value.textContent = `(${current}/5)`;
        try { beep.currentTime = 0; beep.play(); } catch(e){}
      });
      stars.appendChild(b);
    }
    wrap.appendChild(stars);
    wrap.appendChild(value);
    sec.appendChild(wrap);
  }

  function gallery(){
    const sec = mountSection('🖼️ Галерея TamTamFood');
    const wrap = document.createElement('div');
    wrap.id = 'ttf-gallery';
    wrap.className = 'ttf-card';

    const main = document.createElement('div');
    main.id = 'ttf-gallery-main';
    const mainImg = document.createElement('img');
    mainImg.src = 'assets/images/food1.png';
    mainImg.alt = 'TamTamFood 1';
    main.appendChild(mainImg);

    const thumbs = document.createElement('div');
    thumbs.id = 'ttf-thumbs';
    const files = [1,2,3,4].map(n => ({src:`assets/images/food${n}.png`, alt:`TamTamFood ${n}`}));
    files.forEach((f, idx)=>{
      const t = document.createElement('img');
      t.src = f.src;
      t.alt = f.alt;
      on(t, 'click', ()=>{
        mainImg.classList.remove('ttf-zoomin');

        void mainImg.offsetWidth;
        mainImg.src = f.src;
        mainImg.alt = f.alt;
        mainImg.classList.add('ttf-zoomin');
        try { beep.currentTime = 0; beep.play(); } catch(e){}
      });
      thumbs.appendChild(t);
    });

    wrap.appendChild(main);
    wrap.appendChild(thumbs);
    sec.appendChild(wrap);
  }

  function products(){
    const sec = mountSection('🍱 Меню TamTamFood');

    const filters = document.createElement('div');
    filters.id = 'ttf-filters';
    const all = ['all','veg','meat','dessert'];
    const btns = {};
    all.forEach(tag=>{
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = tag.toUpperCase();
      filters.appendChild(b);
      btns[tag] = b;
    });

    const list = document.createElement('div');
    list.id = 'ttf-products';

    const data = [
      {name:'Veg Bowl', price: 1990, type:'veg', img:'assets/images/food1.png'},
      {name:'Chicken Don', price: 2490, type:'meat', img:'assets/images/food2.png'},
      {name:'Mango Mousse', price: 1590, type:'dessert', img:'assets/images/food3.png'},
      {name:'Beef Teriyaki', price: 2990, type:'meat', img:'assets/images/food4.png'},
      {name:'Caesar Veg', price: 1890, type:'veg', img:'assets/images/food1.png'},
      {name:'Berry Cheesecake', price: 1790, type:'dessert', img:'assets/images/food3.png'}
    ];
    let cur = 'all';

    function render(){
      list.innerHTML = '';
      const items = data.filter(d => cur==='all' ? true : d.type===cur);
      items.map(d=>{
        const row = document.createElement('div');
        row.className = 'ttf-prod';
        const pic = document.createElement('img');
        pic.src = d.img; pic.alt = d.name; pic.style.width='80px'; pic.style.height='80px'; pic.style.objectFit='cover'; pic.style.borderRadius='10px';
        const label = document.createElement('div');
        label.innerHTML = `<div><strong>${d.name}</strong></div><div>${(d.type).toUpperCase()}</div>`;
        const price = document.createElement('div');
        price.innerHTML = `<strong>${d.price} ₸</strong>`;
        row.appendChild(pic); row.appendChild(label); row.appendChild(price);
        list.appendChild(row);
      });
    }
    render();

    all.forEach(tag=>{
      on(btns[tag], 'click', ()=>{
        cur = tag;
        render();
        try { beep.currentTime = 0; beep.play(); } catch(e){}
      });
    });

    sec.appendChild(filters);
    sec.appendChild(list);
  }

  function keyboardMenu(){

    const menu = qs('#main-menu') || qs('#menu') || qs('#ttf-filters');
    if (!menu) return;
    let items = qsa('a,button,[tabindex]:not([tabindex="-1"])', menu).filter(el=>!el.disabled);
    if (!items.length) return;
    let idx = 0;
    items[idx].classList.add('ttf-focus');
    on(document, 'keydown', (e)=>{
      if (['ArrowLeft','ArrowRight'].includes(e.key)){
        items[idx]?.classList.remove('ttf-focus');
        if (e.key==='ArrowRight') idx = (idx + 1) % items.length;
        else idx = (idx - 1 + items.length) % items.length;
        items[idx].classList.add('ttf-focus');
        items[idx].focus({preventScroll:true});
      }
    });
  }

  function subscribeForm(){
    const sec = mountSection('📬 Подписка TamTamFood');
    const form = document.createElement('form');
    form.className = 'ttf-card';
    form.innerHTML = `
      <label style="display:block;margin-bottom:8px;">
        Email:
        <input required type="email" name="email" placeholder="you@example.com" style="padding:8px;border-radius:8px;border:1px solid #ccc;width:100%;max-width:360px;margin-left:8px;">
      </label>
      <button type="submit" style="border:0;border-radius:999px;padding:8px 12px;background:var(--ttf-accent);color:#fff;cursor:pointer;">Subscribe</button>
    `;
    const toast = document.createElement('div');
    toast.className = 'ttf-toast';
    toast.textContent = 'Успех! Вы подписаны на TamTamFood.';
    document.body.appendChild(toast);

    on(form,'submit', (e)=>{
      e.preventDefault();

      setTimeout(()=>{
        toast.classList.add('show');
        try { beep.currentTime = 0; beep.play(); } catch(e){}
        setTimeout(()=> toast.classList.remove('show'), 2000);
      }, 400);
    });

    sec.appendChild(form);
  }

  function init(){
    addCSS();
    toolbar();
    rating();
    gallery();
    products();
    keyboardMenu();
    subscribeForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
