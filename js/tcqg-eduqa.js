// ============================================================
// tcqg-eduqa.js — ĐƯA MÀN BẢO ĐẢM CHẤT LƯỢNG KHỚP MỤC 1.10 HỆ THỐNG QLGD NGHỆ AN
// (qlgd.nghean.gov.vn › 1. Nghiệp vụ trường › 1.10 Bảo đảm chất lượng)
//
// 04/12/2026 thầy Chung: "ở module Bảo đảm chất lượng giờ không dùng EduQA nữa
// mà sang Hệ thống của Sở GD&ĐT, em nghiên cứu để đồng bộ" — cả tiểu học và
// mầm non. Tên tệp giữ "eduqa" cho khỏi đổi index.html, bộ gói, bài thử và
// Trợ lý; API giữ tên window.TCQG_EDUQA (bí danh mới window.TCQG_QLGD).
// Bản EduQA cũ (16/11–30/11/2026) xem git trước commit này.
//
// APP SOẠN + GIỮ BẢN GỐC, QLGD NỘP. Mỗi trường một tài khoản QLGD nên Hội đồng
// vẫn soạn chung trên app (phân công tiêu chí, từng yêu cầu), người giữ tài
// khoản bấm 📋 Chép cạnh từng ô rồi dán vào ô cùng tên trên QLGD.
//
// Đối chiếu QLGD 04/12/2026 (tài khoản TH Quảng Châu 1, nhập thử có ghi "[Nhập thử]"):
//   1.10.1 Hội đồng (HoTen · ChucVu · NhiemVu · Nhom · TieuChiPhuTrach = bảng thanh_vien_hoi_dong),
//          Số/ngày QĐ (hoi_dong_tdg), Bối cảnh a–d, Quá trình a–d (= bao_cao_tdg), Chữ viết tắt
//   1.10.2 Kho minh chứng: Thư mục (cây HO_SO_TRUONG của Sở) · Tổ/điểm trường/người · Tên ·
//          Năm học · Số, ký hiệu · Ngày ban hành · Liên kết tệp · Vị trí bản giấy
//   1.10.4 Mỗi mức tách "Yêu cầu m.n" — 71 yêu cầu, TRÙNG TỪNG CÂU với 71 nội hàm
//          của app (cùng cắt câu tại ". "; đã so độ dài 71/71). Mỗi yêu cầu: trích yếu + gắn
//          minh chứng + Đạt/Không đạt mức. Đánh giá chung tiêu chuẩn (4 ô) ở tiêu chí cuối mỗi tiêu chuẩn.
//   1.10.5 Kết luận: Khái quát + kiến nghị a, b, c; nút "Thông qua, khoá hồ sơ"
//   1.10.6 Cơ sở dữ liệu: QLGD TỰ ĐIỀN từ dữ liệu trường → app chỉ để đối chiếu (thẻ Số liệu 3 năm)
//   1.10.7 Kế hoạch cải tiến (Mẫu 2): vấn đề, 10 cột, theo dõi 2 lần, số KH, tổ chức thực hiện
//   QLGD KHÔNG có mục 2 của EduQA (mục đích, phạm vi, tập huấn, nguồn lực, chuyên gia, lịch)
//   → các ô đó ẩn; dữ liệu cũ vẫn nằm trong so_lieu_bao_cao 'tdg.*', không xoá.
//
// 🔴 MÃ MINH CHỨNG: QLGD tự cấp mã MC.a.b.cc theo thứ tự trường bấm gắn, nên mã của
//    app sẽ lệch mã trên QLGD (thầy Chung chọn 04/12/2026). Vì vậy khi chép trích yếu
//    máy BỎ mã MC của app; minh chứng cần gắn cho yêu cầu đó ghi bằng TÊN bên dưới
//    nút Chép và trong tệp Excel kho minh chứng (xuat-minh-chung-eduqa.js).
// 🔴 Máy KHÔNG viết hộ: trích yếu = đúng đoạn Hội đồng đã gõ cho yêu cầu đó.
// 🔴 Trên QLGD, ô "Đánh giá Mức n: Đạt" và nút "Thông qua" do người có thẩm quyền tự bấm.
// 🔴 Chia sẻ minh chứng: KHÔNG bật "Bất kỳ ai có đường liên kết" (dữ liệu cá nhân);
//    chia sẻ Người xem cho Gmail Hội đồng thẩm định do Sở cung cấp.
// Dấu "đã chép" lưu so_lieu_bao_cao mã dòng 'qlgd.<khoá>' (năm học, co_so_ma NULL) —
// KHÔNG cần chạy SQL; RLS bảng này: chỉ admin/BGH ghi. Dấu 'eduqa.*' cũ bỏ qua.
// ============================================================
(function () {
  'use strict';

  var NGAY_DOI_CHIEU = '04/12/2026';
  var GOC = 'https://qlgd.nghean.gov.vn/Bdcl';
  var MUC = {
    '1.10.1': { ten: '1.10.1 Hội đồng, thông tin chung', url: GOC },
    '1.10.2': { ten: '1.10.2 Kho minh chứng', url: GOC + '/KhoMinhChung' },
    '1.10.3': { ten: '1.10.3 Danh mục minh chứng', url: GOC + '/DanhMuc' },
    '1.10.4': { ten: '1.10.4 Tự đánh giá tiêu chí', url: GOC + '/TuDanhGia' },
    '1.10.5': { ten: '1.10.5 Kết quả, thông qua', url: GOC + '/KetQua' },
    '1.10.6': { ten: '1.10.6 Cơ sở dữ liệu', url: GOC + '/SoLieu' },
    '1.10.7': { ten: '1.10.7 Kế hoạch cải tiến', url: GOC + '/CaiTien' }
  };
  // Mục cũ của EduQA → mục QLGD (tcqg.js và bản mầm non còn gọi nhan('4.4') …).
  var CU = { '2': '1.10.1', '3': '1.10.6', '4.1': '1.10.1', '4.2': '1.10.1', '4.3': '1.10.2',
    '4.4': '1.10.4', '4.5': '1.10.5', '4.6': '1.10.7', '4.7': '1.10.1' };
  function maMuc(m) { return MUC[m] ? m : (CU[m] || m); }
  // Đánh giá chung tiêu chuẩn nằm ở màn tiêu chí CUỐI của tiêu chuẩn đó trên QLGD.
  var TC_CUOI = { 1: '1.4', 2: '2.3', 3: '3.5', 4: '4.3' };
  function urlTC(ma) { return MUC['1.10.4'].url + '?ma=' + encodeURIComponent(ma); }

  // Ô văn xuôi của bao_cao_tdg theo đúng nhãn QLGD: [mục QLGD, cột, nhãn]
  var O_BC = [
    ['1.10.1', 'kt_xh', 'a) Điều kiện kinh tế - xã hội địa phương'],
    ['1.10.1', 'thuan_loi', 'b) Thuận lợi'],
    ['1.10.1', 'kho_khan', 'c) Khó khăn'],
    ['1.10.1', 'dac_diem_nguoi_hoc', 'd) Đặc điểm người học'],
    ['1.10.1', 'lap_ke_hoach', 'a) Lập kế hoạch tự đánh giá'],
    ['1.10.1', 'to_chuc_thuc_hien', 'b) Tổ chức thực hiện'],
    ['1.10.1', 'kiem_tra_phan_tich', 'c) Kiểm tra, phân tích'],
    ['1.10.1', 'tong_hop_xac_nhan', 'd) Tổng hợp và xác nhận kết quả tự đánh giá'],
    ['1.10.5', 'khai_quat', '1. Khái quát mức độ đáp ứng tiêu chuẩn'],
    ['1.10.5', 'kn_so', 'a) Với Sở Giáo dục và Đào tạo'],
    ['1.10.5', 'kn_ubnd', 'b) Với Ủy ban nhân dân'],
    ['1.10.5', 'kn_khac', 'c) Với tổ chức, cá nhân liên quan (nếu có)']
  ];
  var O_DGTC = [
    ['diem_manh', '1. Điểm mạnh nổi bật'],
    ['han_che_nguyen_nhan', '2. Điểm hạn chế trọng tâm và nguyên nhân cốt lõi'],
    ['xu_huong_3_nam', '3a. Xu hướng chất lượng trong 03 năm học liên tiếp'],
    ['van_de_uu_tien', '3b. Các vấn đề trọng tâm cần ưu tiên cải tiến']
  ];
  // Ô lưu phụ (so_lieu_bao_cao 'tdg.<mã>') còn dùng trên QLGD: chỉ Chữ viết tắt (1.10.1).
  // [mục, mã, nhãn, gợi ý, đường dẫn]
  var O_KH = [
    ['1.10.1', '47_viet_tat', 'Danh mục chữ viết tắt in ở đầu báo cáo (nếu có)', 'Mỗi dòng một cụm: VIẾT TẮT = cụm từ đầy đủ (ví dụ: TĐG = Tự đánh giá)', GOC]
  ];

  function thoat(s) { return window.thoatHTML(s); }
  function co(s) { return !!(s && String(s).trim()); }
  function laQT() {
    var u = window.NGUOI_DUNG;
    return !!u && ['admin', 'ban_giam_hieu'].indexOf(u.vai_tro) >= 0;
  }
  // Danh sách hồ sơ đang quản lý (bản mầm non đọc hàm danh sách hồ sơ riêng).
  function dsHoSo() { return (window.dsHoSoVaMCC ? window.dsHoSoVaMCC() : window.HO_SO) || []; }   // bản tiểu học — kèm minh chứng cụ thể
  function banGhi(ma) { return (window.HS_BAN_GHI && window.HS_BAN_GHI[ma]) || {}; }

  // ── Trích yếu một yêu cầu: đúng đoạn Hội đồng đã gõ, BỎ mã MC của app ──
  var RE_MA = /MC\.\d\.\d\.\d{2}/g;
  function boMa(s) {
    return String(s || '')
      .replace(/\s*[(\[]\s*(?:MC\.\d\.\d\.\d{2}\s*[,;]?\s*)+[)\]]/g, '')   // (MC.1.1.01, MC.1.1.02)
      .replace(/\s*(?:minh chứng|MC)\s*:?\s*(?=MC\.)/gi, ' ')
      .replace(RE_MA, '')
      .replace(/\(\s*[,;]?\s*\)/g, '')
      .replace(/(\s*[,;]\s*){2,}/g, ', ')
      .replace(/[ \t]+([,.;:])/g, '$1')
      .replace(/[ \t]{2,}/g, ' ')
      .replace(/[ \t]+$/gm, '')
      .trim();
  }
  function noiHamCua(d, ma, muc) { return (d && d.noiHam && d.noiHam[ma + '|' + muc]) || []; }
  function chuGoc(d, ma, muc, stt) {
    var n = noiHamCua(d, ma, muc)[stt - 1];
    var h = n && d.htNh[n.id];
    return h && co(h.hien_trang) ? h.hien_trang.trim() : '';
  }
  function trichYeu(d, ma, muc, stt) { return boMa(chuGoc(d, ma, muc, stt)); }
  // Minh chứng cần gắn cho một yêu cầu: mã đã gắn bằng chip + mã gõ trong chữ → tên hồ sơ.
  function mcCanGan(d, ma, muc, stt) {
    var n = noiHamCua(d, ma, muc)[stt - 1], h = n && d.htNh[n.id];
    if (!h) return [];
    var ds = (h.ma_minh_chung || []).slice();
    (String(h.hien_trang || '').match(RE_MA) || []).forEach(function (m) { if (ds.indexOf(m) < 0) ds.push(m); });
    var theoMa = {};
    dsHoSo().forEach(function (x) { if (x && x.ma && !theoMa[x.ma]) theoMa[x.ma] = x; });
    return ds.map(function (m) { return { ma: m, ten: (theoMa[m] || {}).ten || '' }; });
  }
  // Ghép cả mức (bản nháp Word, gói nội dung) — giữ nguyên mã của app.
  function moTa(d, ma, muc) {
    var dsNH = noiHamCua(d, ma, muc);
    if (dsNH.length) {
      return dsNH.map(function (n) {
        var h = d.htNh[n.id];
        if (!h || !co(h.hien_trang)) return '';
        var chu = h.hien_trang.trim();
        var them = (h.ma_minh_chung || []).filter(function (m) { return chu.indexOf(m) < 0; });
        return chu + (them.length ? ' (' + them.join(', ') + ')' : '');
      }).filter(Boolean).join('\n\n');
    }
    var t = (d.tieuChi || []).filter(function (x) { return x.code === ma; })[0];
    return t ? String((muc === 1 ? t.htM1 : t.htM2) || '').trim() : '';
  }

  // ══════════ LƯU PHỤ (so_lieu_bao_cao): ô Chữ viết tắt + dấu "đã chép" ══════════
  var PHU = { nam: null, kh: {}, dau: {}, dangTai: null, loi: false };
  function namDL() { return window.duLieuTuDanhGia ? window.duLieuTuDanhGia().namHoc : ''; }
  function taiPhu(nam) {
    // 🔴 Hỏi "đang tải" TRƯỚC (vá 18/11/2026, QC1 đơ trang): taiPhu đặt PHU.nam
    // ngay khi bắt đầu tải, nên hỏi "đã có năm này" trước thì giữa lúc tải nó trả
    // Promise.resolve() → ve() thấy dangTai còn đó lại gọi taiPhu().then(ve) →
    // vòng microtask vô tận, chiếm luồng chính nên lần tải không bao giờ xong.
    if (PHU.dangTai && PHU.nam === nam) return PHU.dangTai;
    if (PHU.nam === nam && !PHU.loi) return Promise.resolve();
    PHU.nam = nam; PHU.kh = {}; PHU.dau = {}; PHU.loi = false;
    if (!window.MAY_CHU || !nam) return Promise.resolve();
    function doc(tien) {
      return window.MAY_CHU.from('so_lieu_bao_cao').select('ma_dong,gia_tri')
        .eq('nam_hoc', nam).is('co_so_ma', null).like('ma_dong', tien + '%');
    }
    PHU.dangTai = Promise.all([doc('tdg.'), doc('qlgd.')])
      .then(function (kq) {
        PHU.dangTai = null;
        if (kq[0].error || kq[1].error) { PHU.loi = true; return; }
        (kq[0].data || []).concat(kq[1].data || []).forEach(function (x) {
          if (x.ma_dong.indexOf('tdg.') === 0) PHU.kh[x.ma_dong.slice(4)] = x.gia_tri || '';
          else PHU.dau[x.ma_dong.slice(5)] = x.gia_tri || '';
        });
      }, function () { PHU.dangTai = null; PHU.loi = true; });
    return PHU.dangTai;
  }
  // Khoá duy nhất (nam_hoc, ma_dong, co_so_ma) NULLS NOT DISTINCT → update rồi insert, không upsert.
  function ghiDong(nam, k, gt) {
    var may = window.MAY_CHU;
    if (!gt) {
      return may.from('so_lieu_bao_cao').delete().eq('nam_hoc', nam).eq('ma_dong', k).is('co_so_ma', null)
        .then(function (r) { if (r.error) throw r.error; });
    }
    var ban = { gia_tri: gt, cap_nhat_luc: new Date().toISOString(), cap_nhat_boi: window.NGUOI_DUNG ? window.NGUOI_DUNG.id : null };
    return may.from('so_lieu_bao_cao').update(ban).eq('nam_hoc', nam).eq('ma_dong', k).is('co_so_ma', null).select()
      .then(function (r) {
        if (r.error) throw r.error;
        if (r.data && r.data.length) return;
        ban.nam_hoc = nam; ban.ma_dong = k;
        return may.from('so_lieu_bao_cao').insert(ban).select().then(function (r2) {
          if (r2.error) throw r2.error;
          if (!r2.data || !r2.data.length) throw new Error('máy chủ không ghi dòng nào — kiểm tra quyền');
        });
      });
  }
  function bam(s) {   // dấu vân tay nội dung (djb2) — chỉ để biết "đã sửa sau khi chép"
    s = String(s || '').replace(/\s+/g, ' ').trim();
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  }
  function homNay() { var d = new Date(); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(); }
  function trangThai(khoa, noiDung) {
    var v = PHU.dau[khoa];
    if (!v) return 'chua';
    return v.split('|')[1] === bam(noiDung) ? 'dong' : 'lech';
  }
  function danhDau(khoa, noiDung) {
    if (!khoa || !laQT() || !window.MAY_CHU) return;
    var nam = namDL(), gt = homNay() + '|' + bam(noiDung);
    PHU.dau[khoa] = gt;
    trangTri();
    ghiDong(nam, 'qlgd.' + khoa, gt).then(function () { ve(); }, function () { /* dấu phụ, lỗi không chặn việc chép */ });
  }

  // ── Chép vào bộ nhớ tạm ──
  function chep(chu, nhan, khoa) {
    if (!co(chu)) { window.notify('Ô này chưa có nội dung để chép.'); return; }
    var xong = function () {
      window.notify('📋 Đã chép ' + (nhan || 'nội dung') + ' (' + chu.length + ' ký tự). Mở ô cùng tên trên QLGD (mục 1.10) rồi bấm Ctrl+V.');
      danhDau(khoa, chu);
    };
    var hong = function () {
      window.notify('Trình duyệt không cho chép tự động — bôi đen nội dung rồi bấm Ctrl+C.');
    };
    // Chép kiểu cũ TRƯỚC, ngay trong cú bấm: navigator.clipboard có lúc treo
    // lời hứa (thẻ không được chọn, chờ cấp quyền) mà không báo gì (thử 16/11/2026).
    var o = document.createElement('textarea');
    o.value = chu; o.setAttribute('readonly', '');
    o.style.position = 'fixed'; o.style.left = '-9999px';
    document.body.appendChild(o); o.select();
    var duoc = false;
    try { duoc = document.execCommand('copy'); } catch (e) { duoc = false; }
    document.body.removeChild(o);
    if (duoc) { xong(); return; }
    if (navigator.clipboard && window.isSecureContext) {
      var daBao = false;
      var mot = function (f) { return function () { if (!daBao) { daBao = true; f(); } }; };
      navigator.clipboard.writeText(chu).then(mot(xong), mot(hong));
      setTimeout(mot(hong), 2000);
    } else hong();
  }

  // Trích yếu đang có của một yêu cầu: ô đang mở (kể cả chữ chưa rời ô) hoặc dữ liệu đã lưu.
  function trichYeuTuNut(nut, ma, muc, stt) {
    var o = nut && nut.closest && nut.closest('.nh-o'), t = o && o.querySelector('textarea');
    if (t) return boMa(t.value);
    return window.duLieuTuDanhGia ? trichYeu(window.duLieuTuDanhGia(), ma, muc, stt) : '';
  }
  window.tcqgChepYeuCau = function (ma, muc, stt, nut) {
    chep(trichYeuTuNut(nut, ma, muc, stt), 'trích yếu tiêu chí ' + ma + ' — Yêu cầu ' + muc + '.' + stt, 'yc.' + ma + '.' + muc + '.' + stt);
  };
  // Tương thích chỗ gọi cũ (bản mầm non chưa đổi): chép cả mức = các trích yếu nối nhau.
  window.tcqgChepMoTa = function (ma, muc) {
    if (!window.duLieuTuDanhGia) return;
    var d = window.duLieuTuDanhGia();
    var chu = noiHamCua(d, ma, muc).map(function (n, i) { return trichYeu(d, ma, muc, i + 1); }).filter(Boolean).join('\n\n');
    chep(chu, 'các trích yếu tiêu chí ' + ma + ' Mức ' + muc, null);
  };

  // Nút "📋 Chép" cạnh từng ô văn xuôi: chép đúng chữ đang có trong ô
  // (kể cả chữ vừa gõ chưa rời ô) — ủy nhiệm vì các khối vẽ lại nhiều lần.
  document.addEventListener('click', function (e) {
    var nut = e.target.closest && e.target.closest('[data-chep-o]');
    if (!nut) return;
    e.preventDefault();
    var o = nut.closest('.hs-o');
    var vao = o && o.querySelector('textarea,input');
    chep(vao ? vao.value : '', '"' + nut.getAttribute('data-chep-o') + '"', nut.getAttribute('data-eduqa-khoa'));
  });

  // ── Gắn trạng thái lên các nút Chép đang hiện (vẽ lại nhiều lần nên quét lại) ──
  function noiDungCuaNut(nut) {
    var k = nut.getAttribute('data-eduqa-khoa') || '';
    if (k.indexOf('yc.') === 0) {
      var p = k.split('.');   // yc.<tc a>.<tc b>.<mức>.<stt>
      return trichYeuTuNut(nut, p[1] + '.' + p[2], +p[3], +p[4]);
    }
    var o = nut.closest('.hs-o'), vao = o && o.querySelector('textarea,input');
    return vao ? vao.value : '';
  }
  function trangTri() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-eduqa-khoa]'), function (nut) {
      var k = nut.getAttribute('data-eduqa-khoa'), tt = trangThai(k, noiDungCuaNut(nut));
      var v = PHU.dau[k] ? PHU.dau[k].split('|')[0] : '';
      // 🔴 CHỈ ghi khi khác (vá 16/11/2026): gán textContent dù trùng chữ vẫn tạo
      // childList mutation → MutationObserver gọi lại trangTri sau 120 ms → lặp
      // vô tận, trang báo "Không phản hồi" (QC1).
      nut.classList.toggle('da-chep', tt === 'dong');
      nut.classList.toggle('lech', tt === 'lech');
      var tieuDe = tt === 'dong' ? 'Đã chép sang QLGD ngày ' + v + ' — nội dung chưa đổi.'
        : tt === 'lech' ? 'Đã sửa SAU lần chép ngày ' + v + ' — chép lại và dán đè trên QLGD cho khớp.'
        : 'Chưa chép sang QLGD.';
      if (nut.title !== tieuDe) nut.title = tieuDe;
      var nhan = nut.getAttribute('data-nhan') || nut.textContent;
      if (!nut.getAttribute('data-nhan')) nut.setAttribute('data-nhan', nhan);
      var chu = tt === 'dong' ? '✓ ' + nhan.replace(/^📋\s*/, '') : tt === 'lech' ? '⚠ ' + nhan.replace(/^📋\s*/, '') + ' lại' : nhan;
      if (nut.textContent !== chu) nut.textContent = chu;
    });
    var xbc = document.querySelector('#kd-thanh .nut-xuat-bc');
    if (xbc) xbc.title = 'Bản nháp nội bộ để hội đồng đọc, góp ý. Báo cáo nộp chính thức xuất trên QLGD (1.10 › Báo cáo Word Mẫu 1).';
  }
  var hen = null;
  function henTrangTri() { clearTimeout(hen); hen = setTimeout(trangTri, 120); }
  document.addEventListener('DOMContentLoaded', function () {
    var man = document.getElementById('mh-chuanqg');
    if (man && window.MutationObserver) new MutationObserver(henTrangTri).observe(man, { childList: true, subtree: true });
  });
  document.addEventListener('input', function (e) {   // gõ trong ô có nút Chép → cập nhật dấu ngay
    if (e.target.closest && e.target.closest('#mh-chuanqg .hs-o, #mh-chuanqg .nh-o')) henTrangTri();
  });

  window.TCQG_EDUQA = window.TCQG_QLGD = {
    HE_THONG: 'QLGD', MUC: MUC, O_BC: O_BC, O_DGTC: O_DGTC, O_KH: O_KH,
    nutChep: function (nhan, khoa) {
      return ' <button type="button" class="nut-chep-eduqa" data-chep-o="' + thoat(nhan) + '"' +
        (khoa ? ' data-eduqa-khoa="' + thoat(khoa) + '"' : '') +
        ' title="Chép nội dung ô này để dán vào QLGD">📋 Chép</button>';
    },
    // Nút chép một yêu cầu (tcqg.js vẽ ở từng nội hàm) + dòng "gắn trên QLGD".
    nutYeuCau: function (ma, muc, stt) {
      return ' <button type="button" class="nut-chep-eduqa" data-eduqa-khoa="yc.' + ma + '.' + muc + '.' + stt + '"' +
        ' onclick="tcqgChepYeuCau(\'' + ma + '\',' + muc + ',' + stt + ',this)"' +
        ' title="Chép trích yếu (đã bỏ mã minh chứng của app) để dán vào ô Yêu cầu ' + muc + '.' + stt + ' trên QLGD">📋 Chép</button>';
    },
    ganQLGD: function (ma, muc, stt) {
      if (!window.duLieuTuDanhGia) return '';
      var ds = mcCanGan(window.duLieuTuDanhGia(), ma, muc, stt);
      return ds.length ? '<div class="nh-qlgd">Trên QLGD bấm <b>+ minh chứng</b> và gắn: ' +
        ds.map(function (x) { return thoat(x.ten || x.ma); }).join('; ') + '</div>' : '';
    },
    nhan: function (muc) {
      var m = MUC[maMuc(muc)];
      return m ? '<a class="nhan-eduqa" href="' + m.url + '" target="_blank" rel="noopener" ' +
        'title="Mở mục này trên Hệ thống QLGD của Sở">QLGD ' + maMuc(muc) + '</a>' : '';
    },
    moTa: function (ma, muc) { return window.duLieuTuDanhGia ? moTa(window.duLieuTuDanhGia(), ma, muc) : ''; },
    trichYeu: function (ma, muc, stt) { return window.duLieuTuDanhGia ? trichYeu(window.duLieuTuDanhGia(), ma, muc, stt) : ''; },
    ve: ve
  };

  // Chấm mà chưa có căn cứ (25/11/2026) — dùng cho bảng và cho Trợ lý.
  function canhBaoCham(d) {
    var coMC2 = {}, r = { chuaMoTa: [], m2ChuaMC: [] };
    dsHoSo().forEach(function (h) {
      if (h && h.laCon && +h.muc === 2) (h.tc || []).forEach(function (x) { coMC2[x] = 1; });
    });
    (d.tieuChi || []).forEach(function (t) {
      if (t.daCham && !co(moTa(d, t.code, 1))) r.chuaMoTa.push(t.code);
      if (window.CO_BANG_MCC && t.self >= 2 && !coMC2[t.code]) r.m2ChuaMC.push(t.code);
    });
    return r;
  }

  // ══════════ DỮ LIỆU PHỤ: Hội đồng, Kế hoạch cải tiến (Mẫu 2) ══════════
  function taiPhuQLGD(nam) {
    var may = window.MAY_CHU;
    function lay(q) { return Promise.resolve(q).then(function (r) { return !r || r.error ? null : (r.data || null); }, function () { return null; }); }
    if (!may) return Promise.resolve({});
    return Promise.all([
      lay(may.from('hoi_dong_tdg').select('*').eq('nam_hoc', nam).maybeSingle()),
      lay(may.from('khct_van_de').select('*').eq('nam_hoc', nam).order('so_tt')),
      lay(may.from('ke_hoach_cai_tien').select('*').eq('nam_hoc', nam).order('so_tt')),
      lay(may.from('khct_theo_doi').select('*').eq('nam_hoc', nam)),
      lay(may.from('khct_thong_tin').select('*').eq('nam_hoc', nam).maybeSingle())
    ]).then(function (kq) {
      var hd = kq[0] && !Array.isArray(kq[0]) ? kq[0] : null;
      var tv = hd && hd.id
        ? lay(may.from('thanh_vien_hoi_dong').select('*').eq('hoi_dong_id', hd.id).order('so_tt'))
        : Promise.resolve([]);
      return tv.then(function (ds) {
        return { hoiDong: hd, thanhVien: ds || [], vanDe: kq[1] || [], keHoach: kq[2] || [], theoDoi: kq[3] || [],
          thongTin: kq[4] && !Array.isArray(kq[4]) ? kq[4] : null };
      });
    });
  }

  // ══════════ CỬA CHO TRỢ LÝ QUẢN TRỊ TRƯỜNG HỌC ══════════
  //   window.TCQG_EDUQA.choTroLy()          → Promise {heThong:'QLGD', namHoc, truong, o:[{muc,cho,o,khoa,noiDung,trangThai,url}],
  //                                           cham:[{tc,batBuoc,ketQua}], canhBao, minhChung:[…], soLieu}
  //   window.TCQG_EDUQA.danhDauDaChep([khoa]) → Promise {daDanhDau, boQua}
  // Chỉ gọi danhDauDaChep SAU KHI đã nhập và đọc lại khớp trên QLGD.
  // Chỉ người giữ bút (BGH, Thư ký hội đồng) đọc được; chỉ BGH đánh dấu được (RLS so_lieu_bao_cao).
  function choTroLy() {
    if (!window.duLieuTuDanhGia) return Promise.reject(new Error('Trang chưa tải xong dữ liệu tự đánh giá.'));
    if (!(window.tcqgDuocXuat ? window.tcqgDuocXuat() : laQT())) return Promise.reject(new Error('Tài khoản đang đăng nhập không phải người giữ bút hội đồng.'));
    var d = window.duLieuTuDanhGia(), nam = d.namHoc;
    var soLieu = window.soLieu3NamDong ? window.soLieu3NamDong(nam).catch(function () { return null; }) : Promise.resolve(null);
    return Promise.all([taiPhuQLGD(nam), soLieu, taiPhu(nam)]).then(function (kq) {
      var o = lapDong(d, kq[0] || {}, PHU.kh).map(function (r) {
        return { muc: r[0], cho: r[1], o: r[2], noiDung: r[3], url: r[4], khoa: r[5],
          trangThai: !co(r[3]) ? 'trong' : r[5] ? trangThai(r[5], r[3]) : 'chua' };
      });
      var cham = (d.tieuChi || []).map(function (t) {
        return { tc: t.code, batBuoc: !!t.bb, ketQua: t.self >= 2 ? 'Đạt Mức 2' : t.self >= 1 ? 'Đạt Mức 1' : t.daCham ? 'Không đạt Mức 1' : 'Chưa chấm' };
      });
      var mc = window.__qlgdKho ? window.__qlgdKho.lapDanhSach(dsHoSo(), d).dong : [];
      return {
        heThong: 'QLGD', namHoc: nam, truong: (window.CAU_HINH || {}).TEN_TRUONG || '', o: o, cham: cham, canhBao: canhBaoCham(d),
        minhChung: mc,
        soLieu: kq[1] && kq[1].dong ? { namHoc: kq[1].ds, dong: kq[1].dong } : null
      };
    });
  }
  function danhDauDaChep(dsKhoa) {
    if (!laQT() || !window.MAY_CHU || !window.duLieuTuDanhGia) return Promise.reject(new Error('Chỉ Ban giám hiệu đánh dấu được.'));
    var nam = namDL();
    return taiPhu(nam).then(function () {
      var nd = {};
      lapDong(window.duLieuTuDanhGia(), {}, PHU.kh).forEach(function (r) { if (r[5]) nd[r[5]] = r[3]; });
      var xong = [], bo = [];
      return (dsKhoa || []).reduce(function (p, k) {
        return p.then(function () {
          if (!co(nd[k])) { bo.push(k + ' (ô trống hoặc khoá lạ)'); return; }
          var gt = homNay() + '|' + bam(nd[k]);
          return ghiDong(nam, 'qlgd.' + k, gt).then(function () { PHU.dau[k] = gt; xong.push(k); },
            function (e) { bo.push(k + ' (' + (e.message || e) + ')'); });
        });
      }, Promise.resolve()).then(function () { trangTri(); ve(); return { daDanhDau: xong, boQua: bo }; });
    });
  }
  window.TCQG_EDUQA.choTroLy = choTroLy;
  window.TCQG_EDUQA.danhDauDaChep = danhDauDaChep;

  // ══════════ BẢNG "NỘP LÊN QLGD" ══════════
  function demChep(ds) {   // ds: [[khoa, noiDung]] → {co, dong, lech}
    var r = { co: 0, dong: 0, lech: 0 };
    ds.forEach(function (x) {
      if (!co(x[1])) return;
      r.co++;
      var t = trangThai(x[0], x[1]);
      if (t === 'dong') r.dong++; else if (t === 'lech') r.lech++;
    });
    return r;
  }
  function chuChep(r) {
    if (!r.co) return '—';
    return 'đã chép ' + r.dong + '/' + r.co + (r.lech ? ' · ⚠ ' + r.lech + ' ô sửa sau khi chép' : '');
  }
  function oKhoa(d) {   // mọi ô có nút Chép, theo mục QLGD: { '1.10.1': [[khoa, nd]], … }
    var bc = d.bc || {}, m = {};
    function them(muc, k, nd) { (m[muc] = m[muc] || []).push([k, nd || '']); }
    O_BC.forEach(function (o) { them(o[0], 'bc.' + o[1], bc[o[1]]); });
    O_KH.forEach(function (o) { them(o[0], 'kh.' + o[1], PHU.kh[o[1]]); });
    (d.tieuChi || []).forEach(function (t) {
      [1, 2].forEach(function (mc) {
        noiHamCua(d, t.code, mc).forEach(function (n, i) {
          them('1.10.4', 'yc.' + t.code + '.' + mc + '.' + (i + 1), trichYeu(d, t.code, mc, i + 1));
        });
      });
    });
    [1, 2, 3, 4].forEach(function (s) {
      var r = (d.dgtc || {})[s] || {};
      O_DGTC.forEach(function (o) { them('1.10.4', 'dg.' + s + '.' + o[0], r[o[0]]); });
    });
    return m;
  }
  function laThuMuc(link) { return /\/drive\/(u\/\d+\/)?folders\//.test(String(link || '')); }
  function thongKeMinhChung() {
    var daCo = {}, ds = [];
    dsHoSo().forEach(function (h) {
      // Cùng cửa với tệp kho minh chứng (app.js laMinhChungTDG): bỏ hồ sơ Đảng/Đoàn, hồ sơ BGH chọn không dùng.
      if (!window.laMinhChungTDG(h) || !/^MC\.\d\.\d\.\d{2}$/.test(h.ma || '') || daCo[h.ma]) return;
      daCo[h.ma] = 1; ds.push(h);
    });
    var r = { tong: ds.length, link: 0, viTri: 0, dsViTri: [], thieu: [], chuaXong: 0, thuMuc: 0 };
    ds.forEach(function (h) {
      var dd = co(banGhi(h.ma).dinh_dang) || co(h.dinhDang);
      if (h.link) { r.link++; if (laThuMuc(h.link)) r.thuMuc++; }
      else if (dd) { r.viTri++; r.dsViTri.push(h.ma); } else r.thieu.push(h.ma);
      if (h.tt !== 'co') r.chuaXong++;
    });
    return r;
  }

  function ve() {
    var goc = document.getElementById('kd-eduqa');
    if (!goc || !window.duLieuTuDanhGia) return;
    // Bảng nộp chỉ cho người giữ bút (BGH + Thư ký hội đồng; mầm non: BGH) — 20/11/2026.
    if (!(window.tcqgDuocXuat ? window.tcqgDuocXuat() : laQT())) { goc.innerHTML = ''; return; }
    // Đang gõ trong khối này thì không vẽ lại (mất chữ đang gõ) — lần lưu sau vẽ.
    if (goc.contains(document.activeElement) && /TEXTAREA|INPUT/.test(document.activeElement.tagName)) return;
    var nam = namDL();
    if (PHU.nam !== nam || PHU.dangTai) { taiPhu(nam).then(function () { ve(); }); if (PHU.dangTai) return; }
    var moSub = {};
    Array.prototype.forEach.call(goc.querySelectorAll('[data-sub]'), function (x) { moSub[x.getAttribute('data-sub')] = x.classList.contains('open'); });
    var d = window.duLieuTuDanhGia();
    var bc = d.bc || {};
    var ok = oKhoa(d);
    function demBC(muc) {
      var ds = O_BC.filter(function (o) { return o[0] === muc && o[1] !== 'kn_khac'; });
      return ds.filter(function (o) { return co(bc[o[1]]); }).length + '/' + ds.length + ' ô';
    }
    var mc = thongKeMinhChung();
    var yc = 0, ycViet = 0, cham = 0;
    (d.tieuChi || []).forEach(function (t) {
      [1, 2].forEach(function (m) {
        noiHamCua(d, t.code, m).forEach(function (n, i) { yc++; if (co(chuGoc(d, t.code, m, i + 1))) ycViet++; });
      });
      if (t.daCham) cham++;
    });
    var dg = 0;
    [1, 2, 3, 4].forEach(function (s) {
      var r = (d.dgtc || {})[s] || {};
      if (O_DGTC.every(function (o) { return co(r[o[0]]); })) dg++;
    });
    var cb = canhBaoCham(d);
    var tc = (d.tieuChi || []).length || 15;
    function gopChep(ds) { return chuChep(demChep([].concat.apply([], ds.map(function (m) { return ok[m] || []; })))); }
    var hang = [
      { muc: '1.10.1', ten: '1.10.1 Hội đồng, thông tin chung', soan: 'bối cảnh, quá trình ' + demBC('1.10.1') +
          (co(PHU.kh['47_viet_tat']) ? ' · có chữ viết tắt' : ''),
        chep: gopChep(['1.10.1']), nut: [['Soạn', 'di:bc'], ['Hội đồng', 'di:qt:hd']] },
      { muc: '1.10.2', ten: '1.10.2 Kho minh chứng', soan: mc.tong + ' minh chứng' +
          (mc.thieu.length ? ' · ⚠ ' + mc.thieu.length + ' chưa có link, nơi lưu' : '') +
          (mc.thuMuc ? ' · ⚠ ' + mc.thuMuc + ' link là thư mục' : ''),
        chep: 'Khai theo tệp Excel (thư mục, năm, số, ngày, link)', nut: [['Xuất Excel', 'lam:xuatmc'], ['Kiểm link', 'mo:td']],
        thieu: mc.thieu.length + mc.thuMuc > 0 },
      { muc: '1.10.4', ten: '1.10.4 Tự đánh giá tiêu chí',
        soan: ycViet + '/' + (yc || 71) + ' yêu cầu có trích yếu · chấm ' + cham + '/' + tc + ' · đánh giá chung ' + dg + '/4' +
          (cb.chuaMoTa.length ? ' · ⚠ ' + cb.chuaMoTa.length + ' tiêu chí chấm mà chưa có trích yếu' : '') +
          (cb.m2ChuaMC.length ? ' · ⚠ ' + cb.m2ChuaMC.length + ' tiêu chí Mức 2 chưa có minh chứng Mức 2' : ''),
        thieu: cb.chuaMoTa.length + cb.m2ChuaMC.length > 0,
        chep: gopChep(['1.10.4']), nut: [['Soạn tiêu chí', 'di:tc'], ['Đánh giá chung', 'di:dg']] },
      { muc: '1.10.5', ten: '1.10.5 Kết quả, thông qua', soan: 'kết luận ' + demBC('1.10.5'), chep: gopChep(['1.10.5']), nut: [['Soạn', 'di:bc']] },
      { muc: '1.10.6', ten: '1.10.6 Cơ sở dữ liệu', soan: 'QLGD tự lấy từ dữ liệu trường — đối chiếu với Số liệu 3 năm', chep: '',
        nut: [['Đối chiếu', 'di:qt:sl3']] },
      { muc: '1.10.7', ten: '1.10.7 Kế hoạch cải tiến (Mẫu 2)', soan: 'Biểu 2 trong app', chep: 'theo tệp gói nội dung', nut: [['Soạn', 'di:qt:kh']] }
    ];
    var suaDuoc = laQT();
    function sub(id, tieuDe, than) {
      return '<div class="sub eduqa-con' + (moSub[id] ? ' open' : '') + '" data-sub="' + id + '"><div class="sub-head" role="button" ' +
        'onclick="this.parentNode.classList.toggle(\'open\')"><b>' + tieuDe + '</b><span class="sub-arrow">▶</span></div>' +
        '<div class="sub-body" style="padding:12px 14px">' + than + '</div></div>';
    }
    var khHtml = '<p class="eduqa-giai">Ô có trên QLGD mà app chưa có chỗ ghi. Lưu theo năm học ' + thoat(nam) +
      '; chỉ Ban giám hiệu sửa được. Máy tự lưu khi rời ô.</p>' +
      O_KH.map(function (o) {
        return '<div class="hs-o"><label><span class="eduqa-ma">' + o[0] + '</span> ' + thoat(o[2]) +
          ' <a class="nhan-eduqa" href="' + o[4] + '" target="_blank" rel="noopener">QLGD ' + o[0] + '</a>' +
          window.TCQG_EDUQA.nutChep(o[2], 'kh.' + o[1]) + '</label>' +
          '<textarea class="eduqa-kh" data-kh="' + o[1] + '"' + (suaDuoc ? '' : ' disabled') +
          (o[3] ? ' placeholder="' + thoat(o[3]) + '"' : '') + '>' + thoat(PHU.kh[o[1]] || '') + '</textarea></div>';
      }).join('') + '<p class="tl-bao" id="eduqa-kh-bao"></p>';

    var tdHtml = '<p class="eduqa-giai">Hội đồng thẩm định của Sở mở minh chứng bằng liên kết trên QLGD. <b>Liên kết không mở được = coi như thiếu minh chứng.</b> ' +
      'Nút "Kiểm liên kết" của QLGD mở như người ngoài, nên tệp chia sẻ hạn chế (đúng quy tắc) chỉ hiện "riêng tư".</p>' +
      '<ul class="eduqa-ds">' +
      '<li><b>' + mc.link + '/' + mc.tong + '</b> minh chứng có link Drive</li>' +
      '<li' + (mc.thuMuc ? ' class="thieu"' : '') + '><b>' + mc.thuMuc + '</b> link đang trỏ tới <b>thư mục</b>. QLGD cần liên kết tới <b>tệp</b> của từng năm học: ' +
      'mở thư mục, chọn đúng văn bản, Chia sẻ → Sao chép đường liên kết rồi dán vào ô Liên kết tệp trên QLGD (tệp Excel ghi rõ dòng nào).</li>' +
      '<li' + (mc.viTri ? ' class="thieu"' : '') + '><b>' + mc.viTri + '</b> không số hoá nhưng đã ghi vị trí lưu trữ — QLGD có ô <b>Vị trí bản giấy</b> cho trường hợp này (Phụ lục IV mục II.5).</li>' +
      '<li' + (mc.thieu.length ? ' class="thieu"' : '') + '><b>' + mc.thieu.length + '</b> thiếu cả link lẫn vị trí lưu trữ' +
      (mc.thieu.length ? ': ' + mc.thieu.slice(0, 40).join(', ') + (mc.thieu.length > 40 ? '…' : '') +
        ' — sửa hồ sơ (bút chì ✏️) → ô Link Drive hoặc ô Vị trí lưu trữ' : '') + '</li>' +
      (mc.chuaXong ? '<li><b>' + mc.chuaXong + '</b> minh chứng kho hồ sơ còn ghi “chưa có / đang cập nhật”</li>' : '') + '</ul>' +
      '<p class="eduqa-giai"><b>Chia sẻ cho Hội đồng thẩm định:</b> chủ cây thư mục Drive của trường mở thư mục gốc hồ sơ → Chia sẻ → thêm Gmail ' +
      'Sở cung cấp với quyền <b>Người xem</b>, bỏ tích “Thông báo”. 🔴 Không bật “Bất kỳ ai có đường liên kết”: hồ sơ có dữ liệu cá nhân của học sinh, giáo viên. ' +
      'Thư mục kín 🔒 trên QLGD (kỷ luật, hồ sơ học sinh, lương…) chỉ gắn bản trích hoặc bản đã che thông tin cá nhân.</p>';

    var namCuoi = parseInt(String(nam).split('-')[1], 10);
    var conNgay = namCuoi ? Math.ceil((new Date(namCuoi, 5, 15) - new Date()) / 86400000) : null;
    function nutLam(n) { return '<button type="button" class="nut-vien nho" style="margin:2px 6px 2px 0" data-eduqa="' + n[1] + '">' + n[0] + '</button>'; }
    goc.innerHTML = '<div class="eduqa-nop" style="border:2px solid var(--chinh,#1f3b7a);border-radius:12px;padding:14px 16px;margin:0 0 16px;background:var(--nen-the,#fff)">' +
      '<div style="display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;margin:0 0 6px">' +
      '<b style="font-size:17px">📤 Nộp lên QLGD của Sở — năm học ' + thoat(nam) + '</b>' +
      (conNgay === null ? '' : '<span style="font-size:13.5px' + (conNgay >= 0 && conNgay <= 30 ? ';color:#b42318;font-weight:600' : '') + '">' +
        (conNgay >= 0 ? 'Hội đồng thông qua, Hiệu trưởng phê duyệt trước 15/6 · còn ' + conNgay + ' ngày' : 'Hạn 15/6/' + namCuoi + ' đã qua') + '</span>') +
      '</div>' +
      '<p class="eduqa-giai" style="margin:0 0 10px">Mỗi dòng là một thẻ của mục <b>1.10 Bảo đảm chất lượng</b> trên Hệ thống QLGD Nghệ An (qlgd.nghean.gov.vn › 1. Nghiệp vụ trường). ' +
      'Hội đồng soạn trong app; người giữ tài khoản QLGD của trường bấm <b>📋 Chép</b> cạnh từng ô rồi dán vào ô cùng tên trên QLGD. ' +
      'Ở 1.10.4, mỗi nội hàm của app là đúng một <b>Yêu cầu</b> trên QLGD (cùng số thứ tự); chép trích yếu đã bỏ mã minh chứng của app vì QLGD tự cấp mã khi gắn. ' +
      '<b>⚠</b> = ô bị sửa sau lần chép, phải dán lại. Báo cáo nộp chính thức xuất trên QLGD (Báo cáo Word Mẫu 1, Mẫu 2).</p>' +
      '<div class="cuon-ngang"><table class="bang-quan-tri nho eduqa-bang"><thead><tr>' +
      '<th>Thẻ trên QLGD</th><th>Đã soạn trong app</th><th>Đã chép sang QLGD</th><th></th></tr></thead><tbody>' +
      hang.map(function (r) {
        return '<tr><td><b>' + thoat(r.ten) + '</b></td>' +
          '<td' + (r.thieu ? ' class="thieu"' : '') + '>' + thoat(r.soan || '—') + '</td>' +
          '<td' + (/⚠/.test(r.chep) ? ' class="thieu"' : '') + '>' + thoat(r.chep || '—') + '</td>' +
          '<td style="white-space:nowrap">' + r.nut.map(nutLam).join('') +
          '<a href="' + MUC[r.muc].url + '" target="_blank" rel="noopener" style="font-size:13px">Mở QLGD ↗</a></td></tr>';
      }).join('') + '</tbody></table></div>' +
      (PHU.loi ? '<div class="hs-loi hien" style="margin:8px 0">Chưa đọc được phần lưu phụ (ô chữ viết tắt, dấu đã chép) — tải lại trang.</div>' : '') +
      (cb.chuaMoTa.length || cb.m2ChuaMC.length ? '<div class="eduqa-canh-bao" style="margin:8px 0;padding:8px 12px;border:1px solid #f0b4ae;border-radius:8px;color:#8a1c12;font-size:13.5px">' +
        (cb.chuaMoTa.length ? '<div>⚠ <b>Đã chấm nhưng chưa có trích yếu:</b> ' + cb.chuaMoTa.join(', ') + '. Hội đồng viết từng yêu cầu của Mức 1, Mức 2 trước khi chép sang QLGD; ' +
          'mức chấm phải có căn cứ, không chỉ dựa vào việc đã có hồ sơ.</div>' : '') +
        (cb.m2ChuaMC.length ? '<div>⚠ <b>Chấm Mức 2 nhưng chưa gắn minh chứng Mức 2:</b> ' + cb.m2ChuaMC.join(', ') + '. Gắn ở ô sửa hồ sơ → <i>Minh chứng cụ thể trong hồ sơ này</i>, chọn Mức 2.</div>' : '') +
        '</div>' : '') +
      sub('kh', '📝 Chữ viết tắt — QLGD 1.10.1' + (co(PHU.kh['47_viet_tat']) ? ' (đã ghi)' : ''), khHtml) +
      sub('td', '🔎 Chuẩn bị cho Hội đồng thẩm định — liên kết minh chứng (' + (mc.tong - mc.thieu.length) + '/' + mc.tong + ' có link hoặc nơi lưu)', tdHtml) +
      '<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
      '<button class="nut-vien" data-eduqa="lam:goi">📦 Tải gói nội dung cho QLGD (Excel)</button>' +
      '<span style="font-size:13px;color:var(--chu-mo,#5b6575)">Bản Word dùng nội bộ: ' +
      '<a href="javascript:void 0" data-eduqa="lam:nhap">bản nháp báo cáo (đọc soát)</a> · ' +
      '<a href="javascript:void 0" data-eduqa="lam:dmmc">danh mục minh chứng</a>' +
      (suaDuoc ? ' · <a href="javascript:void 0" data-eduqa="di:qt:cn">điều kiện công nhận (Điều 16)</a>' : '') +
      '</span></div></div>';
    goc.onclick = function (e) {   // gán, không addEventListener: vẽ lại không nhân đôi
      var b = e.target.closest && e.target.closest('[data-eduqa]');
      if (!b) return;
      e.preventDefault();
      var v = b.getAttribute('data-eduqa');
      if (v.indexOf('mo:') === 0) {
        var s = goc.querySelector('[data-sub="' + v.slice(3) + '"]');
        if (s) { s.classList.add('open'); if (s.scrollIntoView) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      } else if (v.indexOf('di:') === 0) { if (window.tcqgDi) window.tcqgDi(v.slice(3)); }
      else if (v === 'lam:xuatmc') { if (window.xuatMinhChungEduQA) window.xuatMinhChungEduQA(); }
      else if (v === 'lam:goi') { if (window.tcqgXuatGoiEduQA) window.tcqgXuatGoiEduQA(); }
      else if (v === 'lam:nhap') { if (window.xuatBaoCaoTuDanhGia) window.xuatBaoCaoTuDanhGia(); }
      else if (v === 'lam:dmmc') { if (window.xuatMinhChungTheoTieuChuan) window.xuatMinhChungTheoTieuChuan(); }
    };
    goc.onchange = function (e) {   // gán, không addEventListener: vẽ lại không nhân đôi lệnh lưu
      var o = e.target;
      if (!o.classList || !o.classList.contains('eduqa-kh')) return;
      var k = o.getAttribute('data-kh'), gt = o.value.trim(), n = namDL();
      ghiDong(n, 'tdg.' + k, gt).then(function () {
        if (gt) PHU.kh[k] = gt; else delete PHU.kh[k];
        var b = document.getElementById('eduqa-kh-bao'); if (b) b.textContent = '✓ Đã lưu';
        henTrangTri();
      }, function (er) { window.notify('Không lưu được: ' + (er.message || er) + ' Nội dung vẫn còn trong ô.'); });
    };
    trangTri();
  }

  // ══════════ GÓI NỘI DUNG (Excel) ══════════
  // Trang 1: mỗi ô QLGD một dòng theo đúng thứ tự các thẻ 1.10.1 → 1.10.7. Trang 2: Hội đồng
  // (đúng 5 cột của QLGD). Trang 3: số liệu 03 năm để ĐỐI CHIẾU với 1.10.6 (QLGD tự điền).
  function khongDau(s) {
    return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function ngayVN(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || ''));
    return m ? m[3] + '/' + m[2] + '/' + m[1] : (s || '');
  }
  function lapDong(d, phu, kh) {
    var bc = d.bc || {}, ds = [];
    phu = phu || {}; kh = kh || {};
    function them(muc, cho, o, nd, url, khoa) { ds.push([muc, cho, o, nd || '', url || MUC[muc].url, khoa || null]); }
    var hd = phu.hoiDong || {};
    them('1.10.1', 'Thông tin chung', 'Số QĐ thành lập Hội đồng', hd.so_quyet_dinh, null, null);
    them('1.10.1', 'Thông tin chung', 'Ngày quyết định', ngayVN(hd.ngay_quyet_dinh), null, null);
    O_BC.filter(function (o) { return o[0] === '1.10.1'; }).forEach(function (o, i) {
      them('1.10.1', i < 4 ? 'Bối cảnh và đặc điểm' : 'Quá trình thực hiện tự đánh giá', o[2], bc[o[1]], null, 'bc.' + o[1]);
    });
    them('1.10.1', 'Thông tin chung', 'Danh mục chữ viết tắt', kh['47_viet_tat'], null, 'kh.47_viet_tat');
    var theoStd = {};
    (d.tieuChi || []).forEach(function (t) { (theoStd[t.std] = theoStd[t.std] || []).push(t); });
    Object.keys(theoStd).sort().forEach(function (s) {
      theoStd[s].forEach(function (t) {
        var kq = t.self >= 2 ? 'Hội đồng chấm: Đạt Mức 2' : t.self >= 1 ? 'Hội đồng chấm: Đạt Mức 1'
          : t.daCham ? 'Hội đồng chấm: Không đạt Mức 1' : 'Hội đồng chưa chấm';
        [1, 2].forEach(function (m) {
          noiHamCua(d, t.code, m).forEach(function (n, i) {
            var gan = mcCanGan(d, t.code, m, i + 1).map(function (x) { return x.ten || x.ma; });
            them('1.10.4', 'Tiêu chí ' + t.code + ' — ' + t.name + (t.bb ? ' (bắt buộc)' : '') + ' · ' + kq,
              'Yêu cầu ' + m + '.' + (i + 1) + (gan.length ? ' · gắn minh chứng: ' + gan.join('; ') : ''),
              trichYeu(d, t.code, m, i + 1), urlTC(t.code), 'yc.' + t.code + '.' + m + '.' + (i + 1));
          });
        });
      });
      var r = (d.dgtc || {})[s] || {};
      O_DGTC.forEach(function (o) {
        them('1.10.4', 'Tiêu chuẩn ' + s + ' — Đánh giá chung (ở màn tiêu chí ' + TC_CUOI[s] + ')', o[1], r[o[0]], urlTC(TC_CUOI[s]), 'dg.' + s + '.' + o[0]);
      });
    });
    O_BC.filter(function (o) { return o[0] === '1.10.5'; }).forEach(function (o) { them('1.10.5', 'Kết luận', o[2], bc[o[1]], null, 'bc.' + o[1]); });
    var tt = phu.thongTin || {};
    them('1.10.7', 'Thông tin kế hoạch', 'Số kế hoạch', tt.so_ke_hoach, null, null);
    them('1.10.7', 'Thông tin kế hoạch', 'Ngày ban hành', ngayVN(tt.ngay_ban_hanh), null, null);
    (phu.vanDe || []).forEach(function (v, i) {
      var cho = 'Vấn đề ' + (i + 1) + ' — Tiêu chuẩn ' + (v.tieu_chuan || '?') + (v.tieu_chi_ma ? ', tiêu chí ' + v.tieu_chi_ma : '');
      them('1.10.7', cho, 'Hiện trạng', v.hien_trang);
      them('1.10.7', cho, 'Điểm hạn chế', v.han_che);
      them('1.10.7', cho, 'Nguyên nhân', v.nguyen_nhan);
    });
    (phu.keHoach || []).forEach(function (k, i) {
      var cho = 'Dòng kế hoạch ' + (i + 1) + (k.tieu_chi_ma ? ' — tiêu chí ' + k.tieu_chi_ma : '');
      [['ten', '(2) Nội dung cải tiến'], ['muc_tieu', '(3) Mục tiêu'], ['giai_phap', '(4) Hoạt động/giải pháp'],
        ['chi_so_ket_qua', '(5) Chỉ số đánh giá'], ['thoi_gian_thuc_hien', '(6) Thời gian'], ['nguoi_phu_trach', '(7) Phụ trách'],
        ['nguon_luc', '(8) Nguồn lực'], ['minh_chung_du_kien', '(9) Minh chứng dự kiến'], ['muc_do_thuc_hien', '(10) Mức độ thực hiện']
      ].forEach(function (c) { them('1.10.7', cho, c[1], k[c[0]]); });
    });
    (phu.theoDoi || []).forEach(function (t) {
      var cho = 'Theo dõi — ' + t.thoi_diem;
      them('1.10.7', cho, 'Nội dung theo dõi', t.noi_dung);
      them('1.10.7', cho, 'Kết quả thực hiện', t.ket_qua);
      them('1.10.7', cho, 'Điều chỉnh (nếu có)', t.dieu_chinh);
      them('1.10.7', cho, 'Người đánh giá', t.nguoi_danh_gia);
    });
    them('1.10.7', 'Tổ chức thực hiện', '1. Người đứng đầu', tt.tc_nguoi_dung_dau);
    them('1.10.7', 'Tổ chức thực hiện', '2. Hội đồng tự đánh giá', tt.tc_hoi_dong);
    them('1.10.7', 'Tổ chức thực hiện', '3. Tổ chuyên môn và bộ phận liên quan', tt.tc_to_chuyen_mon);
    them('1.10.7', 'Tổ chức thực hiện', 'Nơi nhận', tt.noi_nhan);
    return ds;
  }

  window.tcqgXuatGoiEduQA = function () {
    if (window.tcqgDuocXuat && !window.tcqgDuocXuat()) { window.notify(window.TCQG_CHU_CHAN_XUAT || 'Thầy cô không có quyền xuất.'); return; }
    if (!window.EXCEL_DEP || !window.duLieuTuDanhGia) { window.notify('Chưa tải xong, thầy cô thử lại sau ít giây.'); return; }
    var d = window.duLieuTuDanhGia();
    var nam = d.namHoc;
    var soLieu = window.soLieu3NamDong ? window.soLieu3NamDong(nam).catch(function () { return null; }) : Promise.resolve(null);
    Promise.all([taiPhuQLGD(nam), soLieu, taiPhu(nam)]).then(function (kq) {
      var phu = kq[0] || {}, sl = kq[1];
      var ds = lapDong(d, phu, PHU.kh);
      var rows = [{ o: ['Thẻ QLGD', 'Chỗ', 'Ô nhập trên QLGD', 'Nội dung (dán vào ô)', 'Đường dẫn QLGD']
        .map(function (v) { return { v: v, k: 'dauW' }; }) }];
      ds.forEach(function (r) {
        rows.push({ o: [{ v: r[0], k: 'oG' }, { v: r[1], k: 'oL' }, { v: r[2], k: 'oL' },
          { v: r[3] || '(chưa soạn)', k: 'oL' }, { v: r[4], k: 'oL' }] });
      });
      var sheets = [{ ten: 'Noi dung QLGD', cols: [10, 34, 34, 90, 40], rows: rows, in: { dongBang: 1, vuaNgang: true } }];
      var tv = phu.thanhVien || [];
      if (tv.length) {
        var r1 = [{ o: ['TT', 'Họ và tên', 'Chức vụ', 'Nhiệm vụ', 'Nhóm', 'Tiêu chí phụ trách'].map(function (v) { return { v: v, k: 'dauW' }; }) }];
        tv.forEach(function (x, i) {
          r1.push({ o: [{ v: String(i + 1), k: 'oG' }, { v: x.ho_ten || '', k: 'oL' }, { v: x.chuc_vu || '', k: 'oL' },
            { v: x.vai_tro || '', k: 'oG' }, { v: x.nhom || '', k: 'oL' }, { v: (x.tieu_chi_phu_trach || []).join(', '), k: 'oL' }] });
        });
        sheets.push({ ten: 'Hoi dong 1.10.1', cols: [6, 28, 26, 14, 16, 26], rows: r1, in: { dongBang: 1, vuaNgang: true } });
      }
      if (sl && sl.dong && sl.dong.length) {
        var r2 = [{ o: ['Nhóm', 'Số liệu'].concat(sl.ds, ['Ghi chú']).map(function (v) { return { v: v, k: 'dauW' }; }) }];
        sl.dong.forEach(function (x) {
          r2.push({ o: [{ v: x.muc, k: 'oG' }, { v: x.ten, k: 'oL' }].concat(x.v.map(function (v) { return { v: String(v == null ? '' : v), k: 'oG' }; }), [{ v: x.gc || '', k: 'oL' }]) });
        });
        sheets.push({ ten: 'Doi chieu 1.10.6', cols: [10, 60, 14, 14, 14, 30], rows: r2, in: { dongBang: 1, vuaNgang: true } });
      }
      var CH = window.CAU_HINH || {};
      var byte = window.EXCEL_DEP.tao({ sheets: sheets });
      var ten = 'NOI-DUNG-QLGD-' + khongDau(CH.TEN_TRUONG || 'Truong') + '-' + String(nam || '').replace(/\D/g, '') + '.xlsx';
      var u = URL.createObjectURL(new Blob([byte], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
      var a = document.createElement('a'); a.href = u; a.download = ten;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
      var trong = ds.filter(function (r) { return !co(r[3]); }).length;
      window.notify('✅ Đã tạo ' + ten + ' — ' + ds.length + ' ô' + (trong ? ', ' + trong + ' ô chưa soạn' : '') +
        (tv.length ? ' · trang Hội đồng: ' + tv.length + ' người' : '') +
        (sl && sl.dong ? ' · trang đối chiếu 1.10.6: ' + sl.dong.length + ' dòng' : '') + '.');
    });
  };

  // Cho kiểm thử ngoài trình duyệt
  window.__eduqaGoi = { moTa: moTa, trichYeu: trichYeu, boMa: boMa, mcCanGan: mcCanGan, lapDong: lapDong, bam: bam, PHU: PHU,
    trangThai: trangThai, thongKeMinhChung: thongKeMinhChung, NGAY_DOI_CHIEU: NGAY_DOI_CHIEU };
})();
