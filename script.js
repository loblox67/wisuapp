function handleDownload() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
  
  window.location.href = 'wisuapp.apk';
}
