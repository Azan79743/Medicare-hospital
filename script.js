/* MediCare Hospital - Site JS */
(function(){
  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if(toggle && nav){
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Active link based on pathname
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#site-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if(href === path){ a.classList.add('active'); }
  });

  // Appointment date: min = tomorrow
  const dateInput = document.getElementById('appt-date');
  if(dateInput){
    const d = new Date(); d.setDate(d.getDate()+1);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth()+1).padStart(2,'0');
    const dd = String(d.getDate()).padStart(2,'0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // Fake submit handlers (demo)
  function handleForm(formId, statusId, successMsg){
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);
    if(!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if(!form.checkValidity()){
        status.textContent = 'Please fill all required fields correctly.';
        status.style.color = 'var(--danger)';
        form.reportValidity();
        return;
      }
      status.textContent = successMsg;
      status.style.color = 'var(--accent)';
      form.reset();
    });
  }
  handleForm('appointment-form','form-status','Your appointment request was sent! We will contact you soon.');
  handleForm('contact-form','contact-status','Thanks for your message! Our team will reply shortly.');
})();
