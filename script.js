// Generate and store random admin password
function generatePassword() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let password = '';
    for (let i = 0; i < 8; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

let adminPassword = localStorage.getItem('adminPassword');
if (!adminPassword) {
    adminPassword = generatePassword();
    localStorage.setItem('adminPassword', adminPassword);
    alert(`Admin password generated: ${adminPassword}\n\nSave this password securely!`);
}

// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    themeToggle.textContent = body.classList.contains('dark-mode') ? '☀️ Light Mode' : '🌙 Dark Mode';
});

// Admin toggle
const adminToggle = document.getElementById('admin-toggle');
const resumeSection = document.getElementById('resume');

adminToggle.addEventListener('click', () => {
    const password = prompt('Enter admin password:');
    if (password === adminPassword) {
        resumeSection.style.display = 'block';
        adminToggle.style.display = 'none'; // Hide admin button after access
    } else {
        alert('Incorrect password!');
    }
});

// Resume upload
const resumeUpload = document.getElementById('resume-upload');
const resumeStatus = document.getElementById('resume-status');
const exportDataBtn = document.getElementById('export-data');

// Load saved resume name on page load
const savedResume = localStorage.getItem('resumeFileName');
if (savedResume) {
    resumeStatus.textContent = `Uploaded: ${savedResume}`;
}

resumeUpload.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        resumeStatus.textContent = `Uploaded: ${file.name}`;
        localStorage.setItem('resumeFileName', file.name);
        
        // Store resume data
        const resumeData = {
            fileName: file.name,
            fileSize: file.size,
            uploadDate: new Date().toISOString(),
            fileType: file.type
        };
        localStorage.setItem('resumeData', JSON.stringify(resumeData));
    } else {
        resumeStatus.textContent = 'No resume uploaded';
        localStorage.removeItem('resumeFileName');
        localStorage.removeItem('resumeData');
    }
});

// Export data to CSV
exportDataBtn.addEventListener('click', () => {
    const resumeData = localStorage.getItem('resumeData');
    if (!resumeData) {
        alert('No resume data to export!');
        return;
    }
    
    const data = JSON.parse(resumeData);
    const csvContent = `File Name,File Size (bytes),Upload Date,File Type\n${data.fileName},${data.fileSize},${data.uploadDate},${data.fileType}`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resume_data.csv';
    a.click();
    URL.revokeObjectURL(url);
});