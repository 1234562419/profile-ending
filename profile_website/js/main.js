/**
 * 主应用模块
 * 负责初始化所有模块和启动应用
 */

import { renderer } from './renderer.js';
import { Components } from './components.js';
import { Animation } from './animation.js';

class App {
  /**
   * 初始化应用
   * @returns {Promise<void>}
   */
  static async init() {
    try {
      // 加载数据
      await renderer.loadData('data/profile.json');
      
      // 初始化组件
      Components.init();
      
      // 渲染页面
      renderer.renderPage();
      
      // 图片懒加载
      this.setupLazyLoading();
      
      // 初始化动画（确保所有元素都已创建）
      setTimeout(() => {
        Animation.init();
      }, 100);
      
      console.log('应用初始化成功');
    } catch (error) {
      console.error('应用初始化失败:', error);
    }
  }

  /**
   * 设置图片懒加载
   * @returns {void}
   */
  static setupLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const image = entry.target;
            image.src = image.dataset.src;
            image.removeAttribute('data-src');
            imageObserver.unobserve(image);
          }
        });
      });
      
      lazyImages.forEach(image => {
        imageObserver.observe(image);
      });
    } else {
      // 降级方案
      lazyImages.forEach(image => {
        image.src = image.dataset.src;
        image.removeAttribute('data-src');
      });
    }
  }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', App.init);

// 导出应用类
export { App };