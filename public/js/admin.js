document.addEventListener('DOMContentLoaded', () => {
    // Only run on admin page
    if (!window.location.pathname.endsWith('admin.html')) return;

    loadAdminData();
    initAdminForms();
});

let siteData = null;

async function loadAdminData() {
    try {
        const response = await fetch('/api/data');
        if (!response.ok) throw new Error('Failed to load data');
        siteData = await response.json();
        
        // Update raw JSON preview if element exists
        const previewEl = document.getElementById('data-preview');
        if (previewEl) {
            previewEl.textContent = JSON.stringify(siteData, null, 2);
        }
        
        // Render form-based editing interfaces
        renderTeamMembers();
        renderNewsletters();
        renderCarouselSlides();
        renderCertificates();
        renderNewsUpdates();
    } catch (err) {
        console.error(err);
        alert('Error loading data. Are you logged in?');
    }
}

// Render team members list in form container
function renderTeamMembers() {
    const list = document.getElementById('team-list');
    if (!list || !siteData || !siteData.team) return;
    
    list.innerHTML = siteData.team.map(member => `
        <div class="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100/70 transition-colors">
            <div class="flex items-center gap-3">
                <img src="${member.photo || 'https://picsum.photos/seed/default/100/100'}" alt="${member.name}" class="w-12 h-12 object-cover rounded-lg border border-gray-200">
                <div>
                    <h4 class="text-sm font-bold text-gray-900">${member.name}</h4>
                    <p class="text-xs text-gray-500">${member.role}</p>
                </div>
            </div>
            <button type="button" onclick="deleteTeamMember(${member.id})" class="text-xs font-semibold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100/70 px-3 py-1.5 rounded-lg transition-colors border border-red-100">
                Delete
            </button>
        </div>
    `).join('') || '<p class="text-xs text-gray-400 py-2">No team members found.</p>';
}

// Render newsletters list in form container
function renderNewsletters() {
    const list = document.getElementById('newsletter-list');
    if (!list || !siteData) return;
    
    const newsletters = siteData.newsletters || [];
    list.innerHTML = newsletters.map(item => `
        <div class="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100/70 transition-colors">
            <div>
                <h4 class="text-sm font-bold text-gray-900">${item.monthYear}</h4>
                <a href="${item.pdfLink}" target="_blank" class="text-xs text-brand-secondary hover:underline flex items-center gap-1 mt-0.5">
                    <span>📄</span> View PDF Link
                </a>
            </div>
            <button type="button" onclick="deleteNewsletter(${item.id})" class="text-xs font-semibold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100/70 px-3 py-1.5 rounded-lg transition-colors border border-red-100">
                Delete
            </button>
        </div>
    `).join('') || '<p class="text-xs text-gray-400 py-2">No newsletters found.</p>';
}

// Render carousel slides editor
function renderCarouselSlides() {
    const editor = document.getElementById('carousel-slides-editor');
    if (!editor || !siteData || !siteData.carousel) return;
    
    editor.innerHTML = siteData.carousel.map((slide, idx) => `
        <div class="p-4 border border-gray-200 rounded-xl bg-gray-50/50 space-y-3 relative">
            <span class="absolute top-2.5 right-2.5 bg-gray-200 text-gray-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Slide ${idx + 1}</span>
            <div class="flex flex-col sm:flex-row gap-4">
                <div class="w-full sm:w-32 h-20 bg-gray-200 rounded-lg overflow-hidden border border-gray-300 flex-shrink-0">
                    <img src="${slide.url || 'https://picsum.photos/seed/default/300/150'}" alt="Slide Preview" class="w-full h-full object-cover">
                </div>
                <div class="flex-grow space-y-2">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <div>
                            <label class="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-0.5">Image URL</label>
                            <input type="text" id="carousel-url-${slide.id}" value="${slide.url}" class="w-full text-xs border border-gray-300 rounded-md p-1.5 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all bg-white">
                        </div>
                        <div>
                            <label class="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-0.5">Or Upload File</label>
                            <input type="file" id="carousel-file-${slide.id}" accept="image/*" class="w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[10px] file:font-semibold file:bg-gray-200 file:text-gray-700 hover:file:bg-gray-300 cursor-pointer">
                        </div>
                    </div>
                    <div>
                        <label class="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-0.5">Caption</label>
                        <input type="text" id="carousel-caption-${slide.id}" value="${slide.caption}" class="w-full text-xs border border-gray-300 rounded-md p-1.5 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all bg-white">
                    </div>
                </div>
            </div>
            <div class="flex justify-end gap-2 pt-2 border-t border-gray-200">
                <button type="button" onclick="deleteCarouselSlide(${slide.id})" class="text-xs font-semibold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100/70 px-3 py-1.5 rounded-lg transition-colors border border-red-100">
                    Delete Slide
                </button>
                <button type="button" onclick="updateCarouselSlide(${slide.id})" class="text-xs font-bold text-white bg-brand-primary hover:bg-orange-600 px-4 py-1.5 rounded-lg transition-colors shadow-sm">
                    Save Changes
                </button>
            </div>
        </div>
    `).join('') || '<p class="text-xs text-gray-400 py-2">No slides found in the carousel.</p>';
}

// Render certificates list in form container
function renderCertificates() {
    const list = document.getElementById('certificates-list');
    if (!list || !siteData) return;
    
    const certificates = siteData.certificates || [];
    list.innerHTML = certificates.map(cert => `
        <div class="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100/70 transition-colors">
            <div class="flex items-center gap-3">
                <img src="${cert.image || 'https://picsum.photos/seed/default/100/100'}" alt="${cert.title}" class="w-12 h-12 object-cover rounded-lg border border-gray-200">
                <div>
                    <h4 class="text-sm font-bold text-gray-900">${cert.title}</h4>
                </div>
            </div>
            <button type="button" onclick="deleteCertificate(${cert.id})" class="text-xs font-semibold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100/70 px-3 py-1.5 rounded-lg transition-colors border border-red-100">
                Delete
            </button>
        </div>
    `).join('') || '<p class="text-xs text-gray-400 py-2">No certificates found.</p>';
}

// Render latest updates list in form container
function renderNewsUpdates() {
    const list = document.getElementById('news-list');
    if (!list || !siteData || !siteData.news) return;
    
    // Sort news updates descending by date or ID so most recent are shown first
    const sortedNews = [...siteData.news].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    list.innerHTML = sortedNews.map(item => `
        <div class="flex items-start justify-between p-4 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100/70 transition-all gap-4">
            <div class="flex-grow">
                <div class="flex items-center gap-2 mb-1">
                    <span class="text-xs font-semibold text-brand-secondary bg-green-50 px-2 py-0.5 rounded border border-green-150">${new Date(item.date).toLocaleDateString()}</span>
                    <h4 class="text-sm font-bold text-gray-900">${item.title}</h4>
                </div>
                <p class="text-xs text-gray-650 leading-relaxed">${item.content}</p>
            </div>
            <button type="button" onclick="deleteNewsUpdate(${item.id})" class="text-xs font-semibold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100/70 px-3 py-1.5 rounded-lg transition-colors border border-red-100 flex-shrink-0">
                Delete
            </button>
        </div>
    `).join('') || '<p class="text-xs text-gray-400 py-2">No news updates found.</p>';
}

// Upload file to Express upload API and return local URL
async function uploadLocalFile(fileInput) {
    if (!fileInput || !fileInput.files.length) return null;
    const formData = new FormData();
    formData.append('image', fileInput.files[0]);
    const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
    });
    if (res.status === 401) {
        throw new Error('Unauthorized. Please login.');
    }
    if (!res.ok) {
        throw new Error('Failed to upload image.');
    }
    const data = await res.json();
    return data.url;
}

function initAdminForms() {
    // 1. Team Members Form
    const teamForm = document.getElementById('team-form');
    if (teamForm) {
        teamForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('team-name').value.trim();
            const role = document.getElementById('team-role').value.trim();
            const photoUrlInput = document.getElementById('team-photo-url');
            const photoFileInput = document.getElementById('team-photo-file');
            
            let photoUrl = photoUrlInput.value.trim();
            
            try {
                if (photoFileInput.files.length > 0) {
                    const uploadedUrl = await uploadLocalFile(photoFileInput);
                    if (uploadedUrl) photoUrl = uploadedUrl;
                }
                
                if (!photoUrl) {
                    alert('Please enter an Image URL or select an image file to upload.');
                    return;
                }
                
                const newMember = {
                    id: Date.now(),
                    name,
                    role,
                    photo: photoUrl
                };
                
                siteData.team = siteData.team || [];
                siteData.team.push(newMember);
                
                await updateData(siteData);
                alert('Team member saved successfully!');
                
                teamForm.reset();
                loadAdminData();
            } catch (err) {
                alert('Error saving team member: ' + err.message);
            }
        });
    }

    // 2. Newsletters Form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const monthYear = document.getElementById('newsletter-month').value.trim();
            const pdfLink = document.getElementById('newsletter-link').value.trim();
            
            try {
                const newNewsletter = {
                    id: Date.now(),
                    monthYear,
                    pdfLink
                };
                
                siteData.newsletters = siteData.newsletters || [];
                siteData.newsletters.push(newNewsletter);
                
                await updateData(siteData);
                alert('Newsletter added successfully!');
                
                newsletterForm.reset();
                loadAdminData();
            } catch (err) {
                alert('Error adding newsletter: ' + err.message);
            }
        });
    }

    // 3. Carousel Add Form
    const carouselAddForm = document.getElementById('carousel-add-form');
    if (carouselAddForm) {
        carouselAddForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const urlInput = document.getElementById('carousel-new-url');
            const fileInput = document.getElementById('carousel-new-file');
            const caption = document.getElementById('carousel-new-caption').value.trim();
            
            let url = urlInput.value.trim();
            
            try {
                if (fileInput.files.length > 0) {
                    const uploadedUrl = await uploadLocalFile(fileInput);
                    if (uploadedUrl) url = uploadedUrl;
                }
                
                if (!url) {
                    alert('Please enter an Image URL or select an image file to upload.');
                    return;
                }
                
                const newSlide = {
                    id: Date.now(),
                    url,
                    caption
                };
                
                siteData.carousel = siteData.carousel || [];
                siteData.carousel.push(newSlide);
                
                await updateData(siteData);
                alert('Carousel slide added successfully!');
                
                carouselAddForm.reset();
                loadAdminData();
            } catch (err) {
                alert('Error adding carousel slide: ' + err.message);
            }
        });
    }

    // Certificates Form
    const certificateForm = document.getElementById('certificate-form');
    if (certificateForm) {
        certificateForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const title = document.getElementById('certificate-title').value.trim();
            const imageUrlInput = document.getElementById('certificate-image-url');
            const imageFileInput = document.getElementById('certificate-image-file');
            
            let image = imageUrlInput.value.trim();
            
            try {
                if (imageFileInput.files.length > 0) {
                    const uploadedUrl = await uploadLocalFile(imageFileInput);
                    if (uploadedUrl) image = uploadedUrl;
                }
                
                if (!image) {
                    alert('Please enter an Image URL or select an image file to upload.');
                    return;
                }
                
                const newCertificate = {
                    id: Date.now(),
                    title,
                    image
                };
                
                siteData.certificates = siteData.certificates || [];
                siteData.certificates.push(newCertificate);
                
                await updateData(siteData);
                alert('Certificate saved successfully!');
                
                certificateForm.reset();
                loadAdminData();
            } catch (err) {
                alert('Error saving certificate: ' + err.message);
            }
        });
    }

    // 5. News Updates Form
    const newsForm = document.getElementById('news-form');
    if (newsForm) {
        newsForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const title = document.getElementById('news-title').value.trim();
            const date = document.getElementById('news-date').value.trim();
            const content = document.getElementById('news-content').value.trim();
            
            try {
                const newUpdate = {
                    id: Date.now(),
                    title,
                    date,
                    content
                };
                
                siteData.news = siteData.news || [];
                siteData.news.push(newUpdate);
                
                await updateData(siteData);
                alert('Latest update saved successfully!');
                
                newsForm.reset();
                loadAdminData();
            } catch (err) {
                alert('Error saving update: ' + err.message);
            }
        });
    }
}

// Window actions for dynamic elements
window.deleteTeamMember = async function(id) {
    if (!confirm('Are you sure you want to delete this team member?')) return;
    try {
        siteData.team = siteData.team.filter(m => m.id !== id);
        await updateData(siteData);
        alert('Team member deleted successfully!');
        loadAdminData();
    } catch (err) {
        alert('Error deleting team member: ' + err.message);
    }
};

window.deleteNewsletter = async function(id) {
    if (!confirm('Are you sure you want to delete this newsletter?')) return;
    try {
        siteData.newsletters = (siteData.newsletters || []).filter(n => n.id !== id);
        await updateData(siteData);
        alert('Newsletter deleted successfully!');
        loadAdminData();
    } catch (err) {
        alert('Error deleting newsletter: ' + err.message);
    }
};

window.updateCarouselSlide = async function(id) {
    const urlInput = document.getElementById(`carousel-url-${id}`);
    const fileInput = document.getElementById(`carousel-file-${id}`);
    const captionInput = document.getElementById(`carousel-caption-${id}`);
    
    let url = urlInput.value.trim();
    const caption = captionInput.value.trim();
    
    try {
        if (fileInput.files.length > 0) {
            const uploadedUrl = await uploadLocalFile(fileInput);
            if (uploadedUrl) url = uploadedUrl;
        }
        
        if (!url) {
            alert('Please provide an image URL or upload a file.');
            return;
        }
        
        const slideIndex = siteData.carousel.findIndex(c => c.id === id);
        if (slideIndex !== -1) {
            siteData.carousel[slideIndex].url = url;
            siteData.carousel[slideIndex].caption = caption;
            
            await updateData(siteData);
            alert('Carousel slide updated successfully!');
            loadAdminData();
        }
    } catch (err) {
        alert('Error updating carousel slide: ' + err.message);
    }
};

window.deleteCarouselSlide = async function(id) {
    if (!confirm('Are you sure you want to delete this carousel slide?')) return;
    try {
        siteData.carousel = siteData.carousel.filter(c => c.id !== id);
        await updateData(siteData);
        alert('Carousel slide deleted successfully!');
        loadAdminData();
    } catch (err) {
        alert('Error deleting carousel slide: ' + err.message);
    }
};

window.deleteCertificate = async function(id) {
    if (!confirm('Are you sure you want to delete this certificate?')) return;
    try {
        siteData.certificates = (siteData.certificates || []).filter(c => c.id !== id);
        await updateData(siteData);
        alert('Certificate deleted successfully!');
        loadAdminData();
    } catch (err) {
        alert('Error deleting certificate: ' + err.message);
    }
};

window.deleteNewsUpdate = async function(id) {
    if (!confirm('Are you sure you want to delete this update?')) return;
    try {
        siteData.news = (siteData.news || []).filter(n => n.id !== id);
        await updateData(siteData);
        alert('Update deleted successfully!');
        loadAdminData();
    } catch (err) {
        alert('Error deleting update: ' + err.message);
    }
};

// API: Send updated site data JSON to the backend
async function updateData(newData) {
    const res = await fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newData)
    });
    if (res.status === 401) {
        throw new Error('Unauthorized. Check password or log in again.');
    }
    if (!res.ok) {
        throw new Error('Server error: failed to update site data.');
    }
    return res.json();
}
