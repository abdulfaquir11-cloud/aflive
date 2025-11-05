window.addEventListener('DOMContentLoaded', () => {

  const webAppUrl = 'https://script.google.com/macros/s/AKfycbyR_diUlLiyRk_cWop5-PEhNSO0oz58yEYnabEBHJKErszOsT7BT9oUrMJ6vUWtvaI/exec';


  function getParam(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
  }

  const id = getParam('id');

  const finalUrl = id ? `${webAppUrl}?id=${id}` : webAppUrl;

  const iframe = document.getElementById('afliveFrame');
  iframe.src = finalUrl;
});