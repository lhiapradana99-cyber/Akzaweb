const modal = document.getElementById('presetModal');
const video = document.getElementById('modalVideo');

function bukaPreview(judul, kategori, fileVideo, linkDownload) {
  document.getElementById('modalTitle').innerText = judul;
  document.getElementById('modalCategory').innerText = kategori.toUpperCase();
  document.getElementById('modalDownload').href = linkDownload;

  video.src = fileVideo;
  modal.classList.add('active');
  video.play();
}

function tutupPreview() {
  modal.classList.remove('active');
  video.pause();
  video.src = "";
}

function tutupModalLuar(e) {
  if (e.target === modal) tutupPreview();
}

function togglePlay() {
  if (video.paused) {
    video.play();
    document.getElementById('modalStatus').innerText = 'PLAYING';
  } else {
    video.pause();
    document.getElementById('modalStatus').innerText = 'PAUSED';
  }
}