document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.feedback-form');
    const header = document.querySelector('.header');
    const notes = document.querySelector('.important-notes');
    const successMessage = document.getElementById('success-message');

    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Mengirim...';
        submitBtn.disabled = true;

        const data = new FormData(form);
        
        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                header.style.display = 'none';
                notes.style.display = 'none';
                form.style.display = 'none';
                successMessage.style.display = 'flex';
                form.reset();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                alert("Maaf, terjadi kesalahan saat mengirim aspirasi Anda.");
            }
        } catch (error) {
            alert("Maaf, terjadi kesalahan saat mengirim aspirasi Anda. Periksa koneksi internet Anda.");
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
});
