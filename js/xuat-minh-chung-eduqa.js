// ============================================================
// xuat-minh-chung-eduqa.js — XUẤT KHO MINH CHỨNG THEO HỆ THỐNG QLGD CỦA SỞ
// (qlgd.nghean.gov.vn › 1.10 Bảo đảm chất lượng › 1.10.2 Kho minh chứng)
//
// 04/12/2026 thầy Chung: thôi EduQA, nộp tự đánh giá trên QLGD; chọn "App xuất
// danh sách theo QLGD". Tên tệp và hàm window.xuatMinhChungEduQA giữ nguyên cho
// khỏi đổi index.html, Trợ lý, bài thử. Bản gốc ở app mầm non — sửa thì sửa cả hai.
//
// Ô khai một minh chứng trên QLGD (đọc màn thật 04/12/2026):
//   Thư mục (cây HO_SO_TRUONG/<năm|LAU_DAI>/<nhánh>/<thư mục>) · Tổ/điểm trường/người ·
//   Tên văn bản · Năm học · Số, ký hiệu · Ngày ban hành · Liên kết tệp · Vị trí bản giấy.
// QLGD tự cấp mã MC.a.b.cc khi trường gắn minh chứng vào yêu cầu, theo thứ tự bấm,
// nên mã của app KHÔNG trùng mã QLGD: tệp này ghi mã app ở cột cuối chỉ để tra lại,
// và cột "Gắn cho" nêu tiêu chí, yêu cầu nào cần gắn văn bản đó.
// Thư mục lấy theo BẢNG NỐI cố định (BANG_QLGD, máy sinh từ danh mục chuẩn — thầy Chung
// duyệt 04/12/2026 sau khi soát thấy đoán theo từ khoá xếp sai ~1/3 hồ sơ). Hồ sơ trường tự
// thêm hoặc đổi tên quá xa mẫu thì đoán theo HỘP rồi theo tên, có ghi "app đoán — soát lại".
// Số, ký hiệu và ngày ban hành: app chỉ lấy được
// khi tên hồ sơ có ghi; còn lại trường điền.
// 🔴 Link tới THƯ MỤC Drive: QLGD cần link TỆP của từng năm → tô đỏ, ghi lưu ý.
// 🔴 Không bật "Bất kỳ ai có đường liên kết" (dữ liệu cá nhân) — chia sẻ Người xem
//    cho Gmail Hội đồng thẩm định do Sở cung cấp.
// ============================================================
(function () {
  'use strict';

  var MA_HOP_LE = /^MC\.\d\.\d\.\d{2}$/;

  // Cây thư mục kho minh chứng của QLGD (bản 04/12/2026, có nhánh K, A12, D09, D10).
  var THU_MUC = ('A01_KE_HOACH A02_NGHI_QUYET A03_QUY_CHE A04_QUYET_DINH A05_TO_CHUC_NHAN_SU A06_KIEM_TRA_NOI_BO ' +
    'A07_THI_DUA_KHEN_THUONG A08_KY_LUAT A09_PHOI_HOP A10_BAO_CAO A11_KHAC A12_TIEP_CONG_DAN_PCTN ' +
    'B01_KE_HOACH_CHUYEN_MON B02_LICH_HOC_HOAT_DONG B03_THEO_DOI_CHUONG_TRINH B04_DANH_GIA_NGUOI_HOC ' +
    'B05_HOAT_DONG_GIAO_DUC B06_BOI_DUONG_GIAO_VIEN B07_DANH_GIA_GIAO_VIEN B08_BIEN_BAN B09_PHO_CAP B10_KHAC ' +
    'C01_KE_HOACH_TO C02_KE_HOACH_GIAO_DUC C03_BIEN_BAN_SINH_HOAT C04_SAN_PHAM_CHUYEN_MON C05_KHAC ' +
    'D01_HO_SO_LOP D02_CHUYEN_CAN D03_GIAO_DUC_HOA_NHAP D04_TU_VAN_HO_TRO D05_SAN_PHAM_NGUOI_HOC ' +
    'D06_KHEN_THUONG_NGUOI_HOC D07_PHOI_HOP_GIA_DINH D08_KHAC D09_TUYEN_SINH_CHUYEN_TRUONG D10_DANG_BO_HOC_BA ' +
    'E01_DAT_DAI_KHUON_VIEN E02_CONG_TRINH_PHONG_HOC E03_KIEM_KE_TAI_SAN E04_SUA_CHUA_DAU_TU E05_ANH_HIEN_TRANG ' +
    'F01_VAN_THU F02_THU_QUY F03_THIET_BI F04_THU_VIEN_HOC_LIEU F05_Y_TE F06_CNTT_DU_LIEU F07_AN_TOAN_TRUONG_HOC ' +
    'F08_BEP_AN_DINH_DUONG F09_KHAC G01_DU_TOAN_NGUON_THU G02_BANG_THANH_TOAN_LUONG G03_HOP_DONG_LAO_DONG ' +
    'G04_QUYET_TOAN G05_QUYET_DINH G06_CONG_KHAI_TAI_CHINH G07_BAO_CAO H01_HOI_DONG_TU_DANH_GIA ' +
    'H02_BAO_CAO_TU_DANH_GIA H03_KE_HOACH_CAI_TIEN H04_THEO_DOI_CAI_TIEN H05_CONG_KHAI H06_PHAN_HOI_GIAI_TRINH ' +
    'H07_KIEM_DINH_CHUAN_QG I01_NGHI_QUYET I02_QUYET_DINH I03_BIEN_BAN I04_BAO_CAO I05_XEP_LOAI J01_KE_HOACH ' +
    'J02_QUYET_DINH J03_BIEN_BAN J04_BAO_CAO K01_KE_HOACH_BAI_DAY K02_SO_CHU_NHIEM K03_SO_CONG_TAC_DOI K04_HO_SO_CA_NHAN').split(' ');
  // <BANG-QLGD> — MÁY SINH (thdienlien-v2-tailieu/quan-tri/sinh-bang-thu-muc-qlgd.py), đừng sửa tay.
  // Nguồn: danh mục tiểu học 107 + THCS riêng 14. Mỗi dòng: [mã, thư mục QLGD, cờ L=LAU_DAI K=kín T=trường cũ, tên mẫu không dấu].
  var BANG_QLGD = [
    ["MC.1.1.01", "A01_KE_HOACH", "L", "ke hoach chien luoc phat trien nha truong"],
    ["MC.1.1.02", "A01_KE_HOACH", "", "ke hoach giao duc cua nha truong theo nam hoc"],
    ["MC.3.1.01", "A01_KE_HOACH", "", "ke hoach thang tuan va cac ke hoach cong tac khac"],
    ["MC.1.2.01", "A03_QUY_CHE", "L", "quy che to chuc va hoat dong cua nha truong"],
    ["MC.1.2.02", "A03_QUY_CHE", "L", "quy che lam viec va cac quy dinh noi bo sau sap xep"],
    ["MC.1.2.03", "A03_QUY_CHE", "L", "quy che thuc hien dan chu trong hoat dong cua nha truong"],
    ["MC.3.1.02", "A03_QUY_CHE", "L", "quy che chuyen mon"],
    ["MC.1.2.04", "A03_QUY_CHE", "L", "quy che thi dua khen thuong noi bo"],
    ["MC.1.3.01", "A03_QUY_CHE", "L", "quy che quan ly su dung tai san"],
    ["MC.1.2.05", "A05_TO_CHUC_NHAN_SU", "", "quyet dinh ve to chuc nhan su"],
    ["MC.1.2.06", "A04_QUYET_DINH", "", "so do to chuc quyet dinh thanh lap to va phan cong nhiem vu"],
    ["MC.1.2.07", "A04_QUYET_DINH", "", "van ban phan cong uy quyen cho pho hieu truong phu trach phan hieu die"],
    ["MC.2.2.01", "A05_TO_CHUC_NHAN_SU", "LK", "ho so vien chuc hop dong lam viec"],
    ["MC.2.1.01", "B07_DANH_GIA_GIAO_VIEN", "", "ho so kiem tra danh gia can bo quan ly giao vien nhan su ho tro giao d"],
    ["MC.1.4.01", "A06_KIEM_TRA_NOI_BO", "", "ho so kiem tra noi bo"],
    ["MC.2.2.02", "A07_THI_DUA_KHEN_THUONG", "", "ho so thi dua phat dong dang ky giao uoc"],
    ["MC.2.2.03", "A07_THI_DUA_KHEN_THUONG", "", "ho so khen thuong ky luat giao vien nhan vien"],
    ["MC.2.2.04", "A07_THI_DUA_KHEN_THUONG", "", "ho so sang kien kinh nghiem"],
    ["MC.1.4.02", "H05_CONG_KHAI", "", "ho so cong khai theo quy dinh"],
    ["MC.4.1.01", "E01_DAT_DAI_KHUON_VIEN", "L", "ho so phap ly ve dat dai xay dung co ban"],
    ["MC.1.3.02", "F01_VAN_THU", "LT", "ho so ban giao tiep nhan ho so tai lieu cua cac truong truoc sap xep"],
    ["MC.1.3.03", "F06_CNTT_DU_LIEU", "L", "ho so ra soat chuan hoa hop nhat du lieu sau sap xep"],
    ["MC.1.1.03", "A10_BAO_CAO", "", "bao cao so ket hoc ky tong ket nam hoc"],
    ["MC.1.3.04", "A10_BAO_CAO", "", "bao cao thong ke dinh ky"],
    ["MC.1.4.03", "A10_BAO_CAO", "", "bao cao dot xuat va giai trinh"],
    ["MC.1.4.04", "A10_BAO_CAO", "", "bao cao chuyen de thuc hien quy che dan chu"],
    ["MC.3.4.01", "D10_DANG_BO_HOC_BA", "LK", "so dang bo"],
    ["MC.3.5.01", "D10_DANG_BO_HOC_BA", "K", "hoc ba hoc sinh"],
    ["MC.3.5.02", "B04_DANH_GIA_NGUOI_HOC", "", "so theo doi danh gia hoc sinh va bang tong hop ket qua danh gia giao d"],
    ["MC.3.1.03", "B03_THEO_DOI_CHUONG_TRINH", "", "so ghi dau bai"],
    ["MC.3.4.02", "D03_GIAO_DUC_HOA_NHAP", "K", "ho so giao duc doi voi hoc sinh khuyet tat"],
    ["MC.3.4.03", "D09_TUYEN_SINH_CHUYEN_TRUONG", "", "ho so tuyen sinh lop 1"],
    ["MC.3.4.04", "D09_TUYEN_SINH_CHUYEN_TRUONG", "", "ho so chuyen truong va tiep nhan hoc sinh"],
    ["MC.3.4.05", "B09_PHO_CAP", "", "ho so pho cap giao duc"],
    ["MC.3.5.04", "D06_KHEN_THUONG_NGUOI_HOC", "", "ho so khen thuong ky luat hoc sinh"],
    ["MC.1.3.05", "D02_CHUYEN_CAN", "", "so du lieu theo doi chuyen can hoc sinh"],
    ["MC.3.1.04", "B01_KE_HOACH_CHUYEN_MON", "", "ke hoach day hoc cac mon hoc va hoat dong giao duc"],
    ["MC.3.1.05", "B02_LICH_HOC_HOAT_DONG", "", "thoi khoa bieu va phan cong chuyen mon"],
    ["MC.3.1.06", "B01_KE_HOACH_CHUYEN_MON", "", "ke hoach giao duc dia phuong"],
    ["MC.3.2.01", "B08_BIEN_BAN", "", "ho so sinh hoat chuyen mon cap truong"],
    ["MC.3.2.02", "C04_SAN_PHAM_CHUYEN_MON", "", "ngan hang de kiem tra va thu vien giao an"],
    ["MC.3.1.07", "B04_DANH_GIA_NGUOI_HOC", "", "ma tran va de kiem tra dinh ky"],
    ["MC.3.5.05", "B04_DANH_GIA_NGUOI_HOC", "", "tong hop ket qua chat luong giao duc"],
    ["MC.2.2.05", "B06_BOI_DUONG_GIAO_VIEN", "", "ke hoach boi duong thuong xuyen"],
    ["MC.2.2.06", "B06_BOI_DUONG_GIAO_VIEN", "", "ho so boi duong thuong xuyen theo mo dun"],
    ["MC.3.4.06", "B05_HOAT_DONG_GIAO_DUC", "", "ke hoach phu dao va boi duong nang khieu"],
    ["MC.3.3.01", "B05_HOAT_DONG_GIAO_DUC", "", "ke hoach hoi thi trai nghiem stem"],
    ["MC.3.4.07", "D04_TU_VAN_HO_TRO", "K", "ho so tu van ho tro tam ly hoc sinh"],
    ["MC.4.2.01", "F06_CNTT_DU_LIEU", "", "ho so bao ve du lieu ca nhan va an toan so"],
    ["MC.1.2.08", "A04_QUYET_DINH", "", "quyet dinh thanh lap cac hoi dong"],
    ["MC.1.2.09", "A07_THI_DUA_KHEN_THUONG", "", "ho so hoi dong thi dua khen thuong"],
    ["MC.1.2.10", "A08_KY_LUAT", "K", "ho so hoi dong ky luat"],
    ["MC.1.2.11", "A04_QUYET_DINH", "", "ho so hoi dong tu van"],
    ["MC.1.2.12", "A02_NGHI_QUYET", "", "ho so hoi dong truong nghi quyet bien ban giam sat"],
    ["MC.1.4.05", "H01_HOI_DONG_TU_DANH_GIA", "", "ho so hoi dong tu danh gia"],
    ["MC.1.2.13", "A02_NGHI_QUYET", "L", "bien ban ban giao ho so tai lieu cua hoi dong truong cho hieu truong"],
    ["MC.1.2.14", "I01_NGHI_QUYET", "K", "nghi quyet chi bo"],
    ["MC.1.2.15", "I02_QUYET_DINH", "K", "quyet dinh cua chi bo"],
    ["MC.1.2.16", "I03_BIEN_BAN", "K", "bien ban hop chi uy chi bo"],
    ["MC.1.2.17", "I04_BAO_CAO", "K", "bao cao cua chi bo"],
    ["MC.1.2.18", "I05_XEP_LOAI", "K", "ho so danh gia xep loai dang vien"],
    ["MC.3.3.02", "J04_BAO_CAO", "", "ho so cong tac doan tncs ho chi minh"],
    ["MC.3.3.03", "K03_SO_CONG_TAC_DOI", "", "so cong tac doi"],
    ["MC.3.3.04", "J01_KE_HOACH", "", "ke hoach hoat dong doi sao nhi dong va quyet dinh to chuc"],
    ["MC.3.3.05", "J04_BAO_CAO", "", "bien ban bao cao hoat dong doi"],
    ["MC.3.3.06", "D05_SAN_PHAM_NGUOI_HOC", "", "hinh anh tu lieu hoat dong ngoai gio len lop"],
    ["MC.3.3.07", "B05_HOAT_DONG_GIAO_DUC", "", "ho so giao duc truyen thong va khuyen hoc"],
    ["MC.1.2.19", "C03_BIEN_BAN_SINH_HOAT", "", "so ghi chep hoat dong cua to chuyen mon khoi 1 2 3"],
    ["MC.1.2.20", "C03_BIEN_BAN_SINH_HOAT", "", "so ghi chep hoat dong cua to chuyen mon khoi 4 5"],
    ["MC.1.2.21", "C03_BIEN_BAN_SINH_HOAT", "", "so ghi chep hoat dong cua to ngoai ngu cong nghe nang khieu"],
    ["MC.1.2.22", "C03_BIEN_BAN_SINH_HOAT", "", "so ghi chep hoat dong cua to giao duc dac thu"],
    ["MC.3.1.08", "C01_KE_HOACH_TO", "", "ke hoach hoat dong cua to chuyen mon khoi 1 2 3"],
    ["MC.3.1.09", "C01_KE_HOACH_TO", "", "ke hoach hoat dong cua to chuyen mon khoi 4 5"],
    ["MC.3.1.10", "C01_KE_HOACH_TO", "", "ke hoach hoat dong cua to ngoai ngu cong nghe nang khieu"],
    ["MC.3.1.11", "C01_KE_HOACH_TO", "", "ke hoach hoat dong cua to giao duc dac thu"],
    ["MC.3.2.03", "K01_KE_HOACH_BAI_DAY", "", "ke hoach bai day giao an"],
    ["MC.3.4.08", "K02_SO_CHU_NHIEM", "", "so chu nhiem"],
    ["MC.1.3.06", "F01_VAN_THU", "", "so quan ly van ban den"],
    ["MC.1.3.07", "F01_VAN_THU", "", "so quan ly van ban di va ho so luu tru van ban dien tu"],
    ["MC.1.3.08", "F01_VAN_THU", "L", "danh muc ho so va bang thoi han bao quan ho so tai lieu"],
    ["MC.1.3.10", "A04_QUYET_DINH", "", "quyet dinh to trinh noi bo va ho so hoc vu"],
    ["MC.1.4.06", "A12_TIEP_CONG_DAN_PCTN", "K", "ho so tiep nhan xu ly phan anh kien nghi"],
    ["MC.1.2.23", "C03_BIEN_BAN_SINH_HOAT", "", "so ghi chep hoat dong cua bo phan van phong"],
    ["MC.1.3.11", "G04_QUYET_TOAN", "K", "ho so tai chinh ke toan chung tu so ke toan bang luong"],
    ["MC.1.3.12", "G07_BAO_CAO", "", "bao cao tai chinh quyet toan"],
    ["MC.1.4.07", "G06_CONG_KHAI_TAI_CHINH", "", "cong khai tai chinh"],
    ["MC.1.3.13", "E03_KIEM_KE_TAI_SAN", "", "ho so quan ly tai san so tai san co dinh cap phat bao duong"],
    ["MC.4.1.02", "E04_SUA_CHUA_DAU_TU", "", "ho so mua sam sua chua kiem ke thanh ly tai san"],
    ["MC.1.3.14", "E03_KIEM_KE_TAI_SAN", "L", "ho so kiem ke va hop nhat du lieu tai san sau sap xep"],
    ["MC.2.3.01", "G03_HOP_DONG_LAO_DONG", "K", "hop dong lao dong va che do chinh sach"],
    ["MC.3.4.09", "F05_Y_TE", "K", "ho so theo doi suc khoe hoc sinh"],
    ["MC.4.2.02", "F05_Y_TE", "", "ho so cong tac y te hoc duong ke hoach nhat ky phong y te"],
    ["MC.4.2.03", "F05_Y_TE", "", "ho so bao hiem y te va truyen thong phong dich"],
    ["MC.4.1.03", "F04_THU_VIEN_HOC_LIEU", "", "ho so quan ly thu vien"],
    ["MC.4.1.04", "F03_THIET_BI", "", "ho so quan ly thiet bi giao duc"],
    ["MC.4.1.05", "F06_CNTT_DU_LIEU", "", "ho so ha tang cong nghe thong tin va hoc lieu so"],
    ["MC.4.1.06", "F04_THU_VIEN_HOC_LIEU", "", "bao cao chuyen de thu vien thiet bi"],
    ["MC.4.3.01", "D07_PHOI_HOP_GIA_DINH", "", "danh sach trich ngang va quy che hoat dong ban dai dien"],
    ["MC.4.3.02", "D07_PHOI_HOP_GIA_DINH", "", "ke hoach hoat dong va bien ban ban dai dien"],
    ["MC.4.3.03", "D07_PHOI_HOP_GIA_DINH", "", "ho so kenh lien lac va phan hoi cua cha me hoc sinh"],
    ["MC.4.3.04", "A09_PHOI_HOP", "", "ho so phoi hop voi ubnd xa y te cong an va huy dong nguon luc"],
    ["MC.4.2.04", "F07_AN_TOAN_TRUONG_HOC", "", "ho so an ninh trat tu va an toan truong hoc"],
    ["MC.4.2.05", "F07_AN_TOAN_TRUONG_HOC", "", "ho so kiem tra dinh ky dieu kien an toan va xu ly su co"],
    ["MC.4.2.06", "F07_AN_TOAN_TRUONG_HOC", "", "bao cao chuyen de an ninh truong hoc an toan giao thong"],
    ["MC.1.2.26", "I03_BIEN_BAN", "K", "so theo doi sinh hoat va chat luong sinh hoat cac chi bo truc thuoc"],
    ["MC.1.2.27", "I04_BAO_CAO", "K", "bao cao tong hop cua cac chi bo truc thuoc gui dang uy"],
    ["MC.1.2.28", "I02_QUYET_DINH", "LK", "van ban dong y cua cap uy cap tren ve lap dang bo khi chua du 30 dang "],
    ["MC.3.5.02", "B04_DANH_GIA_NGUOI_HOC", "", "so theo doi va danh gia hoc sinh"],
    ["MC.3.4.03", "D09_TUYEN_SINH_CHUYEN_TRUONG", "", "ho so tuyen sinh lop 6"],
    ["MC.3.3.08", "B05_HOAT_DONG_GIAO_DUC", "", "ke hoach giao duc huong nghiep va hoat dong trai nghiem huong nghiep"],
    ["MC.4.3.05", "B05_HOAT_DONG_GIAO_DUC", "", "ho so tu van phan luong dinh huong hoc sinh sau thcs"],
    ["MC.4.3.06", "A09_PHOI_HOP", "", "ho so phoi hop co so giao duc nghe nghiep thpt va doanh nghiep"],
    ["MC.3.1.12", "B10_KHAC", "", "ho so day them hoc them"],
    ["MC.3.4.10", "B04_DANH_GIA_NGUOI_HOC", "", "ho so xet cong nhan tot nghiep trung hoc co so"],
    ["MC.3.3.04", "J01_KE_HOACH", "", "ke hoach hoat dong doi va quyet dinh to chuc"],
    ["MC.1.2.19", "C03_BIEN_BAN_SINH_HOAT", "", "so ghi chep hoat dong cua to khoa hoc tu nhien"],
    ["MC.1.2.20", "C03_BIEN_BAN_SINH_HOAT", "", "so ghi chep hoat dong cua to khoa hoc xa hoi"],
    ["MC.1.2.21", "C03_BIEN_BAN_SINH_HOAT", "", "so ghi chep hoat dong cua to chuyen mon thu ba neu truong chia them"],
    ["MC.3.1.08", "C01_KE_HOACH_TO", "", "ke hoach hoat dong cua to khoa hoc tu nhien"],
    ["MC.3.1.09", "C01_KE_HOACH_TO", "", "ke hoach hoat dong cua to khoa hoc xa hoi"],
    ["MC.3.1.10", "C01_KE_HOACH_TO", "", "ke hoach hoat dong cua to chuyen mon thu ba neu truong chia them"]
  ];
  // </BANG-QLGD>

  // Gợi ý thư mục theo tên hồ sơ (chỉ dùng khi bảng nối không có) — luật đầu tiên khớp thì lấy.
  var GOI_Y = [
    [/cải tiến chất lượng|kế hoạch cải tiến/i, 'H03_KE_HOACH_CAI_TIEN'],
    [/hội đồng tự đánh giá/i, 'H01_HOI_DONG_TU_DANH_GIA'],
    [/báo cáo tự đánh giá/i, 'H02_BAO_CAO_TU_DANH_GIA'],
    [/kiểm định|chuẩn quốc gia/i, 'H07_KIEM_DINH_CHUAN_QG'],
    [/công khai.*tài chính|tài chính.*công khai/i, 'G06_CONG_KHAI_TAI_CHINH'],
    [/công khai/i, 'H05_CONG_KHAI'],
    [/kế hoạch bài dạy|giáo án/i, 'K01_KE_HOACH_BAI_DAY'],
    [/sổ chủ nhiệm/i, 'K02_SO_CHU_NHIEM'],
    [/sổ (công tác )?đội/i, 'K03_SO_CONG_TAC_DOI'],
    [/sinh hoạt (tổ )?chuyên môn|biên bản (họp|sinh hoạt) tổ/i, 'C03_BIEN_BAN_SINH_HOAT'],
    [/kế hoạch (dạy học|giáo dục) (các |của )?(tổ|môn)|kế hoạch tổ/i, 'C02_KE_HOACH_GIAO_DUC'],
    [/tổ chuyên môn|tổ văn phòng/i, 'C01_KE_HOACH_TO'],
    [/thời khóa biểu|thời khoá biểu|lịch báo giảng|lịch học/i, 'B02_LICH_HOC_HOAT_DONG'],
    [/phổ cập|xóa mù|xoá mù/i, 'B09_PHO_CAP'],
    [/bồi dưỡng/i, 'B06_BOI_DUONG_GIAO_VIEN'],
    [/chuẩn nghề nghiệp|đánh giá (cán bộ|giáo viên)|xếp loại (viên chức|giáo viên)/i, 'B07_DANH_GIA_GIAO_VIEN'],
    [/học bạ/i, 'D10_DANG_BO_HOC_BA'],
    [/tuyển sinh|chuyển trường|chuyển đi|chuyển đến/i, 'D09_TUYEN_SINH_CHUYEN_TRUONG'],
    [/hòa nhập|hoà nhập|khuyết tật/i, 'D03_GIAO_DUC_HOA_NHAP'],
    [/tư vấn|tâm lý/i, 'D04_TU_VAN_HO_TRO'],
    [/chuyên cần|điểm danh/i, 'D02_CHUYEN_CAN'],
    [/khen thưởng học sinh|học sinh (giỏi|xuất sắc)/i, 'D06_KHEN_THUONG_NGUOI_HOC'],
    [/cha mẹ học sinh|ban đại diện|phụ huynh/i, 'D07_PHOI_HOP_GIA_DINH'],
    [/hồ sơ (lớp|nhóm)|danh sách (học sinh|trẻ)/i, 'D01_HO_SO_LOP'],
    [/đánh giá học sinh|kết quả (học tập|giáo dục)|chất lượng giáo dục|sự phát triển của trẻ|đánh giá trẻ/i, 'B04_DANH_GIA_NGUOI_HOC'],
    [/chương trình/i, 'B03_THEO_DOI_CHUONG_TRINH'],
    [/đội thiếu niên|liên đội|trải nghiệm|ngoại khóa|ngoại khoá|hoạt động giáo dục/i, 'B05_HOAT_DONG_GIAO_DUC'],
    [/tiếp công dân|tham nhũng|khiếu nại|tố cáo/i, 'A12_TIEP_CONG_DAN_PCTN'],
    [/kiểm tra nội bộ/i, 'A06_KIEM_TRA_NOI_BO'],
    [/kỷ luật/i, 'A08_KY_LUAT'],
    [/thi đua|khen thưởng|sáng kiến/i, 'A07_THI_DUA_KHEN_THUONG'],
    [/quy chế|quy định nội bộ|nội quy/i, 'A03_QUY_CHE'],
    [/nghị quyết/i, 'A02_NGHI_QUYET'],
    [/đất đai|khuôn viên|xây dựng cơ bản|quy hoạch/i, 'E01_DAT_DAI_KHUON_VIEN'],
    [/phòng học|công trình|phòng chức năng/i, 'E02_CONG_TRINH_PHONG_HOC'],
    [/kiểm kê|tài sản/i, 'E03_KIEM_KE_TAI_SAN'],
    [/sửa chữa|đầu tư/i, 'E04_SUA_CHUA_DAU_TU'],
    [/thiết bị|đồ dùng dạy học/i, 'F03_THIET_BI'],
    [/thư viện|sách giáo khoa|học liệu/i, 'F04_THU_VIEN_HOC_LIEU'],
    [/y tế|sức khỏe|sức khoẻ/i, 'F05_Y_TE'],
    [/công nghệ thông tin|chuyển đổi số|cơ sở dữ liệu|phần mềm/i, 'F06_CNTT_DU_LIEU'],
    [/an toàn|phòng cháy|an ninh|thương tích/i, 'F07_AN_TOAN_TRUONG_HOC'],
    [/bán trú|bếp|dinh dưỡng|bữa ăn|nuôi dưỡng|khẩu phần|thực phẩm/i, 'F08_BEP_AN_DINH_DUONG'],
    [/văn thư|sổ (đăng ký|theo dõi) văn bản|công văn/i, 'F01_VAN_THU'],
    [/thủ quỹ|sổ quỹ/i, 'F02_THU_QUY'],
    [/dự toán|nguồn thu/i, 'G01_DU_TOAN_NGUON_THU'],
    [/lương/i, 'G02_BANG_THANH_TOAN_LUONG'],
    [/hợp đồng/i, 'G03_HOP_DONG_LAO_DONG'],
    [/quyết toán/i, 'G04_QUYET_TOAN'],
    [/tài chính/i, 'G07_BAO_CAO'],
    [/phối hợp/i, 'A09_PHOI_HOP'],
    [/viên chức|nhân sự|tổ chức bộ máy|sơ đồ tổ chức|phân công/i, 'A05_TO_CHUC_NHAN_SU'],
    [/quyết định/i, 'A04_QUYET_DINH'],
    [/báo cáo/i, 'A10_BAO_CAO'],
    [/kế hoạch|chiến lược/i, 'A01_KE_HOACH']
  ];
  var MAC_DINH = { 1: 'A11_KHAC', 2: 'A05_TO_CHUC_NHAN_SU', 3: 'B10_KHAC', 4: 'F09_KHAC' };
  // Văn bản dùng nhiều năm → nhánh LAU_DAI của cây.
  var LAU_DAI = /chiến lược|đất đai|khuôn viên|xây dựng cơ bản|quy hoạch|hồ sơ viên chức|sơ đồ tổ chức/i;

  // ── Tra thư mục QLGD cho một hồ sơ ──
  // 1) Bảng nối: cùng mã VÀ tên còn giống tên mẫu (mã do trường tự đặt có thể trùng mã mẫu mà
  //    khác hẳn nội dung). 2) Minh chứng con theo hồ sơ cha. 3) Theo hộp (Chi bộ → I, Đội → J,
  //    tổ → C, văn thư → F01…). 4) Theo từ khoá trong tên. 5) Mặc định theo tiêu chuẩn.
  var BO_TU = { ho: 1, so: 1, cua: 1, va: 1, cac: 1, nha: 1, truong: 1, gom: 1, theo: 1, ve: 1, cho: 1, nam: 1, hoc: 1 };
  function tuCua(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
      .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(function (w) { return w && !BO_TU[w]; });
  }
  function giong(a, b) {            // hệ số Dice trên tập từ (0..1)
    var x = tuCua(a), y = tuCua(b).join(' ').split(' '), n = 0, dung = {};
    if (!x.length || !y.length) return 0;
    x.forEach(function (w) { if (!dung[w] && y.indexOf(w) >= 0) { dung[w] = 1; n++; } });
    var ux = {}, uy = {};
    x.forEach(function (w) { ux[w] = 1; }); y.forEach(function (w) { uy[w] = 1; });
    return 2 * n / (Object.keys(ux).length + Object.keys(uy).length);
  }
  var THEO_MA = null;
  function traBang(ma, ten) {
    if (!THEO_MA) {
      THEO_MA = {};
      BANG_QLGD.forEach(function (d) { (THEO_MA[d[0]] = THEO_MA[d[0]] || []).push(d); });
    }
    var tot = null, diem = 0.3;   // dưới 0,3 coi như hồ sơ khác (trường đặt trùng mã)
    (THEO_MA[ma] || []).forEach(function (d) { var g = giong(ten, d[3]); if (g >= diem) { diem = g; tot = d; } });
    return tot;
  }
  var CO_NHANH_J = null;           // QLGD mầm non không có nhánh J, K02, K03
  function theoHop(h) {
    var hop = ((window.HOP || {})[h.hop] || {}).ten || '', t = String(h.ten || '');
    if (CO_NHANH_J === null) CO_NHANH_J = !BANG_QLGD.length || BANG_QLGD.some(function (d) { return /^J/.test(d[1]); });
    if (/Chi bộ|Đảng/i.test(hop)) {
      return /nghị quyết/i.test(t) ? 'I01_NGHI_QUYET' : /quyết định/i.test(t) ? 'I02_QUYET_DINH' :
        /biên bản|sổ|sinh hoạt/i.test(t) ? 'I03_BIEN_BAN' : /xếp loại|đánh giá/i.test(t) ? 'I05_XEP_LOAI' : 'I04_BAO_CAO';
    }
    if (/Đội|Đoàn|Sao Nhi/i.test(hop)) {
      if (!CO_NHANH_J) return 'A11_KHAC';
      return /sổ công tác đội/i.test(t) ? 'K03_SO_CONG_TAC_DOI' : /kế hoạch/i.test(t) ? 'J01_KE_HOACH' :
        /quyết định/i.test(t) ? 'J02_QUYET_DINH' : /biên bản/i.test(t) ? 'J03_BIEN_BAN' : 'J04_BAO_CAO';
    }
    if (/^Tổ|tổ chuyên môn|tổ văn phòng/i.test(hop)) {
      return /kế hoạch/i.test(t) ? 'C01_KE_HOACH_TO' : /sổ|biên bản|sinh hoạt/i.test(t) ? 'C03_BIEN_BAN_SINH_HOAT' :
        /chuyên đề|sản phẩm|minh họa|minh hoạ/i.test(t) ? 'C04_SAN_PHAM_CHUYEN_MON' : 'C05_KHAC';
    }
    if (/Văn thư/i.test(hop)) return 'F01_VAN_THU';
    if (/Y tế/i.test(hop)) return 'F05_Y_TE';
    if (/cha mẹ/i.test(hop)) return 'D07_PHOI_HOP_GIA_DINH';
    if (/an ninh|an toàn/i.test(hop)) return 'F07_AN_TOAN_TRUONG_HOC';
    if (/Kế toán/i.test(hop)) {
      for (var i = 0; i < GOI_Y.length; i++) if (/^[GE]\d/.test(GOI_Y[i][1]) && GOI_Y[i][0].test(t)) return GOI_Y[i][1];
      return 'G07_BAO_CAO';
    }
    if (/Giáo viên/i.test(hop) && /giáo án|bài dạy|chủ nhiệm|hồ sơ cá nhân/i.test(t)) {
      return /chủ nhiệm/i.test(t) ? 'K02_SO_CHU_NHIEM' : /hồ sơ cá nhân/i.test(t) ? 'K04_HO_SO_CA_NHAN' : 'K01_KE_HOACH_BAI_DAY';
    }
    return '';
  }
  // Trả { thuMuc, lauDai, kin, truongCu, nguon: 'bang' | 'doan' }.
  function thuMucQLGD(h) {
    h = h || {};
    var ma = String(h.ma || '').trim(), ten = String(h.ten || ''), d = traBang(ma, ten);
    if (!d && h.cha) {
      var cha = (window.HO_SO || []).filter(function (x) { return x.ma === h.cha; })[0];
      d = traBang(h.cha, cha ? cha.ten : '');
    }
    if (d) return { thuMuc: d[1], lauDai: d[2].indexOf('L') >= 0, kin: d[2].indexOf('K') >= 0, truongCu: d[2].indexOf('T') >= 0, nguon: 'bang' };
    var tm = theoHop(h);
    if (!tm) for (var i = 0; i < GOI_Y.length; i++) if (GOI_Y[i][0].test(ten)) { tm = GOI_Y[i][1]; break; }
    if (!tm) tm = MAC_DINH[String((h.tc || [])[0] || '').charAt(0)] || 'A11_KHAC';
    if (!CO_NHANH_J && /^(J\d\d|K02|K03)_/.test(tm)) tm = 'A11_KHAC';
    return { thuMuc: tm, lauDai: LAU_DAI.test(ten), kin: /^(A08|A12|D03|D04|D10|F05|G02|G03|I\d\d|K04)_/.test(tm),
      truongCu: /trước sắp xếp|trường cũ/i.test(ten), nguon: 'doan' };
  }
  function goiYThuMuc(h) { return thuMucQLGD(h).thuMuc; }
  window.thuMucQLGD = thuMucQLGD;
  // "Số 12/QĐ-THQC1", "số: 05/KH-TH" — chỉ lấy khi tên hồ sơ có ghi.
  function soKyHieu(ten) {
    var m = /\bsố:?\s*(\d+[A-Za-z]?\/[A-Za-zĐđ0-9.\-\/]+)/i.exec(String(ten || ''));
    return m ? m[1] : '';
  }
  function ngayBanHanh(ten) {
    var m = /ngày\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/i.exec(String(ten || ''));
    return m ? ('0' + m[1]).slice(-2) + '/' + ('0' + m[2]).slice(-2) + '/' + m[3] : '';
  }
  function laThuMuc(link) { return /\/drive\/(u\/\d+\/)?folders\//.test(String(link || '')); }

  function khongDau(s) {
    return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/đ/g, 'd').replace(/Đ/g, 'D')
      .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  function taiVe(blob, ten) {
    var u = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = u; a.download = ten;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
  }

  // So mã theo từng số (MC.1.2.10 sau MC.1.2.09), không theo chữ.
  function soMa(a, b) {
    var x = a.split('.').slice(1).map(Number), y = b.split('.').slice(1).map(Number);
    for (var i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i];
    return 0;
  }

  function viTri(h) {
    // Vị trí lưu trữ (ho_so.dinh_dang): hồ sơ không số hoá ghi nơi lưu là đúng luật
    // (TT57 PL IV II.3c) → ô "Vị trí bản giấy" của QLGD. Ghi chú NỘI BỘ không đưa ra ngoài.
    return String(((window.HS_BAN_GHI || {})[h.ma] || {}).dinh_dang || h.dinhDang || '').trim();
  }

  // Mã app → các yêu cầu trên QLGD đang trích (theo dữ liệu tự đánh giá đã tải).
  function chiMucYeuCau(d) {
    var r = {};
    if (!d || !d.noiHam || !d.htNh) return r;
    Object.keys(d.noiHam).forEach(function (k) {
      var p = k.split('|'), tc = p[0], muc = p[1];
      (d.noiHam[k] || []).forEach(function (n, i) {
        var h = d.htNh[n.id];
        if (!h) return;
        var ma = (h.ma_minh_chung || []).slice();
        (String(h.hien_trang || '').match(/MC\.\d\.\d\.\d{2}/g) || []).forEach(function (m) { if (ma.indexOf(m) < 0) ma.push(m); });
        ma.forEach(function (m) { (r[m] = r[m] || []).push(tc + ' · Yêu cầu ' + muc + '.' + (i + 1)); });
      });
    });
    return r;
  }

  // Trả về { dong: [...], boQua, ngoai, chuaCo } — tách riêng để kiểm thử được.
  //  · hồ sơ Đảng, Đoàn và hồ sơ Ban giám hiệu chọn "Không" KHÔNG lên kho (app.js laMinhChungTDG);
  //  · hồ sơ "Chưa có" chưa có gì để người thẩm định mở → không đưa, báo trường bổ sung.
  function lapDanhSach(hoSo, d) {
    var daCo = {}, dong = [], boQua = [], ngoai = [], chuaCo = [];
    var yc = chiMucYeuCau(d === undefined && window.duLieuTuDanhGia ? window.duLieuTuDanhGia() : d);
    var namNay = String((window.CAU_HINH || {}).NAM_HOC || '');
    (hoSo || []).forEach(function (h) {
      if (!h || h.tt === 'da_dong' || !(h.tc && h.tc.length)) return;
      var ma = String(h.ma || '').trim();
      if (window.laMinhChungTDG && !window.laMinhChungTDG(h)) { if (ngoai.indexOf(ma) < 0) ngoai.push(ma); return; }
      if (!MA_HOP_LE.test(ma)) { boQua.push(ma || '(trống)'); return; }
      if (daCo[ma]) return;
      daCo[ma] = true;
      if (h.tt === 'chua') { chuaCo.push(ma); return; }
      var ten = String(h.ten || '').trim(), q = thuMucQLGD(h), tm = q.thuMuc, link = String(h.link || '').trim();
      var luuY = [];
      if (q.truongCu) luuY.push('Để trong LAU_DAI/TRUONG_CU_<mã>_<tên trường cũ>/.');
      if (q.kin) luuY.push('🔒 Hồ sơ kín — chỉ gắn bản trích, không gắn cả bộ.');
      if (q.nguon !== 'bang') luuY.push('Thư mục do app đoán (hồ sơ ngoài danh mục chuẩn) — soát lại.');
      if (link && laThuMuc(link)) luuY.push('Link là THƯ MỤC — mở thư mục, chọn đúng văn bản năm học rồi dán link tệp.');
      if (!link && !viTri(h)) luuY.push('Chưa có link tệp lẫn vị trí bản giấy.');
      else if (!link) luuY.push('Chỉ có bản giấy — ghi ô Vị trí bản giấy.');
      if (h.laCon) luuY.push('Minh chứng Mức ' + h.muc + (h.cha ? ' trong hồ sơ ' + h.cha : '') + '.');
      dong.push({
        ma: ma, ten: ten, thuMuc: tm,
        nam: q.lauDai ? 'LAU_DAI' : String(h.nam || namNay),
        so: soKyHieu(ten), ngay: ngayBanHanh(ten), link: link, viTri: viTri(h),
        tc: (h.tc || []).slice(), gan: (yc[ma] || []).slice(), muc: h.laCon ? h.muc : 1,
        luuY: luuY.join(' '), thuMucLink: !!(link && laThuMuc(link)), thieu: !link && !viTri(h)
      });
    });
    dong.sort(function (a, b) { return soMa(a.ma, b.ma); });
    chuaCo.sort(soMa);
    return { dong: dong, boQua: boQua, ngoai: ngoai, chuaCo: chuaCo };
  }

  // Cảnh báo trước khi nộp: mã báo cáo đã trích mà tệp không có; tiêu chí bắt buộc chưa có
  // minh chứng; tiêu chí quá nhiều minh chứng (mẫu 80 mã của Bộ cho 15 tiêu chí ≈ 5 mã/tiêu chí).
  var NHIEU_MC = 15;
  function canhBao(ds, d, tieuChi) {
    var coMa = {}, demTC = {}, loi = [];
    ds.dong.forEach(function (x) { coMa[x.ma] = 1; x.tc.forEach(function (t) { demTC[t] = (demTC[t] || 0) + 1; }); });
    var trich = {};
    Object.keys((d && d.htNh) || {}).forEach(function (id) {
      (d.htNh[id].ma_minh_chung || []).forEach(function (m) { if (!coMa[m]) trich[m] = 1; });
    });
    var thieuTrich = Object.keys(trich).sort(soMa);
    if (thieuTrich.length) loi.push('Báo cáo đã trích ' + thieuTrich.length + ' mã không có trong tệp: ' + thieuTrich.join(', ') + '.');
    var bbTrong = (tieuChi || []).filter(function (t) { return t.batBuoc && !demTC[t.ma]; }).map(function (t) { return t.ma; });
    if (bbTrong.length) loi.push('Tiêu chí bắt buộc chưa có minh chứng: ' + bbTrong.join(', ') + '.');
    if (window.CO_BANG_MCC) {
      var coM2 = {};
      ds.dong.forEach(function (x) { if (x.muc === 2) x.tc.forEach(function (t) { coM2[t] = 1; }); });
      var bbM2 = (tieuChi || []).filter(function (t) { return t.batBuoc && !coM2[t.ma]; }).map(function (t) { return t.ma; });
      if (bbM2.length) loi.push('Tiêu chí bắt buộc chưa có minh chứng Mức 2: ' + bbM2.join(', ') + '.');
    }
    var nhieu = Object.keys(demTC).filter(function (t) { return demTC[t] > NHIEU_MC; })
      .map(function (t) { return t + ' (' + demTC[t] + ' mã)'; });
    if (nhieu.length) loi.push('Tiêu chí nhiều minh chứng, nên rà bớt: ' + nhieu.join(', ') + '.');
    return loi;
  }

  var COT = ['TT', 'Thư mục trên QLGD', 'Tổ / điểm trường / người', 'Tên văn bản', 'Năm học',
    'Số, ký hiệu', 'Ngày ban hành', 'Liên kết tệp', 'Vị trí bản giấy', 'Gắn cho tiêu chí · yêu cầu', 'Lưu ý', 'Mã trong app'];
  function taoSheet(dong) {
    var rows = [{ o: COT.map(function (v) { return { v: v, k: 'dauW' }; }) }];
    dong.forEach(function (d, i) {
      rows.push({ o: [
        { v: String(i + 1), k: 'oG' }, { v: d.thuMuc, k: 'oL' }, { v: '', k: 'oL' }, { v: d.ten, k: 'oL' },
        { v: d.nam, k: 'oG' }, { v: d.so, k: 'oL' }, { v: d.ngay, k: 'oG' }, { v: d.link, k: 'oL' },
        { v: d.viTri, k: 'oL' },
        { v: d.gan.length ? d.gan.join('; ') : 'Tiêu chí ' + d.tc.join(', ') + ' (chưa trích ở yêu cầu nào)', k: 'oL' },
        { v: d.luuY, k: 'oL' }, { v: d.ma, k: 'oG' }
      ] });
    });
    return { ten: 'Kho minh chung', cols: [5, 30, 16, 50, 11, 16, 12, 40, 24, 34, 40, 13], rows: rows, in: { dongBang: 1, vuaNgang: true } };
  }
  function sheetThuMuc() {
    var rows = [{ o: [{ v: 'Mã thư mục trên QLGD', k: 'dauW' }] }];
    THU_MUC.forEach(function (t) { rows.push({ o: [{ v: t, k: 'oL' }] }); });
    return { ten: 'Thu muc QLGD', cols: [36], rows: rows, in: { dongBang: 1 } };
  }
  function sheetHuongDan() {
    var hd = [
      'Tệp này để khai từng minh chứng vào Hệ thống QLGD của Sở: 1.10 Bảo đảm chất lượng › 1.10.2 Kho minh chứng.',
      'Mỗi dòng một văn bản. Cột "Thư mục" lấy theo bảng nối danh mục hồ sơ với cây QLGD; dòng nào ghi "app đoán" thì soát lại theo trang "Thu muc QLGD".',
      'Năm học: văn bản dùng nhiều năm (chiến lược, đất đai…) để LAU_DAI.',
      'Số, ký hiệu và ngày ban hành: máy chỉ điền được khi tên hồ sơ có ghi; còn trống thì xem văn bản rồi điền.',
      'Liên kết tệp: dán link TỆP của đúng năm học. Dòng có lưu ý "Link là THƯ MỤC" phải đổi sang link tệp.',
      'Chia sẻ tệp ở chế độ Người xem cho Gmail Hội đồng thẩm định do Sở cung cấp. Không bật "Bất kỳ ai có đường liên kết".',
      'Không có bản điện tử thì để trống Liên kết tệp, ghi Vị trí bản giấy (tủ, phòng lưu).',
      'Khai xong vào 1.10.4 Tự đánh giá, ở từng yêu cầu bấm "+ minh chứng" và chọn văn bản theo cột "Gắn cho". QLGD tự cấp mã MC; mã trong app chỉ để tra lại.'
    ];
    var rows = [{ o: [{ v: 'Hướng dẫn', k: 'dauW' }] }];
    hd.forEach(function (x, i) { rows.push({ o: [{ v: (i + 1) + '. ' + x, k: 'oL' }] }); });
    return { ten: 'Huong dan', cols: [120], rows: rows, in: { vuaNgang: true } };
  }

  window.xuatMinhChungEduQA = window.xuatMinhChungQLGD = function () {
    if (!window.EXCEL_DEP) { window.notify('Chưa tải xong bộ ghi Excel, thầy cô thử lại sau ít giây.'); return; }
    // Ban xuất văn bản chính thức của màn TCQG (tcqg.js duocXuat): BGH + người giữ bút hội đồng.
    if (window.tcqgDuocXuat && !window.tcqgDuocXuat()) { window.notify(window.TCQG_CHU_CHAN_XUAT || 'Thầy cô không có quyền xuất.'); return; }
    var ds = lapDanhSach(window.dsHoSoVaMCC ? window.dsHoSoVaMCC() : (window.HO_SO || []));
    if (!ds.dong.length) {
      window.notify('Chưa có hồ sơ nào gắn tiêu chí TT57 để xuất. Đăng nhập rồi thử lại.');
      return;
    }
    var CH = window.CAU_HINH || {};
    var byte = window.EXCEL_DEP.tao({ sheets: [taoSheet(ds.dong), sheetHuongDan(), sheetThuMuc()] });
    var nam = String(CH.NAM_HOC || '').replace(/\D/g, '');
    var ten = 'KHO-MINH-CHUNG-QLGD-' + khongDau(CH.TEN_TRUONG || 'Truong') + (nam ? '-' + nam : '') + '.xlsx';
    taiVe(new Blob([byte], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), ten);
    var thuMuc = ds.dong.filter(function (d) { return d.thuMucLink; }).length;
    var thieu = ds.dong.filter(function (d) { return d.thieu; }).length;
    window.notify('✅ Đã tạo ' + ten + ' — ' + ds.dong.length + ' minh chứng. Trên QLGD: 1.10.2 Kho minh chứng, khai theo từng dòng; ' +
      'rồi ở 1.10.4 gắn vào yêu cầu theo cột "Gắn cho". ' +
      (thuMuc ? '⚠ ' + thuMuc + ' dòng link là thư mục, phải đổi sang link tệp. ' : '') +
      (thieu ? '⚠ ' + thieu + ' dòng chưa có link lẫn vị trí bản giấy. ' : '') +
      (ds.boQua.length ? 'Bỏ qua ' + ds.boQua.length + ' mã sai dạng MC.a.b.cc: ' + ds.boQua.join(', ') + '. ' : '') +
      (ds.ngoai.length ? 'Không đưa ' + ds.ngoai.length + ' hồ sơ Đảng, Đoàn hoặc hồ sơ Ban giám hiệu chọn không dùng làm minh chứng. ' : '') +
      (ds.chuaCo.length ? 'Chưa đưa ' + ds.chuaCo.length + ' hồ sơ còn "Chưa có": ' + ds.chuaCo.join(', ') + '. ' : '') +
      (function () {
        var cb = canhBao(ds, window.duLieuTuDanhGia ? window.duLieuTuDanhGia() : null, window.TIEU_CHI);
        return cb.length ? '⚠ ' + cb.join(' ') : '';
      })());
  };

  // Cho kiểm thử ngoài trình duyệt + tcqg-eduqa.js (Trợ lý đọc danh sách minh chứng)
  window.__eduqa = window.__qlgdKho = { lapDanhSach: lapDanhSach, taoSheet: taoSheet, canhBao: canhBao,
    goiYThuMuc: goiYThuMuc, soKyHieu: soKyHieu, ngayBanHanh: ngayBanHanh, THU_MUC: THU_MUC };
})();
