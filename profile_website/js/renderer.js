/**
 * 渲染引擎模块
 * 负责从JSON文件读取数据并渲染到页面
 */

class Renderer {
  constructor() {
    this.data = null;
  }

  /**
   * 加载数据
   * @param {string} url - JSON文件路径
   * @returns {Promise} - 加载完成的Promise
   */
  async loadData(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      this.data = await response.json();
      return this.data;
    } catch (error) {
      console.error('Error loading data:', error);
      return null;
    }
  }

  /**
   * 渲染指定类型的部分
   * @param {string} type - 部分类型
   * @param {Object} data - 渲染数据
   * @returns {string} - 渲染后的HTML
   */
  renderSection(type, data) {
    switch (type) {
      case 'personal':
        return this.renderPersonal(data);
      case 'education':
        return this.renderEducation(data);
      case 'skills':
        return this.renderSkills(data);
      case 'projects':
        return this.renderProjects(data);
      case 'social':
        return this.renderSocial(data);
      default:
        return '';
    }
  }

  /**
   * 渲染个人信息
   * @param {Object} data - 个人信息数据
   * @returns {string} - 渲染后的HTML
   */
  renderPersonal(data) {
    return `
      <div class="profile fade-in" id="home">
        <img src="assets/avatar.png" alt="${data.name}" class="profile-avatar">
        <h1 class="profile-name">${data.name}</h1>
        <p class="profile-title">${data.title}</p>
        <p class="profile-location">${data.city}</p>
        <p class="profile-bio">${this.data.bio}</p>
      </div>
    `;
  }

  /**
   * 渲染教育经历
   * @param {Array} data - 教育经历数据
   * @returns {string} - 渲染后的HTML
   */
  renderEducation(data) {
    return `
      <div class="section fade-in" id="education">
        <h2 class="section-title">教育经历</h2>
        ${data.map(item => `
          <div class="education-item">
            <div class="education-period">${item.period}</div>
            <div class="education-institution">${item.institution}</div>
            <div class="education-field">${item.field}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  /**
   * 渲染技能
   * @param {Array} data - 技能数据
   * @returns {string} - 渲染后的HTML
   */
  renderSkills(data) {
    return `
      <div class="section fade-in" id="skills">
        <h2 class="section-title">技能</h2>
        <div class="skills-container">
          ${data.map(item => `
            <div class="skill-item">
              <div class="skill-header">
                <span class="skill-name">${item.name}</span>
                <span class="skill-level">${item.level}%</span>
              </div>
              <div class="skill-bar">
                <div class="skill-progress" style="width: 0%"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /**
   * 渲染项目经历
   * @param {Array} data - 项目经历数据
   * @returns {string} - 渲染后的HTML
   */
  renderProjects(data) {
    return `
      <div class="section fade-in" id="projects">
        <h2 class="section-title">项目经历</h2>
        <div class="card-container">
          ${data.map(item => `
            <div class="project-item">
              <h3 class="project-title">${item.title}</h3>
              <p class="project-description">${item.description}</p>
              <div class="project-tech">
                ${item.technologies.split(' ').map(tech => `<span>${tech}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /**
   * 渲染社交链接
   * @param {Array} data - 社交链接数据
   * @returns {string} - 渲染后的HTML
   */
  renderSocial(data) {
    return `
      <div class="social-links">
        ${data.map(item => `
          <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="social-link">
            <span>${item.platform}</span>
          </a>
        `).join('')}
      </div>
    `;
  }

  /**
   * 渲染兴趣爱好
   * @param {Array} data - 兴趣爱好数据
   * @returns {string} - 渲染后的HTML
   */
  renderHobbies(data) {
    return `
      <div class="section fade-in">
        <h2 class="section-title">兴趣爱好</h2>
        <div class="hobbies-container">
          ${data.map(hobby => `
            <span class="hobby-tag">${hobby}</span>
          `).join('')}
        </div>
      </div>
    `;
  }

  /**
   * 渲染证书
   * @param {Array} data - 证书数据
   * @returns {string} - 渲染后的HTML
   */
  renderCertificates(data) {
    return `
      <div class="section fade-in">
        <h2 class="section-title">证书与奖项</h2>
        <div class="certificates-container">
          ${data.map(cert => `
            <div class="certificate-item">
              <h3 class="certificate-name">${cert.name}</h3>
              <div class="certificate-issuer">${cert.issuer}</div>
              <div class="certificate-year">${cert.year}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /**
   * 渲染整个页面
   * @returns {void}
   */
  renderPage() {
    if (!this.data) return;

    const mainContent = document.querySelector('main');
    if (!mainContent) return;

    // 渲染个人信息
    mainContent.insertAdjacentHTML('afterbegin', this.renderSection('personal', this.data.personal));

    // 渲染教育经历
    mainContent.insertAdjacentHTML('beforeend', this.renderSection('education', this.data.education));

    // 渲染技能
    mainContent.insertAdjacentHTML('beforeend', this.renderSection('skills', this.data.skills));

    // 渲染项目经历
    mainContent.insertAdjacentHTML('beforeend', this.renderSection('projects', this.data.projects));

    // 渲染兴趣爱好
    if (this.data.hobbies) {
      mainContent.insertAdjacentHTML('beforeend', this.renderHobbies(this.data.hobbies));
    }

    // 渲染证书
    if (this.data.certificates) {
      mainContent.insertAdjacentHTML('beforeend', this.renderCertificates(this.data.certificates));
    }

    // 渲染社交链接
    const footer = document.querySelector('footer');
    if (footer) {
      footer.insertAdjacentHTML('afterbegin', `<div id="contact">${this.renderSection('social', this.data.social)}</div>`);
    }

    // 触发动画
    this.triggerAnimations();
  }

  /**
   * 触发动画
   * @returns {void}
   */
  triggerAnimations() {
    // 技能条动画
    const skillProgresses = document.querySelectorAll('.skill-progress');
    skillProgresses.forEach((progress, index) => {
      setTimeout(() => {
        const level = this.data.skills[index].level;
        progress.style.width = `${level}%`;
      }, index * 200);
    });

    // 渐入动画
    const fadeElements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    fadeElements.forEach(element => {
      observer.observe(element);
    });
  }
}

// 导出渲染器实例
export const renderer = new Renderer();