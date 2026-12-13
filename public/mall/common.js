// 公共头部逻辑：管理后台入口 + 登录态展示（index / shu / jindian 共用）
(function () {
  var cfg = window.SJ_CONFIG || {};

  // 管理后台入口，地址在 config.js 中配置
  var adminLink = document.getElementById('adminLink');
  if (adminLink && cfg.ADMIN_URL) {
    adminLink.href = cfg.ADMIN_URL;
  }

  // 登录态：已登录则显示昵称 + 退出，未登录保留原有"登录/注册"标记
  var box = document.getElementById('nickName');
  if (!box) return;

  var user = null;
  try {
    user = JSON.parse(localStorage.getItem('sj_user') || 'null');
  } catch (e) { /* 数据损坏时按未登录处理 */ }
  if (!user || !user.nickname) return;

  var nick = document.createElement('span');
  nick.className = 'info-text';
  nick.textContent = user.nickname; // textContent 防止昵称注入 HTML

  var logout = document.createElement('a');
  logout.className = 'info-text';
  logout.href = 'javascript:void(0)';
  logout.textContent = '退出';
  logout.addEventListener('click', function () {
    localStorage.removeItem('sj_user');
    window.location.reload();
  });

  box.textContent = '';
  box.appendChild(nick);
  box.appendChild(document.createTextNode(' / '));
  box.appendChild(logout);
})();