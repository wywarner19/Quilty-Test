(function(){
  var b=document.querySelector('.menu-btn'),n=document.querySelector('.top nav');
  if(b)b.addEventListener('click',function(){n.classList.toggle('open')});
  // lightbox
  var lb=document.querySelector('.lb');
  if(lb){var im=lb.querySelector('img');
    document.querySelectorAll('.gallery button').forEach(function(x){x.addEventListener('click',function(){im.src=x.dataset.full;im.alt=x.querySelector('img').alt;lb.classList.add('on')})});
    lb.addEventListener('click',function(){lb.classList.remove('on')});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});}
  // mailto form (static site: opens the visitor's email app)
  var f=document.querySelector('form.f');
  if(f){
    var q=new URLSearchParams(location.search).get('subject');
    if(q&&f.elements.subject){f.elements.subject.value=q}
    f.addEventListener('submit',function(e){e.preventDefault();
      var d=new FormData(f);
      var body='Name: '+d.get('first')+' '+d.get('last')+'\nEmail: '+d.get('email')+'\nPhone: '+(d.get('phone')||'')+'\n\n'+d.get('message');
      location.href='mailto:aupchurch@quiltyascharged.studio?subject='+encodeURIComponent(d.get('subject')||'Quilt inquiry')+'&body='+encodeURIComponent(body);
    });
  }
})();
