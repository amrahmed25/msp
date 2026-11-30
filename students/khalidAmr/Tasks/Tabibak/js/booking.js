(function(){
"use strict";

const data = window.TABIBAK_DATA;
const box = document.getElementById("booking-doctor");
const form = document.getElementById("booking-form");
const success = document.getElementById("booking-success");

if (!data || !box || !form) return;

if (sessionStorage.getItem("tabibakLoggedIn") !== "true") {
const currentUrl = window.location.href;
window.location.href = "login.html?required=1&returnTo=" + encodeURIComponent(currentUrl);
return;
}

const doctorId = new URLSearchParams(location.search).get("doctorId");
const d = data.getDoctorById(doctorId);
const submit = form.querySelector('[type="submit"]');

if (!d) {
box.innerHTML = '<div class="text-center"><h2 class="text-xl font-bold mb-3">لم يتم اختيار طبيب صالح</h2><p>اختر طبيبًا من القائمة أولًا.</p><a href="doctors.html" class="text-blue-600 block mt-4">اختيار طبيب</a></div>';
if (submit) submit.disabled = true;
form.querySelectorAll("input,select,button").forEach(e => {
if (e !== submit) e.disabled = true;
});
return;
}

box.innerHTML = `

<div class="text-center">
    <div class="text-7xl mb-4">${d.avatar}</div>
    <h2 class="text-2xl font-bold mb-2">${d.name}</h2>
    <p class="text-blue-600 mb-3">${d.specialty}</p>
    <p>📍 ${d.city}، ${d.area}</p>
    <p class="font-bold mt-2">${d.price} جنيه (سعر)</p>
</div>`;

const dateInput = document.getElementById("appointment-date");

// تعبئة بيانات المستخدم المسجل إن كانت متاحة
try {
    const currentEmail = sessionStorage.getItem("tabibakCurrentUser");
    const users = JSON.parse(localStorage.getItem("tabibakDemoUsers") || "[]");
    const currentUser = users.find(user => user.email === currentEmail);
    if (currentUser) {
        const patientName = document.getElementById("patient-name");
        const patientPhone = document.getElementById("patient-phone");
        if (patientName && !patientName.value) patientName.value = currentUser.name || "";
        if (patientPhone && !patientPhone.value) patientPhone.value = currentUser.phone || "";
    }
} catch (error) {
    // Continue with the booking form if stored profile data is unavailable.
}

if (dateInput) {
const now = new Date();
const localDate = new Date(now - now.getTimezoneOffset() * 60000)
.toISOString()
.slice(0, 10);
dateInput.min = localDate;
}

form.addEventListener("submit", e => {
e.preventDefault();

success.classList.add("hidden");

const name = document.getElementById("patient-name").value.trim();
const phone = document.getElementById("patient-phone").value.trim();
const date = dateInput ? dateInput.value : "";
const time = document.getElementById("appointment-time").value;

if (!name || !phone || !date || !time) {
    success.className = "mt-4 p-4 rounded-xl bg-red-50 text-red-700";
    success.textContent = "من فضلك أكمل جميع الحقول المطلوبة.";
    return;
}

const today = new Date();
today.setHours(0, 0, 0, 0);

const chosen = new Date(date + "T00:00:00");

if (Number.isNaN(chosen.getTime()) || chosen < today) {
    success.className = "mt-4 p-4 rounded-xl bg-red-50 text-red-700";
    success.textContent = "يرجى اختيار تاريخ اليوم أو تاريخ لاحق.";
    return;
}

// حفظ الطلب في سجل حساب المستخدم (تجربة محلية فقط)
const currentEmail = sessionStorage.getItem("tabibakCurrentUser");
const appointmentsKey = "tabibakDemoAppointments";
let appointments = [];

try {
    const saved = JSON.parse(localStorage.getItem(appointmentsKey) || "[]");
    appointments = Array.isArray(saved) ? saved : [];
} catch (error) {
    appointments = [];
}

const appointment = {
    id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()),
    userEmail: currentEmail,
    doctorId: d.id,
    doctorName: d.name,
    specialty: d.specialty,
    city: d.city,
    area: d.area,
    price: d.price,
    patientName: name,
    patientPhone: phone,
    date: date,
    time: time,
    status: "booked",
    createdAt: new Date().toISOString()
};

appointments.push(appointment);
localStorage.setItem(appointmentsKey, JSON.stringify(appointments));

success.className = "mt-4 p-4 rounded-xl bg-green-50 text-green-800";
success.innerHTML = `
    <strong class="block mb-2">تم حفظ طلب الموعد في حسابك بنجاح</strong>
    <p>الطبيب: ${d.name}</p>
    <p>التاريخ: ${date} — الوقت: ${time}</p>
    <p class="mt-2 text-sm">يمكنك مراجعة الطلب من صفحة البروفايل. هذا حجز تجريبي محفوظ في المتصفح فقط وليس حجزًا فعليًا لدى العيادة.</p>`;
form.querySelector('[type="submit"]').disabled = true;

});
})();
