const pages = {
    dashboard: 'Dashboard',
    events: 'All Events',
    calendar: 'Event Calendar',
    create: 'Create Event',
    registrations: 'Registrations',
    venues: 'Venues',
    users: 'Users & Roles',
    reports: 'Reports',
    settings: 'Settings'
  };

  function showPage(id, navEl) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + id).classList.add('active');
    document.getElementById('page-title').textContent = pages[id] || id;
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    if (navEl) navEl.classList.add('active');
  }

  function filterBtns(el) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
  }

  function openModal(id) {
    document.getElementById(id).classList.add('open');
  }

  function closeModal(id) {
    document.getElementById(id).classList.remove('open');
  }

  function openEventDetail(name) {
    const details = {
      'TechFest 2025': { date: 'Apr 22, 2025', venue: 'Main Auditorium', time: '9 AM – 6 PM', reg: '142 / 200', pct: '71%', desc: 'Join us for the biggest technology festival! TechFest 2025 features workshops, hackathons, guest speakers from leading tech companies, and project exhibitions from students across all departments.' },
      'Spring Cultural Night': { date: 'Apr 26, 2025', venue: 'Open Amphitheatre', time: '6 PM – 10 PM', reg: '298 / 300', pct: '99%', desc: 'An evening of music, dance, drama, and food from across India. Celebrating diversity and talent through cultural performances.' },
      'Annual Sports Meet': { date: 'May 10, 2025', venue: 'Sports Ground', time: 'All Day', reg: '500 / 500', pct: '100%', desc: 'The university\'s flagship sporting event. Competitions in athletics, cricket, football, basketball, badminton, and more.' },
      'Photography Workshop': { date: 'May 5, 2025', venue: 'Arts Studio', time: '2 PM – 5 PM', reg: '18 / 40', pct: '45%', desc: 'Learn composition, lighting, and editing from professional photographers. Bring your camera or smartphone.' },
      'Inter-College Debate': { date: 'May 3, 2025', venue: 'Seminar Hall B', time: '10 AM – 4 PM', reg: '44 / 80', pct: '55%', desc: 'Sharpen your argumentation skills competing against teams from 10+ colleges on contemporary topics.' },
      'AI & ML Symposium': { date: 'May 20, 2025', venue: 'Conference Hall', time: '10 AM – 5 PM', reg: '0 / 150', pct: '0%', desc: 'A day-long deep dive into artificial intelligence and machine learning. Talks by industry experts, paper presentations, and hands-on labs.' }
    };
    const d = details[name] || {};
    document.getElementById('detail-title').textContent = name;
    document.getElementById('detail-date').textContent = d.date || '';
    document.getElementById('detail-venue').textContent = d.venue || '';
    document.getElementById('detail-time').textContent = d.time || '';
    document.getElementById('detail-reg').textContent = d.reg || '';
    document.getElementById('detail-desc').textContent = d.desc || '';
    document.getElementById('detail-prog-fill').style.width = d.pct || '0%';
    openModal('event-detail-modal');
  }

  function submitEvent() {
    const name = document.getElementById('ev-name').value.trim();
    if (!name) { showToast('Please enter an event name.'); return; }
    showToast('Event "' + name + '" published!');
    showPage('events', null);
  }

  let toastTimer;
  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
  }

  // Close modal on backdrop click
  document.querySelectorAll('.modal-overlay').forEach(o => {
    o.addEventListener('click', e => { if (e.target === o) o.classList.remove('open'); });
  });