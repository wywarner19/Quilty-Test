(function(){
  var b=document.querySelector('.menu-btn'),n=document.querySelector('.top nav');
  if(b)b.addEventListener('click',function(){n.classList.toggle('open')});
  var lb=document.querySelector('.lb');
  if(lb){var im=lb.querySelector('img');
    document.querySelectorAll('.gallery button').forEach(function(x){x.addEventListener('click',function(){im.src=x.dataset.full;im.alt=x.querySelector('img').alt;lb.querySelector('figcaption').innerHTML=x.dataset.cap;lb.classList.add('on')})});
    lb.addEventListener('click',function(){lb.classList.remove('on')});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});}
  var pop=document.getElementById('pop');
  if(pop){pop.classList.add('on');
    var close=function(){pop.classList.remove('on')};
    pop.addEventListener('click',function(e){if(e.target===pop||e.target.hasAttribute('data-close'))close()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});}
  // email forms (static hosting: opens the visitor's email app)
  var f=document.querySelector('form.f');
  if(f){
    var q=new URLSearchParams(location.search).get('subject');
    var sel=f.elements.subject;
    if(q&&sel&&sel.tagName==='SELECT'){for(var i=0;i<sel.options.length;i++){if(sel.options[i].value===q){sel.selectedIndex=i}}}
    f.addEventListener('submit',function(e){e.preventDefault();
      var d=new FormData(f),body='',subj='Quilt inquiry';
      d.forEach(function(v,k){if(k==='subject'){subj=v}else if(String(v).trim()){body+=k+': '+v+'\n'}});
      location.href='mailto:aupchurch@quiltyascharged.studio?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
    });
  }
  // longarm estimate
  var c=document.getElementById('calc');
  if(c){
    var w=c.querySelector('#cw'),l=c.querySelector('#cl'),out=c.querySelector('#cout'),note=c.querySelector('#cnote'),sq=c.querySelector('#csq');
    function money(x){return '$'+Math.round(x).toLocaleString()}
    function run(){
      var W=parseFloat(w.value),L=parseFloat(l.value);
      if(!(W>0&&L>0)){out.textContent='$0';sq.textContent='0 square inches';note.textContent='Enter the finished width and length of your quilt top.';return}
      var area=W*L,style=c.querySelector('input[name=style]:checked').value;sq.textContent=Math.round(area).toLocaleString()+' square inches';
      if(style==='edge'){var lo=Math.max(45,area*0.022),hi=Math.max(45,area*0.025);out.textContent=(Math.round(lo)===Math.round(hi))?money(lo):money(lo)+' – '+money(hi);note.textContent='Includes the $45 minimum and standard thread.'}
      else{var s=Math.max(45,area*0.04);out.textContent='From '+money(s);note.textContent='Custom work is quoted after Angelia sees the top. This is the starting rate.'}
    }
    c.addEventListener('input',run);run();
  }
})();
