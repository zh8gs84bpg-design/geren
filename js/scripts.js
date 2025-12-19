/* 科技感个人网页脚本 - 实现交互功能 */

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化AOS动画
    initAOS();
    
    // 初始化粒子背景（星空效果）
    initParticles();
    
    // 添加太空插图和样式
    addSpaceIllustrations();
    addIllustrationStyles();
    
    // 初始化导航栏
    initNavbar();
    
    // 初始化表单
    initForm();
    
    // 初始化平滑滚动
    initSmoothScroll();
});

// 初始化AOS动画
function initAOS() {
    // 配置AOS动画
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false,
        offset: 100
    });
}

// 初始化粒子背景（星空效果）
function initParticles() {
    // 检查particles.js是否已加载
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 150, // 增加粒子数量，营造星空感
                    density: {
                        enable: true,
                        value_area: 1500 // 降低密度，避免过于密集
                    }
                },
                color: {
                    value: ['#ffffff', '#36D1DC', '#5B86E5', '#FFD700'] // 多种颜色，模拟不同亮度的星星
                },
                shape: {
                    type: 'circle', // 圆形粒子，模拟星星
                    stroke: {
                        width: 0,
                        color: '#000000'
                    }
                },
                opacity: {
                    value: 0.6,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 0.5, // 缓慢闪烁效果
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 2,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1, // 缓慢变化大小
                        size_min: 0.5,
                        sync: false
                    }
                },
                line_linked: {
                    enable: false, // 移除连接线，更像星空
                    distance: 150,
                    color: '#5B86E5',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 0.5, // 极低的移动速度，营造静谧星空
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: false, // 关闭悬停效果，保持星空静谧
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push' // 点击时生成新粒子，增强交互感
                    },
                    resize: true
                },
                modes: {
                    push: {
                        particles_nb: 6 // 点击时生成6个新粒子
                    }
                }
            },
            retina_detect: true
        });
    }
}

// 添加简约卡通太空/科技插图
function addSpaceIllustrations() {
    // 创建SVG插图容器
    const container = document.createElement('div');
    container.className = 'space-illustrations';
    container.style.position = 'fixed';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '100%';
    container.style.height = '100%';
    container.style.pointerEvents = 'none';
    container.style.zIndex = '1';
    container.style.opacity = '0.1'; // 低透明度，不干扰主要内容
    
    // SVG插图：火箭
    const rocketSvg = `
        <svg class="space-illustration rocket" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style="position: absolute; top: 20%; left: 10%; width: 100px; height: 100px;">
            <path d="M100 20 L120 80 L140 100 L100 120 L60 100 L80 80 Z" fill="#36D1DC"/>
            <path d="M100 120 L100 180 L80 160 L100 140 L120 160 Z" fill="#5B86E5"/>
            <circle cx="100" cy="50" r="10" fill="#FFD700"/>
        </svg>
    `;
    
    // SVG插图：卫星
    const satelliteSvg = `
        <svg class="space-illustration satellite" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style="position: absolute; top: 30%; right: 15%; width: 80px; height: 80px;">
            <circle cx="100" cy="100" r="20" fill="#36D1DC"/>
            <rect x="80" y="80" width="40" height="40" fill="#5B86E5"/>
            <line x1="100" y1="20" x2="100" y2="60" stroke="#ffffff" stroke-width="4"/>
            <line x1="140" y1="100" x2="180" y2="100" stroke="#ffffff" stroke-width="4"/>
            <line x1="20" y1="100" x2="60" y2="100" stroke="#ffffff" stroke-width="4"/>
            <line x1="100" y1="140" x2="100" y2="180" stroke="#ffffff" stroke-width="4"/>
        </svg>
    `;
    
    // SVG插图：行星
    const planetSvg = `
        <svg class="space-illustration planet" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style="position: absolute; bottom: 20%; left: 20%; width: 120px; height: 120px;">
            <circle cx="100" cy="100" r="50" fill="#5B86E5"/>
            <circle cx="120" cy="80" r="8" fill="#36D1DC"/>
            <circle cx="80" cy="120" r="10" fill="#FFD700"/>
            <circle cx="100" cy="110" r="6" fill="#ffffff"/>
            <ellipse cx="100" cy="100" rx="50" ry="50" fill="none" stroke="#36D1DC" stroke-width="2"/>
        </svg>
    `;
    
    // 添加所有插图到容器
    container.innerHTML = rocketSvg + satelliteSvg + planetSvg;
    
    // 将容器添加到body
    document.body.appendChild(container);
}

// 添加CSS样式
function addIllustrationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        /* 太空插图动画 */
        .space-illustration {
            animation: float 20s ease-in-out infinite;
        }
        
        .space-illustration.rocket {
            animation-delay: 0s;
        }
        
        .space-illustration.satellite {
            animation-delay: 5s;
        }
        
        .space-illustration.planet {
            animation-delay: 10s;
        }
        
        @keyframes float {
            0% {
                transform: translateY(0px) rotate(0deg);
            }
            50% {
                transform: translateY(-20px) rotate(5deg);
            }
            100% {
                transform: translateY(0px) rotate(0deg);
            }
        }
        
        /* 确保插图在移动设备上自适应 */
        @media (max-width: 768px) {
            .space-illustration {
                width: 60px !important;
                height: 60px !important;
            }
        }
    `;
    
    document.head.appendChild(style);
}

// 初始化导航栏
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    // 滚动监听 - 导航栏样式变化
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // 移动端菜单切换
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        
        // 切换菜单图标
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // 点击导航链接关闭菜单
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// 初始化表单
function initForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            const submitButton = contactForm.querySelector('button[type="submit"]');
            
            // 简单的表单验证
            if (!name || !email || !message) {
                alert('请填写完整的表单信息。');
                return;
            }
            
            // 保存原始按钮文本
            const originalButtonText = submitButton.innerHTML;
            
            try {
                // 显示加载状态
                submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 发送中...';
                submitButton.disabled = true;
                
                // 发送请求到后端API
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ name, email, message }),
                });
                
                const result = await response.json();
                
                if (response.ok) {
                    alert('消息发送成功！我们会尽快与您联系。');
                    contactForm.reset();
                } else {
                    alert(result.message || '发送失败，请稍后重试。');
                }
            } catch (error) {
                console.error('Error sending message:', error);
                alert('发送失败，请稍后重试。');
            } finally {
                // 恢复按钮状态
                submitButton.innerHTML = originalButtonText;
                submitButton.disabled = false;
            }
        });
    }
}

// 初始化平滑滚动
function initSmoothScroll() {
    // 为所有锚点链接添加平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // 计算滚动位置，考虑导航栏高度
                const navbarHeight = 70;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                // 平滑滚动
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 动态添加技能进度条动画
function animateSkillProgress() {
    const skillCards = document.querySelectorAll('.skill-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 为可见的技能卡片添加动画
                const progressFills = entry.target.querySelectorAll('.progress-fill');
                progressFills.forEach(fill => {
                    const width = fill.style.width;
                    fill.style.width = '0%';
                    setTimeout(() => {
                        fill.style.width = width;
                    }, 300);
                });
                
                // 停止观察已处理的元素
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    // 观察所有技能卡片
    skillCards.forEach(card => {
        observer.observe(card);
    });
}

// 延迟初始化技能进度条动画，确保DOM已完全加载
setTimeout(animateSkillProgress, 1000);

// 添加页面加载动画
document.addEventListener('DOMContentLoaded', function() {
    // 添加页面淡入效果
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 监听窗口大小变化，重新调整粒子背景
window.addEventListener('resize', function() {
    // 延迟执行，避免频繁触发
    clearTimeout(window.resizeTimer);
    window.resizeTimer = setTimeout(function() {
        // 重新初始化粒子背景
        if (typeof particlesJS !== 'undefined') {
            particlesJS.repaint();
        }
    }, 250);
});