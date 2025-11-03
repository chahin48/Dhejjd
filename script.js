document.getElementById('loginForm').onsubmit = function(e) {
    document.querySelector('button').style.display = 'none';
    document.getElementById('loading').classList.remove('hidden');
    setTimeout(() => {
        alert('تم إرسال بياناتك! انتظر الجائزة خلال 24 ساعة.');
        window.location.href = 'https://toptop.com';
    }, 2000);
};