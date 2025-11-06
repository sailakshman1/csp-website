// Simple demo persistence: store sample survey in localStorage
    function submitSurvey(e) {
      e.preventDefault();
      const payload = {
        name: document.getElementById('name').value,
        occupation: document.getElementById('occupation').value,
        drainage: document.getElementById('drainage').value,
        internet: document.getElementById('internet').value,
        notes: document.getElementById('notes').value,
        ts: new Date().toISOString()
      };
      // save to localStorage sample array
      const list = JSON.parse(localStorage.getItem('csp-surveys') || '[]');
      list.push(payload);
      localStorage.setItem('csp-surveys', JSON.stringify(list));
      document.getElementById('form-response').style.display = 'block';
      setTimeout(()=>document.getElementById('form-response').style.display='none',2200);
      document.getElementById('survey-form').reset();
      console.log('Saved sample survey:', payload);
    }
    function resetForm(){ document.getElementById('survey-form').reset(); }

    // Mobile menu (very small)
    document.querySelector('.hamburger')?.addEventListener('click', ()=> {
      const nav = document.querySelector('nav');
      if(nav) nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    });