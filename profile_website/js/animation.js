/**
 * 动画模块
 * 负责处理页面的动画效果和性能优化
 */

class Animation {
  /**
   * 节流函数
   * @param {Function} func - 要节流的函数
   * @param {number} delay - 延迟时间（毫秒）
   * @returns {Function} - 节流后的函数
   */
  static throttle(func, delay) {
    let timeoutId;
    let lastExecTime = 0;
    
    return function(...args) {
      const currentTime = Date.now();
      const elapsed = currentTime - lastExecTime;
      
      if (elapsed >= delay) {
        lastExecTime = currentTime;
        func.apply(this, args);
      } else {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          lastExecTime = Date.now();
          func.apply(this, args);
        }, delay - elapsed);
      }
    };
  }

  /**
   * 滚动触发动画
   * @param {string} selector - 要观察的元素选择器
   * @param {string} className - 触发动画的类名
   * @param {number} threshold - 交叉阈值
   * @returns {IntersectionObserver} - 交叉观察器实例
   */
  static setupScrollAnimations(selector = '.fade-in', className = 'visible', threshold = 0.1) {
    const elements = document.querySelectorAll(selector);
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add(className);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold });
    
    elements.forEach(element => {
      observer.observe(element);
    });
    
    return observer;
  }

  /**
   * 技能条动画
   * @param {NodeList} progressBars - 技能条元素
   * @returns {void}
   */
  static animateSkillBars(progressBars) {
    progressBars.forEach((bar, index) => {
      setTimeout(() => {
        const level = bar.getAttribute('data-level') || bar.style.width;
        bar.style.width = level;
      }, index * 200);
    });
  }

  /**
   * 平滑滚动到指定元素
   * @param {string} selector - 目标元素选择器
   * @param {number} offset - 偏移量
   * @returns {void}
   */
  static smoothScroll(selector, offset = 0) {
    const element = document.querySelector(selector);
    if (element) {
      const elementTop = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementTop - offset,
        behavior: 'smooth'
      });
    }
  }

  /**
   * 初始化所有动画
   * @returns {void}
   */
  static init() {
    // 设置滚动触发动画
    this.setupScrollAnimations();
    
    // 为导航链接添加平滑滚动
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = link.getAttribute('href');
        this.smoothScroll(target, 80);
      });
    });
    
    // 节流处理滚动事件
    const handleScroll = this.throttle(() => {
      // 回到顶部按钮显示/隐藏逻辑
      const backToTop = document.querySelector('.back-to-top');
      if (backToTop) {
        if (window.scrollY > 300) {
          backToTop.classList.add('visible');
        } else {
          backToTop.classList.remove('visible');
        }
      }
    }, 100);
    
    window.addEventListener('scroll', handleScroll);
  }
}

// 导出动画类
export { Animation };