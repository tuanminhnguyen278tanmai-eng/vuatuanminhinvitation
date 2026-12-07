/*
  CẤU HÌNH NHANH:
  1) Sửa ALLOWED_GUESTS thành danh sách họ tên trong lớp.
  2) Sửa EVENT bên dưới thành ngày/giờ/địa điểm thật.
  Lưu ý: danh sách tên trong website tĩnh chỉ giúp lọc giao diện,
  không phải hệ thống bảo mật; người biết mã nguồn có thể xem danh sách.
*/
const ALLOWED_GUESTS = [
  "Nguyễn Quỳnh Trang",
  "Nguyễn Tuấn Minh",
  "Phùng Đặng Tuấn Linh",
  "Lê Ngọc Minh",
  "Hồ Diệu Ngân",
  "Phạm Đức Huy",
  "Trần Nguyễn Tuấn Minh",
  "Nguyễn Trọng Đức",
  "Lương Anh Khoa",
  "Đinh Cẩm Tú",
  "Lương Quang",
  "Phạm Bảo Khoa",
  "Trương Hoàng Quân",
  "Lê Minh Chi",
  "Phạm Mạnh Hùng",
  "Phạm Minh Đức",
  "Nguyễn Thanh Phương",
  "Đỗ Gia Bảo",
  "Trần Nam Anh",
  "Lê Công Minh",
  "Phạm Phúc Nguyên",
  "Hoàng Tuấn Anh",
  "Đỗ Gia Khánh",
  "Winter FC",
  "Nguyễn Lý Triệu Khang",
  "Lê Quốc Bảo"
  "Dương Chí Thành",
  "Bùi Gia Bảo Anh",
  

];

const EVENT = {
  date: "10/01/2027",
  time: "8:30",
  location: "THPT VŨNG TÀU",
  dress: "thoải mái(k đc mặc bikini)"
};

const form = document.getElementById("guest-form");
const nameInput = document.getElementById("guest-name");
const formMessage = document.getElementById("form-message");
const modal = document.getElementById("invitation-modal");
const envelope = document.getElementById("open-envelope");
const envelopeScene = document.getElementById("envelope-scene");
const letterContent = document.getElementById("letter-content");

function normalizeName(value) {
  return value.trim().toLocaleLowerCase("vi")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d").replace(/Đ/g, "d")
    .replace(/\s+/g, " ");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredName = nameInput.value.trim();
  if (!enteredName) return;

  const allowed = ALLOWED_GUESTS.some(
    name => normalizeName(name) === normalizeName(enteredName)
  );

  if (!allowed) {
    formMessage.textContent = "Tên chưa có trong danh sách khách mời. Bạn hãy kiểm tra lại nhé.";
    return;
  }

  formMessage.textContent = "";
  document.getElementById("recipient-name").textContent = enteredName.toUpperCase();
  document.getElementById("event-date").textContent = EVENT.date;
  document.getElementById("event-time").textContent = EVENT.time;
  document.getElementById("event-location").textContent = EVENT.location;
  document.getElementById("event-dress").textContent = EVENT.dress;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
});

envelope.addEventListener("click", () => {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  envelopeScene.classList.add("opened");
  document.querySelector(".envelope-hint").textContent = "YOUR INVITATION";
  window.setTimeout(() => letterContent.classList.add("visible"), 650);
});

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  envelope.classList.remove("open");
  envelopeScene.classList.remove("opened");
  letterContent.classList.remove("visible");
  document.querySelector(".envelope-hint").textContent = "CHẠM ĐỂ MỞ THƯ";
  document.getElementById("rsvp-message").textContent = "";
}
document.getElementById("close-modal").addEventListener("click", closeModal);
modal.querySelector(".modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

document.getElementById("rsvp-yes").addEventListener("click", () => {
  document.getElementById("rsvp-message").textContent =
    "Đã ghi nhận phản hồi! Hẹn gặp bạn trong ngày chụp ảnh.";
});
document.getElementById("rsvp-no").addEventListener("click", () => {
  document.getElementById("rsvp-message").textContent =
    "Cảm ơn bạn đã phản hồi. 12A3 sẽ nhớ bạn trong khung hình!";
});
