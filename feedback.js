document.getElementById('feedbackForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    
    fetch('feedback.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        const msgDiv = document.getElementById('responseMessage');
        if (data.includes('успешно')) {
            msgDiv.className = 'message success';
            msgDiv.textContent = data;
            document.getElementById('feedbackForm').reset();
        } else {
            msgDiv.className = 'message error';
            msgDiv.textContent = 'Ошибка: ' + data;
        }
    })
    .catch(error => {
        console.error('Ошибка:', error);
        document.getElementById('responseMessage').className = 'message error';
        document.getElementById('responseMessage').textContent = 'Ошибка соединения';
    });
});