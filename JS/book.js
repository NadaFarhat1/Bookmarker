// ================= Load saved bookmarks on page load =================
window.onload = function() {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
    bookmarks.forEach(bookmark => addBookmarkToDOM(bookmark.name, bookmark.url));
}

// ================= Add new bookmark =================
function add() {
    const siteNameInput = document.getElementById('sitename');
    const siteURLInput = document.getElementById('siteurl');

    const siteName = siteNameInput.value.trim();
    const siteURL = siteURLInput.value.trim();

    if (siteName.length < 3 || !siteURL.startsWith('www.')) {
        showMessage(
            'Site Name or Url is not valid, Please follow the rules below:' +
            '<ul>' +
            '<li>Site name must contain at least 3 characters</li>' +
            '<li>Site URL must be a valid one</li>' +
            '</ul>'
        );
        return;
    }

    // Add to DOM
    addBookmarkToDOM(siteName, siteURL);

    // Save to localStorage
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
    bookmarks.push({ name: siteName, url: siteURL });
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));

    // Clear inputs
    siteNameInput.value = '';
    siteURLInput.value = '';
}

// ================= Add bookmark row to DOM =================
function addBookmarkToDOM(name, url) {
    const tableContent = document.getElementById('tableContent');
    const index = tableContent.children.length + 1;

    const row = document.createElement('div');
    row.className = 'table table-row';

    row.innerHTML = `
        <div>${index}</div>
        <div><span>${name}</span></div>
        <div>
            <a href="https://${url}" target="_blank" class="btn btn-primary btn-sm">
                Visit
            </a>
        </div>
        <div>
            <button class="btn btn-danger btn-sm" onclick="removeBookmark(this, '${url}')">
                Delete
            </button>
        </div>
    `;

    tableContent.appendChild(row);
}

// ================= Remove bookmark =================
function removeBookmark(button, url) {
    const row = button.parentElement.parentElement;
    row.remove();

    // Remove from localStorage
    let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];
    bookmarks = bookmarks.filter(b => b.url !== url);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));

    showMessage('Bookmark deleted successfully!');
}

// ================= Show message to user =================
function showMessage(message) {
    const existingMessage = document.getElementById('customMessage');
    if (existingMessage) existingMessage.remove();

    const messageDiv = document.createElement('div');
    messageDiv.id = 'customMessage';
    messageDiv.style.position = 'fixed';
    messageDiv.style.top = '50%';
    messageDiv.style.left = '50%';
    messageDiv.style.transform = 'translate(-50%, -50%)';
    messageDiv.style.padding = '20px';
    messageDiv.style.border = '1px solid #5ED1C6';
    messageDiv.style.borderRadius = '10px';
    messageDiv.style.backgroundColor = '#fff';
    messageDiv.style.boxShadow = '0px 4px 6px rgba(0,0,0,0.1)';
    messageDiv.style.zIndex = '1000';
    messageDiv.style.textAlign = 'start';
    messageDiv.innerHTML = `
        <h4 style="margin-bottom: 10px; font-weight: bold; color: #533;">${message}</h4>
        <button onclick="closeMessage()" style="padding: 5px 15px; background-color: #5ED1C6; color: white; border: none; border-radius: 5px; cursor: pointer;">
            Close
        </button>
    `;
    document.body.appendChild(messageDiv);
}

// ================= Close message =================
function closeMessage() {
    const messageDiv = document.getElementById('customMessage');
    if (messageDiv) messageDiv.remove();
}
