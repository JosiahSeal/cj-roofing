(function(d){
  var f=d.querySelector('form'),said=d.querySelector('.said'),send=d.querySelector('form .btn');
  send.disabled=false;
  [].forEach.call(d.querySelectorAll('[data-ask]'),function(a){a.addEventListener('click',function(){d.querySelector('input[value='+a.dataset.ask+']').checked=true})});
  /* website demo: checks the two fields, says so, and sends nothing */
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var n=f.elements.name,p=f.elements.phone;
    d.getElementById('e-name').textContent='';d.getElementById('e-phone').textContent='';
    var bad=!n.value.trim()?n:p.value.replace(/\D/g,'').length<10?p:null;
    if(bad){d.getElementById('e-'+bad.name).textContent=bad===n?'Please add your name.':'Please add a 10 digit phone number.';bad.focus();return}
    said.textContent='This is a website demo, so nothing was sent. On the real site this goes straight to Chris.';
    said.hidden=false;send.hidden=true;d.querySelector('.demo').hidden=true;said.focus({preventScroll:true});said.scrollIntoView({block:'center'});
  });
})(document);
