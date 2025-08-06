/* Simple form validation: make sure date is not in the past */
document.querySelector('form').addEventListener('submit', e => {
  const dt = new Date(document.querySelector('input[name="datetime"]').value);
  if (dt < new Date()) {
    alert('Please choose a future date and time.');
    e.preventDefault();
  }
});