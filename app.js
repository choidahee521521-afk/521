const app = {
    currentGuideId: null,
    currentLang: 'ko',

    init() {
        // Load language from localStorage if available
        const savedLang = localStorage.getItem('kCultureLang');
        if (savedLang && (savedLang === 'ko' || savedLang === 'en')) {
            this.currentLang = savedLang;
            document.getElementById('lang-select').value = savedLang;
        }

        this.updateUIStrings();
        this.renderHome();
        
        // Back buttons event listeners
        document.getElementById('checklist-back-btn').addEventListener('click', () => {
            this.showView('view-guide');
        });

        document.getElementById('messages-back-btn').addEventListener('click', () => {
            this.showView('view-guide');
        });
    },

    setLang(lang) {
        this.currentLang = lang;
        localStorage.setItem('kCultureLang', lang);
        this.updateUIStrings();
        
        // Re-render home view items
        this.renderHome();
        
        // Re-render inner views if they are currently active
        if (this.currentGuideId) {
            this.openGuide(this.currentGuideId);
            
            if (document.getElementById('view-checklist').classList.contains('active')) {
                const guide = this.getData().guides.find(g => g.id === this.currentGuideId);
                if (guide && guide.checklistKey) this.openChecklist(guide.checklistKey);
            }
            if (document.getElementById('view-messages').classList.contains('active')) {
                const guide = this.getData().guides.find(g => g.id === this.currentGuideId);
                if (guide && guide.messagesKey) this.openMessages(guide.messagesKey);
            }
        }
    },

    getData() {
        return kCultureData[this.currentLang];
    },

    updateUIStrings() {
        const ui = this.getData().ui;
        document.getElementById('ui-appTitle').textContent = ui.appTitle;
        document.getElementById('ui-appSubtitle').textContent = ui.appSubtitle;
        document.getElementById('ui-askSituation').textContent = ui.askSituation;
        document.getElementById('ui-coreTips').textContent = ui.coreTips;
        document.getElementById('guide-action-btn').textContent = ui.btnChecklist;
        document.getElementById('guide-message-btn').textContent = ui.btnMessage;
        document.getElementById('ui-checklistTitle').textContent = ui.checklistTitle;
        document.getElementById('ui-checklistDesc').textContent = ui.checklistDesc;
        document.getElementById('ui-msgTitle').textContent = ui.msgTitle;
        document.getElementById('ui-msgDesc').innerHTML = ui.msgDesc;
    },

    showView(viewId) {
        // Hide all views
        document.querySelectorAll('.view').forEach(el => {
            el.classList.remove('active');
        });
        // Show target view
        document.getElementById(viewId).classList.add('active');
        window.scrollTo(0, 0);
    },

    renderHome() {
        const container = document.getElementById('guide-list');
        container.innerHTML = '';
        const data = this.getData();

        data.guides.forEach(guide => {
            const item = document.createElement('a');
            item.href = '#';
            item.className = 'guide-item';
            item.onclick = (e) => {
                e.preventDefault();
                this.openGuide(guide.id);
            };

            item.innerHTML = `
                <div class="guide-icon">${guide.icon}</div>
                <div class="guide-content">
                    <h3>${guide.title}</h3>
                    <p>${guide.summary}</p>
                </div>
            `;
            container.appendChild(item);
        });
    },

    openGuide(guideId) {
        this.currentGuideId = guideId;
        const data = this.getData();
        const guide = data.guides.find(g => g.id === guideId);
        if (!guide) return;

        // Populate detail view
        document.getElementById('guide-title').textContent = guide.title;
        document.getElementById('guide-icon-title').innerHTML = `${guide.icon} ${guide.title}`;
        document.getElementById('guide-summary').textContent = guide.summary;
        document.getElementById('guide-background').textContent = guide.background;

        // Populate tips
        const tipsList = document.getElementById('guide-tips');
        tipsList.innerHTML = '';
        guide.tips.forEach(tip => {
            const li = document.createElement('li');
            li.textContent = tip;
            tipsList.appendChild(li);
        });

        // Show/Hide Action Buttons
        const actionBtn = document.getElementById('guide-action-btn');
        if (guide.checklistKey && data.checklists[guide.checklistKey]) {
            actionBtn.style.display = 'block';
            actionBtn.onclick = () => this.openChecklist(guide.checklistKey);
        } else {
            actionBtn.style.display = 'none';
        }

        const msgBtn = document.getElementById('guide-message-btn');
        if (guide.messagesKey && data.messages[guide.messagesKey]) {
            msgBtn.style.display = 'block';
            msgBtn.onclick = () => this.openMessages(guide.messagesKey);
        } else {
            msgBtn.style.display = 'none';
        }

        // Only show guide view if we are not on checklist or messages view 
        // (to prevent jumping back when changing language from sub-views)
        if (!document.getElementById('view-checklist').classList.contains('active') && 
            !document.getElementById('view-messages').classList.contains('active')) {
            this.showView('view-guide');
        }
    },

    openChecklist(key) {
        const items = this.getData().checklists[key];
        const container = document.getElementById('checklist-container');
        container.innerHTML = '';

        items.forEach((item) => {
            const div = document.createElement('div');
            div.className = 'checklist-item';
            div.onclick = () => {
                div.classList.toggle('checked');
            };

            div.innerHTML = `
                <div class="check-circle"></div>
                <div class="check-text">${item.text}</div>
            `;
            container.appendChild(div);
        });

        this.showView('view-checklist');
    },

    openMessages(key) {
        const msgs = this.getData().messages[key];
        const ui = this.getData().ui;
        const container = document.getElementById('messages-container');
        container.innerHTML = '';

        msgs.forEach(msg => {
            const card = document.createElement('div');
            card.className = 'msg-card';
            
            card.innerHTML = `
                <div class="msg-title">${msg.title}</div>
                <p class="msg-text">${msg.text}</p>
                <button class="copy-btn">${ui.btnCopy}</button>
            `;

            const btn = card.querySelector('.copy-btn');
            btn.onclick = () => {
                navigator.clipboard.writeText(msg.text).then(() => {
                    btn.textContent = ui.btnCopied;
                    btn.classList.add('copied');
                    setTimeout(() => {
                        btn.textContent = ui.btnCopy;
                        btn.classList.remove('copied');
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy: ', err);
                });
            };

            container.appendChild(card);
        });

        this.showView('view-messages');
    }
};

// Initialize app when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    app.init();
    
    // Bind lang-select change event
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            app.setLang(e.target.value);
        });
    }
});
