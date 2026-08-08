/* ==========================================
   HOME SCREEN & APP NAVIGATION
   ========================================== */
let chatStarted = false;

function goToHome() {
  document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
  document.getElementById('scene-home').classList.add('active');
}

function openMessagesApp() {
  document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
  document.getElementById('scene-1').classList.add('active');
  
  if (!chatStarted) {
    chatStarted = true;
    startChatSequence();
  }
}

function triggerCardClick(element, title, body) {
  showModal(title, body);
}

function spawnHeartParticles(event) {
  const container = document.getElementById('phone-frame');
  const rect = container.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const clickY = event.clientY - rect.top;

  for (let i = 0; i < 5; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerText = ['✨', '🕊️', '🌸', '💙'][Math.floor(Math.random() * 4)];
    heart.style.left = `${clickX}px`;
    heart.style.top = `${clickY}px`;
    
    const dx = (Math.random() - 0.5) * 60;
    heart.style.setProperty('--dx', `${dx}px`);

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 1200);
  }
}

/* ==========================================
   CLOCK UPDATER
   ========================================== */
function updateClock() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  const statusClock = document.getElementById('phone-clock');
  const widgetTime = document.getElementById('widget-time');
  
  if (statusClock) statusClock.innerText = timeStr;
  if (widgetTime) widgetTime.innerText = timeStr;
}
setInterval(updateClock, 1000);
updateClock();

/* ==========================================
   SCENE NAVIGATION
   ========================================== */
function nextScene(sceneNumber) {
  document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(`scene-${sceneNumber}`);
  if (target) {
    target.classList.add('active');
  }

  if (sceneNumber === 4) {
    runHerSideScene();
  }
}

/* ==========================================
   SCENE 1: MESSAGES CHAT SEQUENCE (NEUTRAL)
   ========================================== */
function startChatSequence() {
  const chatArea = document.getElementById('chat-area');
  const startBtn = document.getElementById('btn-s1');
  const statusElem = document.getElementById('contact-status');

  const messages = [
    "Hey Ammu, I've been reflecting on everything that happened between us...",
    "Instead of rushing into quick talks, I wanted to create a thoughtful space for us.",
    "A neutral look at where we started, what went wrong, and how we can learn.",
    "Whenever you're ready, take a moment to walk through this with me."
  ];

  let index = 0;

  function showTypingIndicator() {
    statusElem.innerText = "typing...";
    statusElem.style.color = "#54a0ff";
    const indicator = document.createElement('div');
    indicator.className = 'typing-indicator';
    indicator.id = 'indicator';
    indicator.innerHTML = `
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    `;
    chatArea.appendChild(indicator);
  }

  function removeTypingIndicator() {
    statusElem.innerText = "online";
    statusElem.style.color = "#1dd1a1";
    const indicator = document.getElementById('indicator');
    if (indicator) indicator.remove();
  }

  function sendNextMessage() {
    if (index < messages.length) {
      showTypingIndicator();

      setTimeout(() => {
        removeTypingIndicator();

        const bubble = document.createElement('div');
        bubble.className = 'msg-bubble msg-sent';
        
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        bubble.innerHTML = `${messages[index]} <span class="msg-time">${timeStr} ✓✓</span>`;
        
        bubble.addEventListener('click', (e) => {
          spawnHeartParticles(e);
        });

        chatArea.appendChild(bubble);

        index++;
        setTimeout(sendNextMessage, 1400);
      }, 1200);
    } else {
      setTimeout(() => {
        startBtn.style.display = 'inline-block';
      }, 500);
    }
  }

  setTimeout(sendNextMessage, 600);
}

/* ==========================================
   SCENE 4: HER PERSPECTIVE (BALANCED & RESPECTFUL)
   ========================================== */
function runHerSideScene() {
  const thoughts = [
    "“Miscommunications made things feel more complicated than they needed to be.”",
    "“When expectations aren't clear, it's easy for doubts to creep in.”",
    "“We both wanted to be understood, but pressure made it hard to listen properly.”",
    "“I value the good moments we had, but I needed clarity and peace.”",
    "“Taking space was necessary to gain perspective on what truly matters.”",
    "“Moving forward requires knowing that old errors won't be repeated.”"
  ];

  const thoughtBox = document.getElementById('her-thought-box');
  const subtext = document.getElementById('her-subtext');
  const nextBtn = document.getElementById('btn-s4-next');
  let idx = 0;

  thoughtBox.innerText = "";
  subtext.innerText = "";
  nextBtn.style.display = "none";

  const interval = setInterval(() => {
    if (idx < thoughts.length) {
      thoughtBox.innerText = thoughts[idx];
      idx++;
    } else {
      clearInterval(interval);
      thoughtBox.innerText = "“Understanding flows naturally when both sides are heard.”";
      subtext.innerText = "I respect your perspective completely, Ammu.";
      nextBtn.style.display = "inline-block";
    }
  }, 2200);
}

/* ==========================================
   SCENE 5: CHAIR SWITCHING
   ========================================== */
let inYouChair = false;
function switchChairs() {
  const chairMe = document.getElementById('chair-me');
  const chairYou = document.getElementById('chair-you');
  const chairQ = document.getElementById('chair-q');
  const btnSwitch = document.getElementById('btn-switch-chair');
  const btnNext = document.getElementById('btn-s5-next');

  if (!inYouChair) {
    chairMe.classList.remove('active-chair');
    chairYou.classList.add('active-chair');
    chairQ.innerText = "True partnership means seeing things from both points of view, ensuring both feel comfortable and valued.";
    btnSwitch.style.display = "none";
    btnNext.style.display = "inline-block";
    inYouChair = true;
  }
}

/* ==========================================
   SCENE 8: BRIDGE BUILDING
   ========================================== */
function buildBridge(btnElement) {
  const pieces = document.querySelectorAll('.bridge-piece');
  pieces.forEach((p, i) => {
    setTimeout(() => { p.classList.add('built'); }, i * 350);
  });

  setTimeout(() => {
    btnElement.style.display = "none";
    document.getElementById('btn-s8-next').style.display = "inline-block";
  }, pieces.length * 350 + 200);
}

/* ==========================================
   SCENE 9: BALANCED OPEN LETTER
   ========================================== */
function openLetter(event) {
  triggerCardClick(event.currentTarget, "✉️ A Message For Ammu", 
`Dear Ammu,

Looking back on our journey, I realize that neither of us wanted things to get complicated. Life brought stress, misunderstandings happened, and space grew between us naturally.

I want to be clear about what I've learned:
• Mistakes from the past stay in the past; they won't happen again.
• Clear, honest communication will always replace assumptions.
• Respecting your peace and space is a top priority.
• Any step forward must feel comfortable and right for both of us.

We shared genuine, beautiful moments that remain valuable. I'm not asking us to rush or ignore the past, but rather to use what we've learned to be wiser and more understanding.

If you ever feel ready to explore a balanced, peaceful chapter together, I am here with a clear mind and open heart. ✨`);

  document.getElementById('btn-s9-next').style.display = "inline-block";
}

/* ==========================================
   SCENE 10: CHAPTER 5 REVEAL
   ========================================== */
function triggerChapter5(event) {
  spawnHeartParticles(event);
  document.getElementById('btn-start-again').style.display = "none";
  document.getElementById('personal-ending').style.display = "block";
}

/* ==========================================
   MODAL HELPERS
   ========================================== */
function showModal(title, body) {
  document.getElementById('modal-title').innerText = title;
  document.getElementById('modal-body').innerText = body;
  document.getElementById('modal').classList.add('active');
}

function closeModal() {
  document.getElementById('modal').classList.remove('active');
}
