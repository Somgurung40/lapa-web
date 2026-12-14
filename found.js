const q = new URLSearchParams(location.hash.slice(1)), $ = id => document.getElementById(id), phone = (q.get('p') || '').replace(/[^\d+]/g, '');
$('n').textContent = q.get('n') || '';
$('m').textContent = q.get('m') || '';
if (phone) { $('p').hidden = false; $('p').href = 'tel:' + phone; $('p').textContent = '📞 ' + q.get('p'); }
