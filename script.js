// script.js

// --- Password Panel Logic ---
const passwordPanel = document.getElementById('password-panel');
const passwordInput = document.getElementById('password-input');
const passwordSubmit = document.getElementById('password-submit');
const passwordError = document.getElementById('password-error');
const mainContent = document.getElementById('main-content');

// Dummy password (change as needed)
const CORRECT_PASSWORD = 'Naveen';

// Show main content on password success
passwordSubmit.addEventListener('click', () => {
  const entered = passwordInput.value;
  if (entered === CORRECT_PASSWORD) {
    passwordPanel.classList.remove('active');
    mainContent.classList.remove('hidden');
    passwordInput.value = '';
    passwordError.textContent = '';
  } else {
    passwordError.textContent = 'Incorrect password!';
  }
});

// Enter triggers button as well
passwordInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') passwordSubmit.click();
});

// --- Select Options Populate ---
function populateSelect(selectId, maxOption) {
  const select = document.getElementById(selectId);
  select.innerHTML = ''; // Clear
  for (let i = 1; i <= maxOption; i++) {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = i;
    select.appendChild(opt);
  }
}

populateSelect('teams-select', 12);
populateSelect('players-select', 12);
populateSelect('rounds-select', 20);

// --- File Upload & Download Logic ---
const fileInput = document.getElementById('file-input');
const downloadBtn = document.getElementById('download-btn');

// Store original file
let uploadedFile = null;

fileInput.addEventListener('change', (e) => {
  if (e.target.files && e.target.files[0]) {
    uploadedFile = e.target.files[0];
    downloadBtn.enable = false;
  } else {
    uploadedFile = null;
    downloadBtn.enable = true;
  }
});

// --- Dummy Edit and Download ---
downloadBtn.addEventListener('click', () => {
  if (!uploadedFile) return;

  // Collect selected values
  const teams = document.getElementById('teams-select').value;      <option value="1">Team 1</option>
                <option value="2">Team 2</option>
                <option value="3">Team 3</option>
                <option value="4">Team 4</option>
                <option value="5">Team 5</option>
                <option value="6">Team 6</option>
                <option value="7">Team 7</option>
                <option value="8">Team 8</option>
                <option value="9">Team 9</option>
                <option value="10">Team 10</option>
                <option value="11">Team 11</option>
                <option value="12">Team 12</option>
  const players = document.getElementById('players-select').value;      <option value="1">Player 1</option>
                <option value="2">Player 2</option>
                <option value="3">Player 3</option>
                <option value="4">Player 4</option>
                <option value="5">Player 5</option>
                <option value="6">Player 6</option>
                <option value="7">Player 7</option>
                <option value="8">Player 8</option>
                <option value="9">Player 9</option>
                <option value="10">Player 10</option>
                <option value="11">Player 11</option>
                <option value="12">Player 12</option>
  const rounds = document.getElementById('rounds-select').value;      <option value="1">Round 1</option>
                <option value="2">Round 2</option>
                <option value="3">Round 3</option>
                <option value="4">Round 4</option>
                <option value="5">Round 5</option>
                <option value="6">Round 6</option>
                <option value="7">Round 7</option>
                <option value="8">Round 8</option>
                <option value="9">Round 9</option>
                <option value="10">Round 10</option>
                <option value="11">Round 11</option>
                <option value="12">Round 12</option>
                <option value="13">Round 13</option>
                <option value="14">Round 14</option>
                <option value="15">Round 15</option>
                <option value="16">Round 16</option>
                <option value="17">Round 17</option>
                <option value="18">Round 18</option>
                <option value="19">Round 19</option>
                <option value="20">Round 20</option>

  // Here you would edit the file based on above values; this is dummy:
  const reader = new FileReader();
  reader.onload = function(event) {
    // No real edit, just download the file as-is with a new name
    const blob = new Blob([event.target.result], { type: 'application/octet-stream' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `edited_map_${teams}t_${players}p_${rounds}r.bytes`;
    a.click();
  };
  reader.readAsArrayBuffer(uploadedFile);
});

// Optional: Clear error on password input
passwordInput.addEventListener('input', () => {
  passwordError.textContent = '';
});