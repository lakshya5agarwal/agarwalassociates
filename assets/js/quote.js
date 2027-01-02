(function(){
var WEBHOOK='https://script.google.com/macros/s/AKfycbzX6owAU4YUppIblIZE16NRSGrtF69FC3plpc5BpqLLl09ml_jTPfKoiWicSE0QOM8u/exec';
var F='<form class="quote-sheet-form" style="display:grid;gap:10px">'
+'<input name="name" required placeholder="Your Name *" autocomplete="name">'
+'<input name="company" placeholder="Company / Institution" autocomplete="organization">'
+'<input name="phone" required type="tel" placeholder="Phone / Mobile *" autocomplete="tel">'
+'<input name="email" type="email" placeholder="Email" autocomplete="email">'
+'<input name="city" placeholder="City">'
+'<select name="requirement"><option value="">Requirement Type</option><option>IT Lab</option><option>Interactive Panel / Display</option><option>Laptop / Desktop</option><option>Printer</option><option>CCTV / Security Project</option><option>Video Conferencing</option><option>UPS / Power Backup</option><option>Antivirus / Software</option><option>GeM Government Supply</option><option>Other</option></select>'
+'<textarea name="details" rows="3" placeholder="Requirement details"></textarea>'
+'<input name="quantity" placeholder="Quantity (approx)">'
+'<input name="budget" placeholder="Budget (approx)">'
+'<input name="website" tabindex="-1" autocomplete="off" style="display:none" aria-hidden="true">'
+'<button type="submit" class="btn" style="width:100%">Submit Quote Request</button>'
+'<p class="quote-msg" style="display:none;margin:0;font-weight:600"></p></form>';
document.querySelectorAll('.quote-box').forEach(function(box){
box.innerHTML=F;
var form=box.querySelector('form');
form.addEventListener('submit',function(ev){
ev.preventDefault();
var btn=form.querySelector('button');var msg=form.querySelector('.quote-msg');
btn.disabled=true;btn.textContent='Submitting...';
var d={};new FormData(form).forEach(function(v,k){d[k]=v;});
fetch(WEBHOOK,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(d)})
.then(function(){form.reset();msg.style.display='block';msg.style.color='#137333';msg.textContent='Dhanyavaad! Request mil gayi, team jald sampark karegi.';btn.textContent='Request Submitted';})
.catch(function(){msg.style.display='block';msg.style.color='#c8102e';msg.innerHTML='Submit nahi ho paya. Call karein: <a href="tel:+919950785225">+91 99507 85225</a>';btn.disabled=false;btn.textContent='Submit Quote Request';});
});
});
})();
