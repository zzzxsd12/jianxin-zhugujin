// 页面过渡动画

// 创建加载动画元素
function createLoadingOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'loading-overlay';
    overlay.innerHTML = `
        <div class="loader">
            <div class="loading-text">加载中</div>
            <div class="loadingspinner">
                <div id="square1"></div>
                <div id="square2"></div>
                <div id="square3"></div>
                <div id="square4"></div>
                <div id="square5"></div>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);
    return overlay;
}

const links = document.querySelectorAll('a[href]:not([href^="#"]):not([onclick])');

// 为每个链接添加点击事件监听器
links.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        
        // 创建并显示加载动画
        const loadingOverlay = createLoadingOverlay();
        loadingOverlay.classList.add('active');
        
        // 延迟后跳转到目标页面
        setTimeout(() => {
            window.location.href = href;
        }, 1000);
    });
});

// 页面加载时的过渡动画
window.addEventListener('load', function() {
    // 隐藏加载动画
    const loadingOverlay = document.querySelector('.loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.classList.remove('active');
        setTimeout(() => {
            if (loadingOverlay && loadingOverlay.parentNode) {
                loadingOverlay.parentNode.removeChild(loadingOverlay);
            }
        }, 500);
    }
    
    // 添加页面进入动画
    document.body.style.opacity = '0';
    document.body.style.transform = 'scale(1.05)';
    document.body.style.filter = 'blur(4px)';
    document.body.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    
    // 触发动画
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transform = 'scale(1)';
        document.body.style.filter = 'blur(0)';
    }, 10);
});