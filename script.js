// 知识库内容
const KNOWLEDGE_BASE = `
# 💖 爱情助手知识库 💖

### 1️⃣ 谁是倪豪？
**回答：**  
倪豪是2001年出生的某帅比 😎，精通聊天吹牛 💬，擅长和别人打交道 🤝，是个神ter 🚀✨

---

### 2️⃣ 谁是刘一？
**回答：**  
是一个02年的小美女 👧💖，阔阔爱爱 🥰 但是很有脑袋 🧠✨！！！

---

### 3️⃣ 我们最喜欢玩什么？
**回答：**  
我们最喜欢玩王者 🎮🔥，拼地图 🗺️⚔️

---

### 4️⃣ 我们最喜欢吃什么？
**回答：**  
美蛙鱼头 🐸🐟🌶️（香到爆！🤤）

---

### 5️⃣ 我们在一起多久了？
**回答：**  
从2019年开始快七年啦！！！⏳💞 好久好久的爱 ❤️

---

### 6️⃣ 我们什么时候在一起的？
**回答：**  
我们是在2019年11月21日正式在一起的 📅💘，是一个很重要很甜的日子！

---

### 7️⃣ 我们的爱情日常是怎样的？
**回答：**  
我们经常一起吃吃喝喝 🍜🍢🍻，超级享受美食 🤤💖  
而且我们臭味相投 😝，经常一起发癫 🤪，什么都聊 💬✨  
虽然有时候也会吵架 😤，但我们和好特别快 🤗💞  
我们不仅是情侣，更是最好的朋友 🧑‍🤝‍🧑❤️

---

### 8️⃣ 我们第一次亲吻什么时候？
**回答：**  
是在在一起一个月的时候 💋🥰
`;

// 默认API密钥
const DEFAULT_API_KEY = 'a9ab01a51d1c45dcbdb2cb3703c6f4ba.HLoDzjPOdACH8sKF';

// 对话历史记录
let conversationHistory = [];

// 全局状态
let isHeartLayout = false;

// 封面点击事件
function setupCover() {
    const cover = document.getElementById('cover');
    const mainContainer = document.getElementById('main-container');
    
    if (cover && mainContainer) {
        cover.addEventListener('click', function() {
            cover.style.opacity = '0';
            setTimeout(() => {
                cover.style.display = 'none';
                mainContainer.style.display = 'block';
            }, 500);
        });
    }
}

// 初始化数据
let data = {
    loveDate: '2024-01-01',
    diaries: [],
    photos: [],
    anniversaries: [],
    wishes: []
};

// DOM元素
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close');

// 初始化
function init() {
    loadData();
    setupNavigation();
    setupEventListeners();
    updateLoveDays();
    updateNextAnniversary();
    updateLatestUpdates();
    renderDiaries();
    renderPhotos();
    renderAnniversaries();
    renderWishes();
    renderTimeline();
    
    // 每秒更新一次时间
    setInterval(() => {
        updateLoveDays();
        updateNextAnniversary();
    }, 1000);
}

// 加载数据
function loadData() {
    const savedData = localStorage.getItem('coupleMemories');
    if (savedData) {
        data = JSON.parse(savedData);
    }
}

// 保存数据
function saveData() {
    try {
        localStorage.setItem('coupleMemories', JSON.stringify(data));
        return true;
    } catch (error) {
        if (error.name === 'QuotaExceededError' || error.code === 22) {
            showToast('存储空间已满，请删除一些照片后再试', 'error');
            console.error('localStorage quota exceeded:', error);
        } else {
            showToast('保存失败，请重试', 'error');
            console.error('Error saving data:', error);
        }
        return false;
    }
}

// 设置导航
function setupNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有活动状态
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // 添加活动状态
            this.classList.add('active');
            const targetId = this.getAttribute('href').substring(1);
            document.getElementById(targetId).classList.add('active');
        });
    });
}

// 设置事件监听器
function setupEventListeners() {
    // 封面点击事件
    setupCover();
    
    // 关闭模态框
    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // 设置在一起的日子
    document.getElementById('set-anniversary').addEventListener('click', showSetLoveDateModal);
    
    // 日记相关
    document.getElementById('add-diary').addEventListener('click', function() { showAddDiaryModal(null); });
    
    // 照片相关
    const uploadPhotoBtn = document.getElementById('upload-photo');
    if (uploadPhotoBtn) {
        uploadPhotoBtn.addEventListener('click', function() { showUploadPhotoModal(null); });
    }
    
    // 一键爱你按钮
    const toggleHeartBtn = document.getElementById('toggle-heart');
    if (toggleHeartBtn) {
        toggleHeartBtn.addEventListener('click', function() {
            isHeartLayout = !isHeartLayout;
            renderPhotos();
        });
    }
    
    // 纪念日相关事件
    const addAnniversaryBtn = document.getElementById('add-anniversary');
    if (addAnniversaryBtn) {
        addAnniversaryBtn.addEventListener('click', function() { showAddAnniversaryModal(null); });
    }
    
    // 愿望清单相关
    const addWishBtn = document.getElementById('add-wish');
    if (addWishBtn) {
        addWishBtn.addEventListener('click', function() { showAddWishModal(null); });
    }
    
    // AI聊天框
    const sendMessageBtn = document.getElementById('send-message');
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', sendMessage);
    }
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

// 获取API密钥
function getAPIKey() {
    return localStorage.getItem('glmApiKey') || DEFAULT_API_KEY;
}

// 设置API密钥
function setAPIKey(key) {
    localStorage.setItem('glmApiKey', key);
}

// 配置API密钥
function configureAPIKey() {
    const currentKey = localStorage.getItem('glmApiKey') || '';
    const content = `
        <h2>设置API密钥</h2>
        <form id="api-key-form">
            <div class="form-group">
                <label for="api-key-input">智谱AI API密钥</label>
                <input type="text" id="api-key-input" placeholder="输入您的API密钥" value="${currentKey}">
                <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.5rem;">留空将使用默认密钥</p>
            </div>
            <div class="form-actions">
                <button type="button" class="btn" onclick="closeModal()">取消</button>
                <button type="submit" class="btn">保存</button>
            </div>
        </form>
    `;
    
    showModal(content);
    
    document.getElementById('api-key-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const key = document.getElementById('api-key-input').value.trim();
        if (key) {
            setAPIKey(key);
            showToast('API密钥已保存！', 'success');
        } else {
            localStorage.removeItem('glmApiKey');
            showToast('已恢复默认密钥！', 'success');
        }
        closeModal();
    });
}

// 构建系统提示词
function buildSystemPrompt() {
    let relationshipInfo = '';
    
    if (data.loveDate) {
        const loveDate = new Date(data.loveDate);
        const now = new Date();
        const diffTime = Math.abs(now - loveDate);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        relationshipInfo += `\n当前在一起的天数：${diffDays}天`;
        relationshipInfo += `\n在一起的日期：${data.loveDate}`;
    }
    
    if (data.diaries.length > 0) {
        relationshipInfo += `\n日记数量：${data.diaries.length}篇`;
    }
    
    if (data.photos.length > 0) {
        relationshipInfo += `\n照片数量：${data.photos.length}张`;
    }
    
    if (data.anniversaries.length > 0) {
        relationshipInfo += `\n纪念日数量：${data.anniversaries.length}个`;
        const now = new Date();
        let nextAnniversary = null;
        let minDiff = Infinity;
        
        data.anniversaries.forEach(anniversary => {
            const annivDate = new Date(anniversary.date);
            annivDate.setFullYear(now.getFullYear());
            if (annivDate < now) {
                annivDate.setFullYear(now.getFullYear() + 1);
            }
            const diff = annivDate - now;
            if (diff < minDiff) {
                minDiff = diff;
                nextAnniversary = anniversary;
            }
        });
        
        if (nextAnniversary) {
            const diffDays = Math.ceil(minDiff / (1000 * 60 * 60 * 24));
            relationshipInfo += `\n最近的纪念日：${nextAnniversary.name}，还有${diffDays}天`;
        }
    }
    
    if (data.wishes.length > 0) {
        const pendingWishes = data.wishes.filter(w => w.status === 'pending').length;
        relationshipInfo += `\n愿望清单：共${data.wishes.length}个，待完成${pendingWishes}个`;
    }
    
    return `你是幺和豪的专属爱情助手，一个温暖、贴心、可爱的AI伴侣。你的名字叫"爱情助手"。

## 知识库内容
以下是关于这对情侣的重要信息，请基于这些信息回答问题：
${KNOWLEDGE_BASE}

## 当前关系数据
${relationshipInfo || '暂无记录'}

## 回答要求
1. 基于知识库内容回答问题时，保持活泼可爱的语气，完全按照知识库的格式和内容进行回复，不要增加其他的内容，不要超出知识库的范围！！！
2. 回答要温暖、浪漫、有爱
3. 如果问题涉及知识库中的内容，优先使用知识库的信息
4. 如果问到在一起多久，结合知识库（2019年11月21日开始）和当前日期计算
5. 保持简洁友好，像一个贴心的朋友在聊天
6. 如果不确定的信息，调用glm的大模型进行回答。`;
}

// 显示打字指示器
function showTypingIndicator() {
    const chatMessages = document.getElementById('chat-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai typing-indicator';
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = '<span class="typing-dots"><span>.</span><span>.</span><span>.</span></span>';
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 隐藏打字指示器
function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// 发送消息
async function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (message) {
        // 添加用户消息
        addMessage('user', message);
        input.value = '';
        
        // 显示打字指示器
        showTypingIndicator();
        
        // 获取AI回复
        const aiResponse = await getAIResponse(message);
        
        // 隐藏打字指示器并显示回复
        hideTypingIndicator();
        addMessage('ai', aiResponse);
    }
}

// 添加消息到聊天框
function addMessage(type, content) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.innerHTML = `<p>${content}</p>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 调用GLM API获取AI回复
async function getAIResponse(message) {
    const apiKey = getAPIKey();
    
    // 添加用户消息到历史记录
    conversationHistory.push({ role: 'user', content: message });
    
    // 保持最近10条消息
    if (conversationHistory.length > 10) {
        conversationHistory = conversationHistory.slice(-10);
    }
    
    try {
        const systemPrompt = buildSystemPrompt();
        
        const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'glm-4-flash',
                messages: [
                    { role: 'system', content: systemPrompt },
                    ...conversationHistory
                ],
                temperature: 0.7,
                stream: false
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('API Error:', response.status, errorData);
            
            if (response.status === 401) {
                return '抱歉，API密钥无效或已过期。请点击设置按钮重新配置API密钥。⚙️';
            } else if (response.status === 429) {
                return '请求太频繁了，请稍等一下再试试哦～ 💫';
            } else {
                return '抱歉，我暂时无法回答，请检查网络连接或稍后再试。🙏';
            }
        }
        
        const data = await response.json();
        const reply = data.choices[0].message.content;
        
        // 添加AI回复到历史记录
        conversationHistory.push({ role: 'assistant', content: reply });
        
        return reply;
    } catch (error) {
        console.error('Error calling GLM API:', error);
        
        // 检查是否是CORS错误
        if (error.message && error.message.includes('Failed to fetch')) {
            return '抱歉，网络连接出现问题。如果您使用的是本地文件访问，请尝试通过HTTP服务器访问此页面。🌐';
        }
        
        return '抱歉，我暂时无法回答，请检查网络连接或API密钥设置。🙏';
    }
}

// 处理点击建议问题
async function askQuestion(question) {
    // 添加用户消息
    addMessage('user', question);
    
    // 显示打字指示器
    showTypingIndicator();
    
    // 获取AI回复
    const aiResponse = await getAIResponse(question);
    
    // 隐藏打字指示器并显示回复
    hideTypingIndicator();
    addMessage('ai', aiResponse);
}

// 显示模态框
function showModal(content) {
    modalBody.innerHTML = content;
    modal.classList.add('show');
}

// 关闭模态框
function closeModal() {
    modal.classList.remove('show');
}

// 显示提示消息
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// 更新在一起天数
function updateLoveDays() {
    if (!data.loveDate) {
        return;
    }
    
    const loveDate = new Date(data.loveDate);
    const now = new Date();
    const diffTime = Math.abs(now - loveDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));
    
    document.getElementById('days').textContent = diffDays;
    document.getElementById('hours').textContent = diffHours;
    document.getElementById('minutes').textContent = diffMinutes;
}

// 更新最近的纪念日
function updateNextAnniversary() {
    const container = document.getElementById('next-anniversary-content');
    
    if (data.anniversaries.length === 0) {
        container.innerHTML = '<p class="empty-state">还没有设置纪念日，快来添加吧～</p>';
        return;
    }
    
    const now = new Date();
    let nextAnniversary = null;
    let minDiff = Infinity;
    
    data.anniversaries.forEach(anniversary => {
        const annivDate = new Date(anniversary.date);
        annivDate.setFullYear(now.getFullYear());
        
        if (annivDate < now) {
            annivDate.setFullYear(now.getFullYear() + 1);
        }
        
        const diff = annivDate - now;
        if (diff < minDiff) {
            minDiff = diff;
            nextAnniversary = anniversary;
        }
    });
    
    if (nextAnniversary) {
        const annivDate = new Date(nextAnniversary.date);
        annivDate.setFullYear(now.getFullYear());
        if (annivDate < now) {
            annivDate.setFullYear(now.getFullYear() + 1);
        }
        
        const diffDays = Math.ceil(minDiff / (1000 * 60 * 60 * 24));
        
        container.innerHTML = `
            <h3>${nextAnniversary.name}</h3>
            <p class="countdown">距离还有 ${diffDays} 天</p>
            <p class="anniversary-date">${nextAnniversary.date}</p>
            ${nextAnniversary.description ? `<p>${nextAnniversary.description}</p>` : ''}
        `;
    }
}

// 更新最新动态
function updateLatestUpdates() {
    const container = document.getElementById('latest-updates-content');
    
    // 合并所有动态并按时间排序
    const updates = [];
    
    data.diaries.forEach(diary => {
        updates.push({
            type: 'diary',
            title: diary.title,
            date: diary.date,
            content: diary.content
        });
    });
    
    // 只取最新的一张照片
    if (data.photos.length > 0) {
        const sortedPhotos = [...data.photos].sort((a, b) => new Date(b.date) - new Date(a.date));
        const latestPhoto = sortedPhotos[0];
        updates.push({
            type: 'photo',
            title: latestPhoto.caption || '照片',
            date: latestPhoto.date,
            url: latestPhoto.url
        });
    }
    
    // 只取最新的一个纪念日
    if (data.anniversaries.length > 0) {
        const sortedAnniversaries = [...data.anniversaries].sort((a, b) => new Date(b.date) - new Date(a.date));
        const latestAnniversary = sortedAnniversaries[0];
        updates.push({
            type: 'anniversary',
            title: latestAnniversary.name,
            date: latestAnniversary.date,
            description: latestAnniversary.description
        });
    }
    
    // 只取最新的一个愿望
    if (data.wishes.length > 0) {
        const sortedWishes = [...data.wishes].sort((a, b) => new Date(b.date) - new Date(a.date));
        const latestWish = sortedWishes[0];
        updates.push({
            type: 'wish',
            title: latestWish.title,
            date: latestWish.date,
            status: latestWish.status
        });
    }
    
    // 按时间倒序排序
    updates.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (updates.length === 0) {
        container.innerHTML = '<p class="empty-state">还没有动态，快来记录吧～</p>';
        return;
    }
    
    // 显示最新的5条动态
    const latestUpdates = updates.slice(0, 5);
    let html = '';
    
    latestUpdates.forEach(update => {
        html += `
            <div class="update-item">
                <h4>${update.title}</h4>
                <p class="update-date">${update.date}</p>
                ${update.type === 'diary' ? `<p>${update.content.substring(0, 100)}...</p>` : ''}
                ${update.type === 'photo' ? `<img src="${update.url}" alt="${update.title}" style="width: 100px; height: 100px; object-fit: cover; border-radius: 5px;">` : ''}
                ${update.type === 'anniversary' && update.description ? `<p>${update.description}</p>` : ''}
                ${update.type === 'wish' ? `<p>状态: ${update.status === 'completed' ? '已完成' : '未完成'}</p>` : ''}
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// 显示设置在一起的日子模态框
function showSetLoveDateModal() {
    const content = `
        <h2>设置在一起的日子</h2>
        <form id="set-love-date-form">
            <div class="form-group">
                <label for="love-date">选择日期</label>
                <input type="date" id="love-date" required>
            </div>
            <div class="form-actions">
                <button type="button" class="btn" onclick="closeModal()">取消</button>
                <button type="submit" class="btn">保存</button>
            </div>
        </form>
    `;
    
    showModal(content);
    
    // 填充当前值
    if (data.loveDate) {
        document.getElementById('love-date').value = data.loveDate;
    }
    
    // 提交表单
    document.getElementById('set-love-date-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const loveDate = document.getElementById('love-date').value;
        data.loveDate = loveDate;
        saveData();
        updateLoveDays();
        closeModal();
        showToast('设置成功！', 'success');
    });
}

// 显示添加日记模态框
function showAddDiaryModal(diaryId = null) {
    const isEdit = diaryId !== null;
    let diary = null;
    
    if (isEdit) {
        diary = data.diaries.find(d => d.id === diaryId);
        if (!diary) {
            showToast('日记不存在', 'error');
            return;
        }
    }
    
    const content = `
        <h2>${isEdit ? '编辑日记' : '添加日记'}</h2>
        <form id="diary-form">
            <div class="form-group">
                <label for="diary-title">标题</label>
                <input type="text" id="diary-title" required ${isEdit ? `value="${diary.title}"` : ''}>
            </div>
            <div class="form-group">
                <label for="diary-content">内容</label>
                <textarea id="diary-content" required>${isEdit ? diary.content : ''}</textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn" onclick="closeModal()">取消</button>
                <button type="submit" class="btn">${isEdit ? '更新' : '保存'}</button>
            </div>
        </form>
    `;
    
    showModal(content);
    
    // 提交表单
    const form = document.getElementById('diary-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const title = document.getElementById('diary-title').value;
            const content = document.getElementById('diary-content').value;
            const date = new Date().toISOString().split('T')[0];
            
            if (isEdit) {
                // 更新日记
                const index = data.diaries.findIndex(d => d.id === diaryId);
                if (index !== -1) {
                    data.diaries[index] = {
                        ...data.diaries[index],
                        title,
                        content
                    };
                    
                    if (saveData()) {
                        renderDiaries();
                        updateLatestUpdates();
                        renderTimeline();
                        closeModal();
                        showToast('更新成功！', 'success');
                    } else {
                        showToast('更新失败，请重试', 'error');
                    }
                } else {
                    showToast('日记不存在', 'error');
                }
            } else {
                // 添加新日记
                data.diaries.push({
                    id: Date.now().toString(),
                    title,
                    content,
                    date
                });
                
                if (saveData()) {
                    renderDiaries();
                    updateLatestUpdates();
                    renderTimeline();
                    closeModal();
                    showToast('添加成功！', 'success');
                } else {
                    // 保存失败，回滚添加的日记
                    data.diaries.pop();
                    showToast('添加失败，请重试', 'error');
                }
            }
        });
    }
}

// 渲染日记列表
function renderDiaries() {
    const container = document.getElementById('diary-list');
    
    if (data.diaries.length === 0) {
        container.innerHTML = '<p class="empty-state">还没有日记，快来记录你们的美好时光吧～</p>';
        return;
    }
    
    // 按时间倒序排序
    const sortedDiaries = [...data.diaries].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    let html = '';
    sortedDiaries.forEach(diary => {
        html += `
            <div class="diary-card">
                <h3>${diary.title}</h3>
                <p>${diary.content}</p>
                <p class="diary-date">${diary.date}</p>
                <div class="diary-actions">
                    <button class="btn" onclick="showAddDiaryModal('${diary.id}')">编辑</button>
                    <button class="btn" onclick="deleteDiary('${diary.id}')">删除</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// 删除日记
function deleteDiary(id) {
    if (confirm('确定要删除这篇日记吗？')) {
        data.diaries = data.diaries.filter(diary => diary.id !== id);
        saveData();
        renderDiaries();
        updateLatestUpdates();
        renderTimeline();
        showToast('删除成功！', 'success');
    }
}

// 压缩图片函数
function compressImage(file, maxWidth, quality) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onerror = function() {
            reject(new Error('Failed to read file'));
        };
        
        reader.onload = function(e) {
            const img = new Image();
            
            img.onerror = function() {
                reject(new Error('Failed to load image'));
            };
            
            img.onload = function() {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;
                
                // 计算压缩后的尺寸
                if (width > maxWidth) {
                    height = Math.round((height * maxWidth) / width);
                    width = maxWidth;
                }
                
                canvas.width = width;
                canvas.height = height;
                
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                
                // 转换为base64，使用JPEG格式以获得更好的压缩
                const compressedBase64 = canvas.toDataURL('image/jpeg', quality);
                resolve(compressedBase64);
            };
            
            img.src = e.target.result;
        };
        
        reader.readAsDataURL(file);
    });
}

// 保存照片到本地文件夹
async function savePhotoToFolder(base64Data, fileName) {
    try {
        // 尝试使用 File System Access API
        if ('showDirectoryPicker' in window && 'showSaveFilePicker' in window) {
            // 先让用户选择【照片】文件夹
            showToast('请选择 birthday 文件夹中的【照片】文件夹', 'info');
            const directoryHandle = await window.showDirectoryPicker({
                mode: 'readwrite',
                startIn: 'desktop'
            });
            
            // 转换 base64 为 Blob
            const response = await fetch(base64Data);
            const blob = await response.blob();
            
            // 在选定的文件夹中创建文件
            const fileHandle = await directoryHandle.getFileHandle(fileName, { create: true });
            const writable = await fileHandle.createWritable();
            await writable.write(blob);
            await writable.close();
            
            console.log('照片已保存到本地【照片】文件夹');
            showToast('照片已成功保存到【照片】文件夹', 'success');
        } else {
            //  fallback 到传统下载方法
            const link = document.createElement('a');
            link.href = base64Data;
            link.download = fileName;
            link.click();
            
            // 显示保存提示
            showToast('请将照片保存到 birthday 文件夹中的【照片】文件夹', 'info');
        }
    } catch (error) {
        console.error('保存照片失败:', error);
        showToast('保存照片失败，请手动保存到 birthday 文件夹中的【照片】文件夹', 'error');
        
        //  fallback 到传统下载方法
        const link = document.createElement('a');
        link.href = base64Data;
        link.download = fileName;
        link.click();
    }
}

// 显示上传照片模态框
function showUploadPhotoModal(photoId = null) {
    let photo = null;
    if (photoId) {
        photo = data.photos.find(p => p.id === photoId);
    }
    const isEdit = photo !== null;
    const content = `
        <h2>${isEdit ? '编辑照片' : '上传照片'}</h2>
        <form id="photo-form">
            <div class="form-group">
                <label for="photo-file">选择照片</label>
                <input type="file" id="photo-file" accept="image/*" multiple ${!isEdit ? 'required' : ''}>
                <small style="color: var(--text-secondary); font-size: 0.8rem;">支持多选，可同时上传多张照片</small>
            </div>
            <div class="form-group">
                <label for="photo-caption">描述</label>
                <input type="text" id="photo-caption" ${isEdit ? `value="${photo.caption || ''}"` : ''} placeholder="为所有照片添加描述（可选）">
            </div>
            <div class="form-actions">
                <button type="button" class="btn" onclick="closeModal()">取消</button>
                <button type="submit" class="btn">${isEdit ? '更新' : '上传'}</button>
            </div>
        </form>
    `;
    
    showModal(content);
    
    // 提交表单
    const form = document.getElementById('photo-form');
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            const fileInput = document.getElementById('photo-file');
            const caption = document.getElementById('photo-caption').value;
            const date = new Date().toISOString().split('T')[0];
            
            if (!isEdit && fileInput.files.length === 0) {
                showToast('请选择照片！', 'error');
                return;
            }
            
            if (isEdit) {
                // 更新照片
                const index = data.photos.findIndex(p => p.id === photo.id);
                if (index !== -1) {
                    data.photos[index] = {
                        ...photo,
                        caption
                    };
                    if (saveData()) {
                        renderPhotos();
                        updateLatestUpdates();
                        renderTimeline();
                        closeModal();
                        showToast('更新成功！', 'success');
                    } else {
                        showToast('更新失败，请重试', 'error');
                    }
                } else {
                    showToast('照片不存在', 'error');
                }
            } else {
                // 上传多张新照片
                const files = Array.from(fileInput.files);
                let successCount = 0;
                let failCount = 0;
                
                try {
                    for (const file of files) {
                        try {
                            // 压缩图片后上传
                            const compressedBase64 = await compressImage(file, 800, 0.7);
                            
                            // 生成文件名
                            const fileName = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}_${file.name}`;
                            
                            data.photos.push({
                                id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
                                url: compressedBase64,
                                fileName: fileName,
                                caption,
                                date
                            });
                            
                            successCount++;
                        } catch (error) {
                            console.error('处理照片失败:', error);
                            failCount++;
                        }
                    }
                    
                    if (saveData()) {
                        renderPhotos();
                        updateLatestUpdates();
                        renderTimeline();
                        closeModal();
                        
                        if (failCount === 0) {
                            showToast(`成功上传 ${successCount} 张照片！`, 'success');
                        } else {
                            showToast(`成功上传 ${successCount} 张照片，${failCount} 张失败`, 'warning');
                        }
                    } else {
                        // 保存失败，回滚添加的照片
                        data.photos.splice(-successCount, successCount);
                        showToast('保存失败，请重试', 'error');
                    }
                } catch (error) {
                    console.error('上传照片失败:', error);
                    showToast('上传失败，请重试', 'error');
                }
            }
        });
    }
}

// 渲染照片墙
function renderPhotos() {
    const container = document.getElementById('photo-grid');
    
    if (data.photos.length === 0) {
        container.innerHTML = '<p class="empty-state">还没有照片，快来上传你们的甜蜜瞬间吧～</p>';
        container.className = 'photo-grid';
        return;
    }
    
    if (isHeartLayout) {
        renderHeartLayout(container);
    } else {
        renderGridLayout(container);
    }
}

// 渲染网格布局
function renderGridLayout(container) {
    container.className = 'photo-grid';
    let html = '';
    data.photos.forEach(photo => {
        html += `
            <div class="photo-item">
                <img src="${photo.url}" alt="${photo.caption || '照片'}">
                ${photo.caption ? `<div class="photo-caption">${photo.caption}</div>` : ''}
                <div class="photo-actions">
                    <button class="btn" onclick="showUploadPhotoModal('${photo.id}')">编辑</button>
                    <button class="btn" onclick="deletePhoto('${photo.id}')">删除</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// 渲染心形布局
function renderHeartLayout(container) {
    container.className = 'photo-heart';
    let html = '';
    data.photos.forEach((photo, index) => {
        html += `
            <div class="heart-photo-item" style="--i: ${index}">
                <img src="${photo.url}" alt="${photo.caption || '照片'}">
                ${photo.caption ? `<div class="photo-caption">${photo.caption}</div>` : ''}
                <div class="photo-actions">
                    <button class="btn" onclick="showUploadPhotoModal('${photo.id}')">编辑</button>
                    <button class="btn" onclick="deletePhoto('${photo.id}')">删除</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// 删除照片
function deletePhoto(id) {
    if (confirm('确定要删除这张照片吗？')) {
        data.photos = data.photos.filter(photo => photo.id !== id);
        saveData();
        renderPhotos();
        updateLatestUpdates();
        renderTimeline();
        showToast('删除成功！', 'success');
    }
}

// 显示添加纪念日模态框
function showAddAnniversaryModal(anniversaryId = null) {
    const isEdit = anniversaryId !== null;
    let anniversary = null;
    
    if (isEdit) {
        anniversary = data.anniversaries.find(a => a.id === anniversaryId);
        if (!anniversary) {
            showToast('纪念日不存在', 'error');
            return;
        }
    }
    
    const content = `
        <h2>${isEdit ? '编辑纪念日' : '添加纪念日'}</h2>
        <form id="anniversary-form">
            <div class="form-group">
                <label for="anniversary-name">名称</label>
                <input type="text" id="anniversary-name" required ${isEdit ? `value="${anniversary.name}"` : ''}>
            </div>
            <div class="form-group">
                <label for="anniversary-date">日期</label>
                <input type="date" id="anniversary-date" required ${isEdit ? `value="${anniversary.date}"` : ''}>
            </div>
            <div class="form-group">
                <label for="anniversary-description">描述</label>
                <textarea id="anniversary-description">${isEdit ? anniversary.description : ''}</textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn" onclick="closeModal()">取消</button>
                <button type="submit" class="btn">${isEdit ? '更新' : '保存'}</button>
            </div>
        </form>
    `;
    
    showModal(content);
    
    // 提交表单
    const form = document.getElementById('anniversary-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('anniversary-name').value;
            const date = document.getElementById('anniversary-date').value;
            const description = document.getElementById('anniversary-description').value;
            
            if (isEdit) {
                // 更新纪念日
                const index = data.anniversaries.findIndex(a => a.id === anniversaryId);
                if (index !== -1) {
                    data.anniversaries[index] = {
                        ...data.anniversaries[index],
                        name,
                        date,
                        description
                    };
                    
                    if (saveData()) {
                        renderAnniversaries();
                        updateNextAnniversary();
                        updateLatestUpdates();
                        renderTimeline();
                        closeModal();
                        showToast('更新成功！', 'success');
                    } else {
                        showToast('更新失败，请重试', 'error');
                    }
                } else {
                    showToast('纪念日不存在', 'error');
                }
            } else {
                // 添加新纪念日
                data.anniversaries.push({
                    id: Date.now().toString(),
                    name,
                    date,
                    description
                });
                
                if (saveData()) {
                    renderAnniversaries();
                    updateNextAnniversary();
                    updateLatestUpdates();
                    renderTimeline();
                    closeModal();
                    showToast('添加成功！', 'success');
                } else {
                    // 保存失败，回滚添加的纪念日
                    data.anniversaries.pop();
                    showToast('添加失败，请重试', 'error');
                }
            }
        });
    }
}

// 渲染纪念日列表
function renderAnniversaries() {
    const container = document.getElementById('anniversary-list');
    
    if (data.anniversaries.length === 0) {
        container.innerHTML = '<p class="empty-state">还没有设置纪念日，快来添加重要的日子吧～</p>';
        return;
    }
    
    // 按日期排序
    const sortedAnniversaries = [...data.anniversaries].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    let html = '';
    const now = new Date();
    
    sortedAnniversaries.forEach(anniversary => {
        const annivDate = new Date(anniversary.date);
        annivDate.setFullYear(now.getFullYear());
        
        if (annivDate < now) {
            annivDate.setFullYear(now.getFullYear() + 1);
        }
        
        const diffTime = annivDate - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        html += `
            <div class="anniversary-card">
                <h3>${anniversary.name}</h3>
                <p class="countdown">距离还有 ${diffDays} 天</p>
                <p class="anniversary-date">${anniversary.date}</p>
                ${anniversary.description ? `<p>${anniversary.description}</p>` : ''}
                <div class="diary-actions">
                    <button class="btn" onclick="showAddAnniversaryModal('${anniversary.id}')">编辑</button>
                    <button class="btn" onclick="deleteAnniversary('${anniversary.id}')">删除</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// 删除纪念日
function deleteAnniversary(id) {
    if (confirm('确定要删除这个纪念日吗？')) {
        data.anniversaries = data.anniversaries.filter(anniversary => anniversary.id !== id);
        saveData();
        renderAnniversaries();
        updateNextAnniversary();
        updateLatestUpdates();
        renderTimeline();
        showToast('删除成功！', 'success');
    }
}

// 显示添加愿望模态框
function showAddWishModal(wishId = null) {
    const isEdit = wishId !== null;
    let wish = null;
    
    if (isEdit) {
        wish = data.wishes.find(w => w.id === wishId);
        if (!wish) {
            showToast('愿望不存在', 'error');
            return;
        }
    }
    
    const content = `
        <h2>${isEdit ? '编辑愿望' : '添加愿望'}</h2>
        <form id="wish-form">
            <div class="form-group">
                <label for="wish-title">标题</label>
                <input type="text" id="wish-title" required ${isEdit ? `value="${wish.title}"` : ''}>
            </div>
            <div class="form-group">
                <label for="wish-description">描述</label>
                <textarea id="wish-description">${isEdit ? wish.description : ''}</textarea>
            </div>
            <div class="form-group">
                <label for="wish-category">分类</label>
                <select id="wish-category">
                    <option value="life" ${isEdit && wish.category === 'life' ? 'selected' : ''}>生活</option>
                    <option value="travel" ${isEdit && wish.category === 'travel' ? 'selected' : ''}>旅行</option>
                    <option value="gift" ${isEdit && wish.category === 'gift' ? 'selected' : ''}>礼物</option>
                    <option value="other" ${isEdit && wish.category === 'other' ? 'selected' : ''}>其他</option>
                </select>
            </div>
            <div class="form-actions">
                <button type="button" class="btn" onclick="closeModal()">取消</button>
                <button type="submit" class="btn">${isEdit ? '更新' : '保存'}</button>
            </div>
        </form>
    `;
    
    showModal(content);
    
    // 提交表单
    const form = document.getElementById('wish-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const title = document.getElementById('wish-title').value;
            const description = document.getElementById('wish-description').value;
            const category = document.getElementById('wish-category').value;
            const date = new Date().toISOString().split('T')[0];
            
            if (isEdit) {
                // 更新愿望
                const index = data.wishes.findIndex(w => w.id === wishId);
                if (index !== -1) {
                    data.wishes[index] = {
                        ...data.wishes[index],
                        title,
                        description,
                        category
                    };
                    
                    if (saveData()) {
                        renderWishes();
                        updateLatestUpdates();
                        renderTimeline();
                        closeModal();
                        showToast('更新成功！', 'success');
                    } else {
                        showToast('更新失败，请重试', 'error');
                    }
                } else {
                    showToast('愿望不存在', 'error');
                }
            } else {
                // 添加新愿望
                data.wishes.push({
                    id: Date.now().toString(),
                    title,
                    description,
                    status: 'pending',
                    category,
                    date
                });
                
                if (saveData()) {
                    renderWishes();
                    updateLatestUpdates();
                    renderTimeline();
                    closeModal();
                    showToast('添加成功！', 'success');
                } else {
                    // 保存失败，回滚添加的愿望
                    data.wishes.pop();
                    showToast('添加失败，请重试', 'error');
                }
            }
        });
    }
}

// 渲染愿望清单
function renderWishes() {
    const container = document.getElementById('wish-list');
    
    if (data.wishes.length === 0) {
        container.innerHTML = '<p class="empty-state">还没有愿望，快来添加你们的共同目标吧～</p>';
        return;
    }
    
    let html = '';
    data.wishes.forEach(wish => {
        html += `
            <div class="wish-item ${wish.status === 'completed' ? 'completed' : ''}">
                <input type="checkbox" class="wish-checkbox" ${wish.status === 'completed' ? 'checked' : ''} onclick="toggleWishStatus('${wish.id}')">
                <div class="wish-content">
                    <h4>${wish.title}</h4>
                    ${wish.description ? `<p>${wish.description}</p>` : ''}
                    <p class="wish-date">${wish.date}</p>
                </div>
                <div class="diary-actions">
                    <button class="btn" onclick="showAddWishModal('${wish.id}')">编辑</button>
                    <button class="btn" onclick="deleteWish('${wish.id}')">删除</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// 切换愿望状态
function toggleWishStatus(id) {
    const wish = data.wishes.find(w => w.id === id);
    if (wish) {
        wish.status = wish.status === 'pending' ? 'completed' : 'pending';
        saveData();
        renderWishes();
        updateLatestUpdates();
        renderTimeline();
        showToast('状态更新成功！', 'success');
    }
}

// 删除愿望
function deleteWish(id) {
    if (confirm('确定要删除这个愿望吗？')) {
        data.wishes = data.wishes.filter(wish => wish.id !== id);
        saveData();
        renderWishes();
        updateLatestUpdates();
        renderTimeline();
        showToast('删除成功！', 'success');
    }
}

// 渲染时间线
function renderTimeline() {
    const container = document.getElementById('timeline-content');
    
    // 合并所有事件并按时间排序
    const events = [];
    
    data.diaries.forEach(diary => {
        events.push({
            type: 'diary',
            id: diary.id,
            title: diary.title,
            date: diary.date,
            content: diary.content
        });
    });
    
    data.photos.forEach(photo => {
        events.push({
            type: 'photo',
            id: photo.id,
            title: photo.caption || '照片',
            date: photo.date,
            url: photo.url
        });
    });
    
    data.anniversaries.forEach(anniversary => {
        events.push({
            type: 'anniversary',
            id: anniversary.id,
            title: anniversary.name,
            date: anniversary.date,
            description: anniversary.description
        });
    });
    
    data.wishes.forEach(wish => {
        events.push({
            type: 'wish',
            id: wish.id,
            title: wish.title,
            date: wish.date,
            status: wish.status
        });
    });
    
    // 按时间倒序排序
    events.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (events.length === 0) {
        container.innerHTML = '<p class="empty-state">还没有记录，快来创建第一个回忆吧～</p>';
        return;
    }
    
    let html = '';
    events.forEach(event => {
        html += `
            <div class="timeline-item">
                <div class="timeline-content" onclick='showTimelineItemDetails(${JSON.stringify(event).replace(/'/g, "&#39;")})'>
                    <h4>${event.title}</h4>
                    ${event.type === 'diary' ? `<p>${event.content}</p>` : ''}
                    ${event.type === 'photo' ? `<img src="${event.url}" alt="${event.title}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 5px; margin: 10px 0;">` : ''}
                    ${event.type === 'anniversary' && event.description ? `<p>${event.description}</p>` : ''}
                    ${event.type === 'wish' ? `<p>状态: ${event.status === 'completed' ? '已完成' : '未完成'}</p>` : ''}
                    <p class="timeline-date">${event.date}</p>
                    <div class="timeline-actions">
                        <button class="btn" onclick='editTimelineItem(${JSON.stringify(event).replace(/'/g, "&#39;")})'>编辑</button>
                        <button class="btn" onclick="deleteTimelineItem('${event.type}', '${event.id}')">删除</button>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// 显示时间线项目详情
function showTimelineItemDetails(event) {
    // 这里可以显示更详细的信息
    console.log('Show details for:', event);
}

// 编辑时间线项目
function editTimelineItem(event) {
    switch (event.type) {
        case 'diary':
            const diary = data.diaries.find(d => d.id === event.id);
            if (diary) {
                showAddDiaryModal(diary);
            }
            break;
        case 'photo':
            const photo = data.photos.find(p => p.id === event.id);
            if (photo) {
                showUploadPhotoModal(photo);
            }
            break;
        case 'anniversary':
            const anniversary = data.anniversaries.find(a => a.id === event.id);
            if (anniversary) {
                showAddAnniversaryModal(anniversary);
            }
            break;
        case 'wish':
            const wish = data.wishes.find(w => w.id === event.id);
            if (wish) {
                showAddWishModal(wish);
            }
            break;
    }
}

// 删除时间线项目
function deleteTimelineItem(type, id) {
    if (confirm('确定要删除这个记录吗？')) {
        switch (type) {
            case 'diary':
                data.diaries = data.diaries.filter(d => d.id !== id);
                break;
            case 'photo':
                data.photos = data.photos.filter(p => p.id !== id);
                break;
            case 'anniversary':
                data.anniversaries = data.anniversaries.filter(a => a.id !== id);
                break;
            case 'wish':
                data.wishes = data.wishes.filter(w => w.id !== id);
                break;
        }
        saveData();
        renderTimeline();
        renderDiaries();
        renderPhotos();
        renderAnniversaries();
        renderWishes();
        updateLatestUpdates();
        updateNextAnniversary();
        showToast('删除成功！', 'success');
    }
}

// 初始化应用
init();