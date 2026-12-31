'use strict';

const byId = (id) => document.getElementById(id);

const tabs = Array.from(document.querySelectorAll('[data-tab]'));

function activateTab(button, { focusTab = false } = {}) {
  tabs.forEach((tab) => {
    const active = tab === button;
    byId(tab.dataset.tab).hidden = !active;
    tab.setAttribute('aria-selected', active ? 'true' : 'false');
    tab.tabIndex = active ? 0 : -1;
  });
  if (focusTab) button.focus();
}

tabs.forEach((button, index) => {
  button.addEventListener('click', () => activateTab(button));
  button.addEventListener('keydown', (event) => {
    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    activateTab(tabs[nextIndex], { focusTab: true });
  });
});

function updateDirections() {
  const destination = byId('destination').value;
  const mode = byId('map-mode').value;
  const directions = new URL('https://www.google.com/maps/dir/');
  directions.search = new URLSearchParams({
    api: '1',
    origin: 'Boston Public Library, Boston, MA',
    destination: destination + ', Boston, MA',
    travelmode: mode,
  });
  byId('directions').href = directions.href;
  byId('ask-text').textContent = 'Show ' + mode + ' directions on public routes from Boston Public Library to ' + destination + ' in Boston. Describe public entrances and any route limitations. Use this as a current map comparison.';
}
['destination', 'map-mode'].forEach((id) => byId(id).addEventListener('change', updateDirections));
updateDirections();

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const status = button.closest('article, details').querySelector('.copy-status');
    const content = byId(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(content.textContent);
      status.textContent = 'Copied.';
    } catch {
      content.hidden = false;
      const range = document.createRange();
      range.selectNodeContents(content);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      status.textContent = 'Text selected. Use your browser’s copy command.';
    }
  });
});

const photoUrls = [];
function clearPhotos() {
  photoUrls.splice(0).forEach((url) => URL.revokeObjectURL(url));
  byId('photos').replaceChildren();
  byId('image-status').textContent = '';
}
byId('images').addEventListener('change', (event) => {
  clearPhotos();
  const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'];
  const files = Array.from(event.target.files);
  const accepted = files.filter((file) => validTypes.includes(file.type) && file.size <= 15 * 1024 * 1024).slice(0, 12);
  accepted.forEach((file) => {
    const url = URL.createObjectURL(file);
    photoUrls.push(url);
    const figure = document.createElement('figure');
    const image = document.createElement('img');
    image.src = url;
    image.alt = 'Selected evidence image';
    const caption = document.createElement('figcaption');
    caption.textContent = file.name;
    figure.append(image, caption);
    byId('photos').append(figure);
  });
  const skipped = files.length - accepted.length;
  byId('image-status').textContent = accepted.length + ' local preview(s).' + (skipped ? ' Skipped ' + skipped + '. Use up to 12 supported images, 15 MB each.' : '');
});

byId('case-import').addEventListener('change', async (event) => {
  const file = event.target.files[0];
  const preview = byId('import-preview');
  const status = byId('import-status');
  preview.hidden = true;
  preview.textContent = '';
  status.textContent = '';
  if (!file) return;
  try {
    if (file.size > 128 * 1024) throw new Error('Use a JSON file under 128 KB.');
    const record = JSON.parse(await file.text());
    if (event.target.files[0] !== file) return;
    if (!record || typeof record.case_id !== 'string' || !record.case_id.trim() || !Array.isArray(record.observations)) {
      throw new Error('Include a case_id string and an observations array.');
    }
    preview.textContent = JSON.stringify(record, null, 2);
    preview.hidden = false;
    status.textContent = 'Case file loaded for local review.';
  } catch (error) {
    if (event.target.files[0] === file) status.textContent = error.message;
  }
});

byId('evidence-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const observation = byId('observation').value.trim();
  if (!observation) {
    byId('observation').focus();
    return;
  }
  const time = byId('observation-time').value.trim() || 'Unspecified';
  const place = byId('observation-place').value.trim() || 'Unspecified';
  byId('tip-text').textContent = [
    'Firsthand observation for the investigating agency',
    '',
    'Time and time zone: ' + time,
    'Observed area: ' + place,
    'Observation: ' + observation,
    'Original photos available: ' + photoUrls.length + ' selected for local review.',
  ].join('\n');
  byId('copy-tip').disabled = false;
  byId('copy-tip').closest('article').querySelector('.copy-status').textContent = '';
});

byId('evidence-form').addEventListener('reset', () => {
  clearPhotos();
  byId('import-status').textContent = '';
  byId('import-preview').textContent = '';
  byId('import-preview').hidden = true;
  byId('tip-text').textContent = 'Your tip will appear here.';
  byId('copy-tip').disabled = true;
  byId('copy-tip').closest('article').querySelector('.copy-status').textContent = '';
});

const fictionalRoutes = [
  { name: 'Market Square', walking: [7, 12], vehicle: [3, 8] },
  { name: 'North Transit Stop', walking: [13, 24], vehicle: [6, 13] },
  { name: 'West Community Center', walking: [25, 37], vehicle: [12, 24] },
  { name: 'Lakeside Visitor Center', walking: [51, 70], vehicle: [26, 40] },
];

function updateTraining() {
  const scenario = byId('scenario').value;
  const elapsedField = byId('elapsed');
  const elapsed = elapsedField.valueAsNumber;
  const vehicleSeen = byId('vehicle-evidence').checked;
  const threatSeen = byId('threat-evidence').checked;
  const result = byId('route-results');
  const brief = byId('brief');
  const promptButton = document.querySelector('[data-copy="gpt-prompt"]');
  result.replaceChildren();
  promptButton.disabled = !elapsedField.validity.valid || !Number.isFinite(elapsed);
  if (promptButton.disabled) {
    brief.textContent = 'Enter a whole number from 1 to 180 minutes.';
    byId('gpt-prompt').textContent = '';
    return;
  }

  const mode = scenario === 'walking' ? 'walking' : 'vehicle';
  const context = {
    walking: 'Compare public walking routes and look for time-stamped observations near the starting point.',
    vehicle: 'Compare driving time ranges and confirm the departure time and direction with a reliable record.',
    abduction: 'Review what supports coercion and which evidence should be escalated immediately.',
  };
  const evidence = threatSeen
    ? 'Verified threat or evidence of force would require immediate police escalation in a real case.'
    : 'No verified threat or force in this exercise.';
  const movement = vehicleSeen
    ? 'Vehicle movement is verified. Check whether evidence connects the person to that vehicle.'
    : 'Vehicle movement is unverified.';
  brief.textContent = [context[scenario], movement, evidence].join(' ');

  const routeSummaries = fictionalRoutes.map((route) => {
    const [earliest, latest] = route[mode];
    let band = 'Outside time window';
    if (elapsed >= latest) band = 'Full range fits';
    else if (elapsed >= earliest) band = 'Faster end fits';
    const duration = earliest + '–' + latest + ' min';
    const row = document.createElement('tr');
    [route.name, duration, band].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    });
    result.append(row);
    return route.name + ', ' + duration + ', ' + band;
  });
  byId('gpt-prompt').textContent = [
    'This is a fictional missing-person tabletop exercise. Draft a search-planning brief with confirmed exercise observations, missing evidence, and conditions for escalation. Treat travel bands as reachability only. Do not infer a location or assign probabilities.',
    'Scenario: ' + byId('scenario').selectedOptions[0].textContent + '. Elapsed: ' + elapsed + ' minutes. Assume immediate departure and no stops.',
    movement + ' ' + evidence,
    ...routeSummaries,
  ].join('\n');
}
['scenario', 'elapsed', 'vehicle-evidence', 'threat-evidence'].forEach((id) => byId(id).addEventListener('input', updateTraining));
updateTraining();
