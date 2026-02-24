/**
 * 组件管理模块
 * 负责封装和管理页面组件
 */

class Components {
  /**
   * 创建主题切换按钮
   * @returns {HTMLElement} - 主题切换按钮元素
   */
  static createThemeToggle() {
    const toggle = document.createElement('button');
    toggle.className = 'theme-toggle';
    toggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
    toggle.setAttribute('aria-label', '切换主题');
    
    // 初始化主题
    const isDark = localStorage.getItem('theme') === 'dark';
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
    
    // 添加点击事件
    toggle.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      const isDark = document.documentElement.classList.contains('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
    
    return toggle;
  }

  /**
   * 创建导航栏
   * @returns {HTMLElement} - 导航栏元素
   */
  static createNavigation() {
    const nav = document.createElement('nav');
    nav.className = 'nav';
    
    const links = [
      { text: '首页', href: '#home' },
      { text: '教育经历', href: '#education' },
      { text: '技能', href: '#skills' },
      { text: '项目', href: '#projects' },
      { text: '联系我', href: '#contact' }
    ];
    
    links.forEach(link => {
      const anchor = document.createElement('a');
      anchor.className = 'nav-link';
      anchor.href = link.href;
      anchor.textContent = link.text;
      nav.appendChild(anchor);
    });
    
    return nav;
  }

  /**
   * 创建页脚
   * @returns {HTMLElement} - 页脚元素
   */
  static createFooter() {
    const footer = document.createElement('footer');
    footer.className = 'footer';
    
    const currentYear = new Date().getFullYear();
    footer.innerHTML = `
      <div class="container">
        <p>&copy; ${currentYear} 林泽远 (Ethan Lin). 保留所有权利。</p>
      </div>
    `;
    
    return footer;
  }

  /**
   * 创建回到顶部按钮
   * @returns {HTMLElement} - 回到顶部按钮元素
   */
  static createBackToTop() {
    const button = document.createElement('button');
    button.className = 'back-to-top';
    button.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>';
    button.setAttribute('aria-label', '回到顶部');
    
    button.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
    
    return button;
  }

  /**
   * 初始化所有组件
   * @returns {void}
   */
  static init() {
    // 添加主题切换按钮
    const themeToggle = this.createThemeToggle();
    document.body.appendChild(themeToggle);
    
    // 添加回到顶部按钮
    const backToTop = this.createBackToTop();
    document.body.appendChild(backToTop);
    
    // 添加导航栏
    const header = document.querySelector('header');
    if (header) {
      const navigation = this.createNavigation();
      header.appendChild(navigation);
    }
    
    // 添加页脚
    const footer = this.createFooter();
    document.body.appendChild(footer);
  }
}

// 导出组件类
export { Components };