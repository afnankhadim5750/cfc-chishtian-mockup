(function(){
  var toggle=document.querySelector('[data-menu-toggle]');
  var menu=document.querySelector('[data-mobile-menu]');
  if(toggle&&menu){
    toggle.addEventListener('click',function(){
      var open=menu.hidden;
      menu.hidden=!open;
      toggle.setAttribute('aria-expanded',String(open));
      toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
      toggle.innerHTML=open?'<i class="bi bi-x-lg" aria-hidden="true"></i>':'<i class="bi bi-list" aria-hidden="true"></i>';
    });
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){
        menu.hidden=true;
        toggle.setAttribute('aria-expanded','false');
        toggle.innerHTML='<i class="bi bi-list" aria-hidden="true"></i>';
      });
    });
  }
  // Active nav highlighting
  var links=document.querySelectorAll('.main-nav a');
  var map={};
  links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting&&map[e.target.id]){
          links.forEach(function(a){a.classList.remove('active');});
          map[e.target.id].classList.add('active');
        }
      });
    },{rootMargin:'-40% 0px -55% 0px'});
    Object.keys(map).forEach(function(id){var s=document.getElementById(id);if(s)io.observe(s);});
  }
  // Lightbox
  var items=Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  var lb=document.getElementById('lightbox');
  if(lb&&items.length){
    var img=lb.querySelector('img'),idx=0;
    function show(i){
      idx=(i+items.length)%items.length;
      img.src=items[idx].getAttribute('data-full');
      img.alt=items[idx].querySelector('img').alt;
    }
    function open(i){show(i);lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.lb-close').focus();}
    function close(){lb.hidden=true;document.body.style.overflow='';img.src='';}
    items.forEach(function(b,i){b.addEventListener('click',function(){open(i);});});
    lb.querySelector('.lb-close').addEventListener('click',close);
    lb.querySelector('.lb-prev').addEventListener('click',function(){show(idx-1);});
    lb.querySelector('.lb-next').addEventListener('click',function(){show(idx+1);});
    lb.addEventListener('click',function(e){if(e.target===lb)close();});
    document.addEventListener('keydown',function(e){
      if(lb.hidden)return;
      if(e.key==='Escape')close();
      if(e.key==='ArrowLeft')show(idx-1);
      if(e.key==='ArrowRight')show(idx+1);
    });
  }
})();
