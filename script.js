// 初始化 Lucide 图标
lucide.createIcons();

// 简单的滚动显现效果
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.8s ease-out";
    observer.observe(card);
});

// 模拟播放按钮点击
const playBtn = document.querySelector('.play-btn');
let isPlaying = false;

playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    playBtn.setAttribute('data-lucide', isPlaying ? 'pause-circle' : 'play-circle');
    lucide.createIcons(); // 重新渲染图标
});

const postInput = document.getElementById('post-input');
const submitBtn = document.getElementById('submit-post');
const feedContainer = document.getElementById('feed-container');

// 1. 初始化：从本地存储加载已发布的动态
document.addEventListener('DOMContentLoaded', loadPosts);

// 2. 发布逻辑
submitBtn.addEventListener('click', () => {
    const content = postInput.value.trim();
    if (!content) return alert("内容不能为空哦");

    const postObj = {
        id: Date.now(),
        text: content,
        time: new Date().toLocaleString() // 获取当前日期时间
    };

    savePost(postObj);
    renderPost(postObj, true); // 插入到最前面
    postInput.value = ''; // 清空输入框
});

// 保存到 LocalStorage
function savePost(post) {
    let posts = JSON.parse(localStorage.getItem('my_blog_posts') || '[]');
    posts.unshift(post); // 新发布的在前
    localStorage.setItem('my_blog_posts', JSON.stringify(posts));
}

// 加载动态
function loadPosts() {
    let posts = JSON.parse(localStorage.getItem('my_blog_posts') || '[]');
    posts.forEach(post => renderPost(post));
}

// 渲染动态到 HTML
function renderPost(post, isNew = false) {
    const postHTML = `
        <div class="post-item">
            <span class="post-time">${post.time}</span>
            <div class="post-content">${post.text}</div>
        </div>
    `;
    
    if (isNew) {
        feedContainer.insertAdjacentHTML('afterbegin', postHTML);
    } else {
        feedContainer.insertAdjacentHTML('beforeend', postHTML);
    }
}

// 实时字数统计
postInput.addEventListener('input', () => {
    document.getElementById('char-count').innerText = `${postInput.value.length}/200`;
});

// 确保页面加载完成后再执行
document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submit-post');
    const postInput = document.getElementById('post-input');

    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            console.log("按钮被点击了！"); // 用于调试
            const content = postInput.value.trim();
            // ... 剩下的发布逻辑
        });
    } else {
        console.error("未找到 ID 为 submit-post 的按钮！");
    }
});