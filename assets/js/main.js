var b=document.getElementById('menuBtn'),n=document.getElementById('nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
var TO='info@example.com'; // replace with verified business email
var f=document.getElementById('enq');
if(f){f.addEventListener('submit',function(e){e.preventDefault();var v=function(k){return f.elements[k].value};
var body='Name: '+v('name')+'\nOrganisation: '+v('org')+'\nEmail: '+v('email')+'\nPhone: '+v('phone')+'\nCountry/State: '+v('region')+'\nModality: '+v('mod')+'\nVolume: '+v('volume')+'\n\n'+v('msg');
window.location.href='mailto:'+TO+'?subject='+encodeURIComponent('Teleradiology enquiry - '+v('org'))+'&body='+encodeURIComponent(body);
document.getElementById('ok').style.display='block';});}
