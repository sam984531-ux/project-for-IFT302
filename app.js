// -------- Resources + Card Rendering --------
const resources = [
    {
        title: 'IFT304',
        description: 'Knowledge repository for IFT304.',
        badgeClass: 'badge-project',
        fileUrl: './files/REAL IFT 302 Notes (2).pdf'
    },
    {
        title: 'XML Basics',
        description: 'Quick reference notes for XML Basics.',
        badgeClass: 'badge-data',
        fileUrl: './files/XML Basics (2).pdf'
    },
    {
        title: 'Javascript2',
        description: 'Notes and materials for Javascript2.',
        badgeClass: 'badge-style',
        fileUrl: './files/javascript1 (2).pdf'
    }
];

const cardsGrid = document.querySelector('.cards-grid');

function renderCards() {
    if (!cardsGrid) return;

    cardsGrid.innerHTML = resources
        .map(resource => {
            return `
                <article class="card">
                    <div class="card-badge ${resource.badgeClass}">${resource.title}</div>
                    <h3 class="card-title">${resource.title}</h3>
                    <p class="card-description">${resource.description}</p>
                    <div class="card-actions">
                        <button class="btn btn-primary" type="button" data-action="read" data-file-url="${resource.fileUrl}">Read</button>
                        <a class="btn btn-secondary" href="${resource.fileUrl}" target="_blank" rel="noopener" data-action="download">Download</a>
                    </div>
                </article>
            `;
        })
        .join('');
}

renderCards();

// -------- Search Functionality --------
const searchBar = document.querySelector('.search-bar');

function getCards() {
    return document.querySelectorAll('.card');
}

if (searchBar) {
    searchBar.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();

        getCards().forEach(card => {
            const title = card.querySelector('.card-title')?.textContent?.toLowerCase() || '';
            const description = card.querySelector('.card-description')?.textContent?.toLowerCase() || '';

            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = '';
                card.style.opacity = '1';
            } else {
                card.style.display = 'none';
                card.style.opacity = '0.5';
            }
        });
    });
}

// -------- Button Interactions (event delegation) --------
document.addEventListener('click', (e) => {
    const readBtn = e.target.closest('.btn-primary[data-action="read"]');
    if (!readBtn) return;

    const card = readBtn.closest('.card');
    const cardTitle = card?.querySelector('.card-title')?.textContent || readBtn.textContent;
    const fileUrl = readBtn.getAttribute('data-file-url');

    showNotification(`Opening: ${cardTitle}`);

    if (fileUrl) {
        // open in a new tab (works for PDFs/images; others will still open/download depending on browser)
        window.open(fileUrl, '_blank', 'noopener');
    }
});

// -------- Notification Function --------
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #22C55E, #06B6D4);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        font-size: 0.9rem;
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 10px 30px rgba(34, 197, 94, 0.25);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

