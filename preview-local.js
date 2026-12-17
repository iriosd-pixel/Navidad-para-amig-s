/* Esta vista solo cambia la fecha en localhost; el sitio público permanece cerrado. */
const localPreview = ['localhost', '127.0.0.1'].includes(location.hostname);
const previewParams = new URLSearchParams(location.search);
if (localPreview && previewParams.get('vista-previa') === '1') {
  window.NAVIDAD_AMIGOS.unlockAt = '2000-12-25T00:00:00-05:00';
}
