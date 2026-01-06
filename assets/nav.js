// Simple nav toggle for mobile
(function(){
  function $q(sel, ctx){ return (ctx||document).querySelector(sel); }

  document.addEventListener('click', function(e){
    var btn = e.target.closest('.nav-toggle');
    if(!btn) return;
    var navId = btn.getAttribute('aria-controls');
    var nav = document.getElementById(navId);
    var expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    if(nav){ nav.classList.toggle('open'); }
  });

  // close menu on outside click
  document.addEventListener('click', function(e){
    var openNav = document.querySelector('.nav-links.open');
    if(!openNav) return;
    if(e.target.closest('.nav-toggle') || e.target.closest('.nav-links')) return;
    openNav.classList.remove('open');
    // find the toggle that controls this navigation
    var btn = document.querySelector('.nav-toggle[aria-controls="' + openNav.id + '"]') || document.querySelector('.nav-toggle');
    if(btn) btn.setAttribute('aria-expanded','false');
  });
  
  // mark active nav link based on location
  document.addEventListener('DOMContentLoaded', function(){
    try{
      var links = document.querySelectorAll('.nav-links a');
      var path = location.pathname.split('/').pop().toLowerCase() || 'index.html';
      links.forEach(function(a){
        var href = a.getAttribute('href') || '';
        var cleaned = href.split('/').pop().toLowerCase();
        if(cleaned === path || (path === '' && (cleaned === 'index.html' || cleaned === 'index'))){
          a.classList.add('active');
          a.setAttribute('aria-current','page');
        }
      });
    }catch(e){/* ignore */}
  });

})();
