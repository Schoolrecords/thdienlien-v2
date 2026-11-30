// ════════════════════════════════════════════════════════════════════════════
// TRẠNG THÁI LƯU DƯỚI TỪNG Ô — màn Tự đánh giá (TT57) · 30/11/2026
// Thầy Chung hỏi (ảnh khối "Các mục viết bằng lời — EduQA 4.1, 4.2, 4.5"):
// "chỗ này nếu gõ vào thì lưu ở đâu em? Thầy xem cả không thấy?" — rồi duyệt
// "Em sửa cho cả hai app luôn nhé".
//
// Vì sao: các ô văn xuôi của tcqg.js TỰ LƯU khi rời ô (onblur → tcqgLuu…), nhưng
// dấu "✓ đã lưu" chỉ nháy 2,2 giây trên THANH TIÊU ĐỀ của khối — cuộn xuống ô
// dưới là thanh tiêu đề đã trôi khỏi màn hình, người gõ không thấy gì.
//
// Cách làm (không đụng đường ghi dữ liệu):
//  · gõ vào ô                   → dưới ô: "● Chưa lưu — bấm ra ngoài ô để lưu"
//  · rời ô, nội dung khác bản gốc → "Đang lưu…" và xếp ô vào hàng chờ
//  · tcqg.js báo thành công (sự kiện 'tcqg-da-luu' phát trong nhayDaLuu)
//                               → ô đầu hàng chờ: "✓ Đã lưu lúc HH:MM" (giữ nguyên)
//  · tcqg.js báo lỗi ('tcqg-loi-luu' trong baoKhongLuu) → "✗ Chưa lưu được — …"
//  · rời ô mà nội dung y như bản gốc → bỏ dòng "Chưa lưu" (tcqg.js cũng không ghi)
// Hàng chờ đi đúng thứ tự vì tcqg.js ghi TUẦN TỰ qua xepHang().
// Chỉ theo dõi ô có onblur gọi tcqgLuu… (nội hàm, văn xuôi Mức 1/2, ghi chú,
// đánh giá chung tiêu chuẩn, các mục báo cáo) — ô khác có đường lưu riêng.
// Tệp này GIỐNG HỆT ở app mầm non và app tiểu học — sửa một bên thì chép sang bên kia.
// ════════════════════════════════════════════════════════════════════════════
(function () {
  if (window.__tcqgTrangThaiLuu) return;
  window.__tcqgTrangThaiLuu = true;

  var css = document.createElement('style');
  css.textContent =
    '.o-tt-luu{display:block;font-size:12px;line-height:1.4;margin:4px 0 0;min-height:0}' +
    '.o-tt-luu.chua{color:#8f5d14}' +
    '.o-tt-luu.dang{color:#4a4a4a}' +
    '.o-tt-luu.xong{color:var(--ok,#0f7b52);font-weight:600}' +
    '.o-tt-luu.loi{color:var(--thieu,#9b2c3a);font-weight:600}' +
    '.tt-luu-goi-y{font-size:12.5px;color:var(--chu-mo,#4a4a4a);margin:0 0 10px;padding:7px 10px;' +
    'background:var(--o-con,#f7f7f5);border:1px solid var(--vien,#e2e2df);border-radius:8px}';
  document.head.appendChild(css);

  var CHO = [];   // các ô đã rời và đang chờ tcqg.js ghi xong, theo thứ tự

  function laO(el) {
    if (!el || !el.closest || !el.closest('#mh-chuanqg')) return false;
    if (el.tagName !== 'TEXTAREA' && el.tagName !== 'INPUT') return false;
    return /tcqgLuu/.test(el.getAttribute('onblur') || '');
  }
  function dong(el) {
    var d = el.nextElementSibling;
    if (!d || !d.classList || !d.classList.contains('o-tt-luu')) {
      d = document.createElement('span');
      d.className = 'o-tt-luu';
      d.setAttribute('aria-live', 'polite');
      el.parentNode.insertBefore(d, el.nextSibling);
    }
    return d;
  }
  function dat(el, loai, chu) { var d = dong(el); d.className = 'o-tt-luu ' + loai; d.textContent = chu; }
  function gio() {
    var t = new Date();
    return ('0' + t.getHours()).slice(-2) + ':' + ('0' + t.getMinutes()).slice(-2);
  }

  document.addEventListener('focusin', function (e) {
    var el = e.target;
    if (laO(el) && el.dataset.ttGoc === undefined) el.dataset.ttGoc = el.value;
  });
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!laO(el)) return;
    if (el.dataset.ttGoc === undefined) el.dataset.ttGoc = el.defaultValue || '';
    dat(el, 'chua', '● Chưa lưu — bấm ra ngoài ô (hoặc nhấn Tab) để lưu');
  });
  // Bắt ở pha capture để chạy TRƯỚC onblur của ô (onblur gọi tcqgLuu… ngay lập tức)
  document.addEventListener('blur', function (e) {
    var el = e.target;
    if (!laO(el)) return;
    var d = el.nextElementSibling;
    var dangChua = d && d.classList && (d.classList.contains('chua') || d.classList.contains('loi'));
    if (!dangChua) return;   // không gõ gì: không có gì để báo
    if ((el.value || '').trim() === (el.dataset.ttGoc || '').trim()) { d.className = 'o-tt-luu'; d.textContent = ''; return; }
    dat(el, 'dang', 'Đang lưu…');
    CHO.push(el);
  }, true);

  document.addEventListener('tcqg-da-luu', function () {
    var el = CHO.shift();
    if (!el) return;
    el.dataset.ttGoc = el.value;
    if (document.contains(el)) dat(el, 'xong', '✓ Đã lưu lúc ' + gio());
  });
  document.addEventListener('tcqg-loi-luu', function () {
    var el = CHO.shift();
    if (el && document.contains(el)) dat(el, 'loi', '✗ Chưa lưu được — nội dung vẫn còn trong ô; bấm vào ô rồi bấm ra ngoài để thử lại');
  });
})();
