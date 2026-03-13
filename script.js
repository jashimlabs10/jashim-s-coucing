// script.js - theme toggle, chat, scroll animations

(function() {
    // ------ DARK / LIGHT TOGGLE ------
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // check localStorage for theme preference
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark');
    } else if (localStorage.getItem('theme') === 'light') {
        body.classList.remove('dark');
    } else {
        // default light
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark');
        if (body.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });

    // ------ CHAT WIDGET ------
    const chatToggleBtn = document.getElementById('chatToggleBtn');
    const chatBox = document.getElementById('chatBox');
    const closeChat = document.getElementById('closeChat');
    const sendBtn = document.getElementById('sendMsgBtn');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');

    function openChat() {
        chatBox.classList.add('open');
    }
    function closeChatBox() {
        chatBox.classList.remove('open');
    }

    chatToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (chatBox.classList.contains('open')) {
            closeChatBox();
        } else {
            openChat();
        }
    });

    closeChat.addEventListener('click', closeChatBox);

    // send message function
    function addMessage(text, type) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', type);
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight; // auto scroll
    }

    function sendUserMessage() {
        const txt = chatInput.value.trim();
        if (txt === '') return;
        addMessage(txt, 'outgoing');
        chatInput.value = '';

        // simulate coach reply after a moment
        setTimeout(() => {
            const replies = [
                "That's a great point! Let's work on it.",
                "I hear you. Our coaching can definitely help.",
                "Awesome! would you like a free strategy session?",
                "Love your energy! Check our programs.",
                "Thanks for reaching out, keep growing 🌱"
            ];
            const randomReply = replies[Math.floor(Math.random() * replies.length)];
            addMessage(randomReply, 'incoming');
        }, 700);
    }

    sendBtn.addEventListener('click', sendUserMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            sendUserMessage();
        }
    });

    // ------ SCROLL REVEAL (Intersection Observer for fade-scroll) ------
    const fadeElements = document.querySelectorAll('.fade-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // optional: stop observing after animation
            }
        });
    }, { threshold: 0.2, rootMargin: "0px 0px -20px 0px" });

    fadeElements.forEach(el => observer.observe(el));

    // prevent chat from closing when clicking inside
    chatBox.addEventListener('click', (e) => e.stopPropagation());

    // close chat if click outside (optional)
    document.addEventListener('click', (e) => {
        if (!chatBox.contains(e.target) && !chatToggleBtn.contains(e.target) && chatBox.classList.contains('open')) {
            closeChatBox();
        }
    });
})();