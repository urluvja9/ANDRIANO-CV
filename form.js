/* form.js — CV Builder interactivity */

// ── Photo Upload Preview ─────────────────────────────────────────────────────
const photoArea        = document.getElementById('photoArea');
const fileInput        = document.getElementById('photo');
const photoPlaceholder = document.getElementById('photoPlaceholder');
const photoPreview     = document.getElementById('photoPreview');

photoArea.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    alert('Please upload an image file (JPG, PNG, etc.)');
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    alert('File is too large. Maximum size is 5MB.');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    photoPreview.src = e.target.result;
    photoPreview.classList.remove('hidden');
    photoPlaceholder.classList.add('hidden');
  };
  reader.readAsDataURL(file);
});

// Drag-and-drop support
photoArea.addEventListener('dragover', (e) => {
  e.preventDefault();
  photoArea.style.borderColor = '#c9a84c';
  photoArea.style.background  = 'rgba(201,168,76,.1)';
});

photoArea.addEventListener('dragleave', () => {
  photoArea.style.borderColor = '';
  photoArea.style.background  = '';
});

photoArea.addEventListener('drop', (e) => {
  e.preventDefault();
  photoArea.style.borderColor = '';
  photoArea.style.background  = '';
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) {
    fileInput.files = e.dataTransfer.files;
    fileInput.dispatchEvent(new Event('change'));
  }
});

// ── Character Counter ────────────────────────────────────────────────────────
const summaryTA   = document.getElementById('summary');
const summaryCount= document.getElementById('summaryCount');

summaryTA.addEventListener('input', () => {
  const len = summaryTA.value.length;
  summaryCount.textContent = len;
  summaryCount.style.color = len > 580 ? '#ff6464' : len > 450 ? '#d4a84c' : '#706858';
});

// ── Repeatable Items ─────────────────────────────────────────────────────────
let expCount = 1;
let eduCount = 1;

function addExperience() {
  expCount++;
  const container = document.getElementById('experienceContainer');
  const div       = document.createElement('div');
  div.className   = 'repeatable-item';
  div.setAttribute('data-item', expCount);
  div.style.opacity = '0';
  div.style.transform = 'translateY(10px)';

  div.innerHTML = `
    <div class="item-header">
      <span class="item-badge">Position ${expCount}</span>
      <button type="button" class="btn-remove" onclick="removeItem(this)">✕ Remove</button>
    </div>
    <div class="field-row">
      <div class="field-group">
        <label class="field-label">Job Title</label>
        <input type="text" name="exp_title[]" class="field-input" placeholder="e.g. Product Manager" />
      </div>
      <div class="field-group">
        <label class="field-label">Company</label>
        <input type="text" name="exp_company[]" class="field-input" placeholder="e.g. Tech Startup Inc." />
      </div>
    </div>
    <div class="field-row">
      <div class="field-group">
        <label class="field-label">Start Date</label>
        <input type="month" name="exp_start[]" class="field-input" />
      </div>
      <div class="field-group">
        <label class="field-label">End Date</label>
        <input type="month" name="exp_end[]" class="field-input" />
      </div>
    </div>
    <div class="field-group">
      <label class="field-label">Key Responsibilities & Achievements</label>
      <textarea name="exp_desc[]" class="field-textarea" rows="3"
        placeholder="• Describe your key contributions and impact..."></textarea>
    </div>
  `;

  container.appendChild(div);

  // Animate in
  requestAnimationFrame(() => {
    div.style.transition = 'opacity .3s ease, transform .3s ease';
    div.style.opacity    = '1';
    div.style.transform  = 'translateY(0)';
  });

  rebadge('experienceContainer', 'Position');
}

function addEducation() {
  eduCount++;
  const container = document.getElementById('educationContainer');
  const div       = document.createElement('div');
  div.className   = 'repeatable-item';
  div.setAttribute('data-item', eduCount);
  div.style.opacity = '0';
  div.style.transform = 'translateY(10px)';

  div.innerHTML = `
    <div class="item-header">
      <span class="item-badge">Degree ${eduCount}</span>
      <button type="button" class="btn-remove" onclick="removeItem(this)">✕ Remove</button>
    </div>
    <div class="field-row">
      <div class="field-group">
        <label class="field-label">Degree / Qualification</label>
        <input type="text" name="edu_degree[]" class="field-input" placeholder="e.g. BS Information Technology" />
      </div>
      <div class="field-group">
        <label class="field-label">School / University</label>
        <input type="text" name="edu_school[]" class="field-input" placeholder="e.g. Visayas State University" />
      </div>
    </div>
    <div class="field-row">
      <div class="field-group">
        <label class="field-label">Year Graduated / Expected</label>
        <input type="text" name="edu_year[]" class="field-input" placeholder="e.g. 2025" />
      </div>
      <div class="field-group">
        <label class="field-label">GWA / Honors (optional)</label>
        <input type="text" name="edu_gwa[]" class="field-input" placeholder="e.g. Cum Laude" />
      </div>
    </div>
  `;

  container.appendChild(div);

  requestAnimationFrame(() => {
    div.style.transition = 'opacity .3s ease, transform .3s ease';
    div.style.opacity    = '1';
    div.style.transform  = 'translateY(0)';
  });

  rebadge('educationContainer', 'Degree');
}

function removeItem(btn) {
  const item = btn.closest('.repeatable-item');
  item.style.transition = 'opacity .25s ease, transform .25s ease';
  item.style.opacity    = '0';
  item.style.transform  = 'translateY(-8px)';
  setTimeout(() => {
    item.remove();
    rebadge('experienceContainer', 'Position');
    rebadge('educationContainer', 'Degree');
  }, 250);
}

function rebadge(containerId, label) {
  const items = document.querySelectorAll(`#${containerId} .repeatable-item`);
  items.forEach((item, i) => {
    const badge       = item.querySelector('.item-badge');
    const removeBtn   = item.querySelector('.btn-remove');
    if (badge) badge.textContent = `${label} ${i + 1}`;
    if (removeBtn) removeBtn.style.display = items.length > 1 ? 'inline-flex' : 'none';
  });
}

// ── Submit animation ─────────────────────────────────────────────────────────
document.getElementById('cvForm').addEventListener('submit', function(e) {
  const btn      = document.getElementById('submitBtn');
  const btnText  = btn.querySelector('.btn-text');
  const btnArrow = btn.querySelector('.btn-arrow');

  btn.disabled   = true;
  btnText.textContent = 'Building your CV…';
  btnArrow.textContent = '⟳';
  btnArrow.style.animation = 'spin 1s linear infinite';

  // Add spin keyframes if not already present
  if (!document.getElementById('spinStyle')) {
    const style = document.createElement('style');
    style.id    = 'spinStyle';
    style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
    document.head.appendChild(style);
  }
});

// ── Input animation: floating labels feel ───────────────────────────────────
document.querySelectorAll('.field-input, .field-textarea').forEach(input => {
  input.addEventListener('focus', () => {
    input.closest('.field-group')
      ?.querySelector('.field-label')
      ?.style.setProperty('color', '#c9a84c');
  });
  input.addEventListener('blur', () => {
    input.closest('.field-group')
      ?.querySelector('.field-label')
      ?.style.setProperty('color', '');
  });
});

// ── Theme swatch live preview ────────────────────────────────────────────────
document.querySelectorAll('input[name="accent_color"]').forEach(radio => {
  radio.addEventListener('change', () => {
    // subtle pulsing glow on the selected swatch
    document.querySelectorAll('.swatch').forEach(s => s.style.boxShadow = '');
    const selected = document.querySelector('input[name="accent_color"]:checked');
    if (selected) {
      const swatch = selected.nextElementSibling;
      const color  = selected.value;
      swatch.style.boxShadow = `0 0 12px ${color}88`;
    }
  });
});
