// Cuenta atrás hasta la apertura de Nochevieja (31 de diciembre, 22:00).
(function(){
 const $ = id => document.getElementById(id);
 const countdown = $('countdown');
 if(countdown){
   function updateCountdown(){
     const now = new Date();
     let target = new Date(now.getFullYear(),11,31,22,0,0);
     if(now >= target) target = new Date(now.getFullYear()+1,11,31,22,0,0);
     const diff = Math.max(0,target-now);
     const days = Math.floor(diff/86400000);
     const hours = Math.floor((diff%86400000)/3600000);
     const minutes = Math.floor((diff%3600000)/60000);
     const seconds = Math.floor((diff%60000)/1000);
     $('days').textContent=String(days).padStart(2,'0');
     $('hours').textContent=String(hours).padStart(2,'0');
     $('minutes').textContent=String(minutes).padStart(2,'0');
     $('seconds').textContent=String(seconds).padStart(2,'0');
     $('countdown-note').textContent='Hasta el comienzo de la fiesta · 31/12 a las 22:00';
   }
   updateCountdown(); setInterval(updateCountdown,1000);
 }
 const form=$('bookingForm');
 if(form){
   form.addEventListener('submit',function(event){
     event.preventDefault();
     event.stopPropagation();
     form.classList.add('was-validated');
     if(form.checkValidity()) $('formMessage').classList.remove('d-none');
   });
 }
})();
