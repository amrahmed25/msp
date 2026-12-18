(function () {
    "use strict";

    const USERS_KEY = "tabibakDemoUsers";
    const APPOINTMENTS_KEY = "tabibakDemoAppointments";
    const email = sessionStorage.getItem("tabibakCurrentUser");

    if (sessionStorage.getItem("tabibakLoggedIn") !== "true" || !email) {
        window.location.href = "login.html?required=1";
        return;
    }

    const readArray = key => {
        try {
            const value = JSON.parse(localStorage.getItem(key) || "[]");
            return Array.isArray(value) ? value : [];
        } catch (error) {
            return [];
        }
    };

    let users = readArray(USERS_KEY);
    let user = users.find(item => item.email === email);

    if (!user) {
        sessionStorage.removeItem("tabibakLoggedIn");
        sessionStorage.removeItem("tabibakCurrentUser");
        window.location.href = "login.html?required=1";
        return;
    }

    const nameInput = document.getElementById("profile-name");
    const phoneInput = document.getElementById("profile-phone");
    const emailInput = document.getElementById("profile-email");
    const message = document.getElementById("profile-message");
    const appointmentsList = document.getElementById("appointments-list");

    function escapeHtml(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        }[char]));
    }

    function showMessage(text, success) {
        message.className = "mb-4 rounded-xl p-3 text-sm " +
            (success ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700");
        message.textContent = text;
    }

    function getMyAppointments() {
        return readArray(APPOINTMENTS_KEY)
            .filter(item => item.userEmail === email)
            .sort((a, b) => {
                const aDate = new Date((a.date || "") + "T" + (a.time || "00:00"));
                const bDate = new Date((b.date || "") + "T" + (b.time || "00:00"));
                return aDate - bDate;
            });
    }

    function renderAppointments() {
        const appointments = getMyAppointments();
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const upcoming = appointments.filter(item =>
            item.status !== "cancelled" && item.date && new Date(item.date + "T00:00:00") >= today
        );
        const uniqueDoctors = new Set(appointments.map(item => item.doctorId || item.doctorName));

        document.getElementById("stat-total").textContent = appointments.length;
        document.getElementById("stat-doctors").textContent = uniqueDoctors.size;
        document.getElementById("stat-upcoming").textContent = upcoming.length;

        if (!appointments.length) {
            appointmentsList.innerHTML = `
                <div class="text-center rounded-2xl border border-dashed p-8">
                    <div class="text-5xl mb-3">📅</div>
                    <h3 class="font-bold text-lg mb-2">لسه مفيش حجوزات</h3>
                    <p class="text-gray-500 mb-4">لما تطلب حجز موعد، هتلاقي تفاصيله هنا.</p>
                    <a href="doctors.html" class="inline-block bg-blue-600 text-white px-5 py-3 rounded-xl">اكتشف الأطباء</a>
                </div>`;
            return;
        }

        appointmentsList.innerHTML = appointments.map(item => {
            const cancelled = item.status === "cancelled";
            const isUpcoming = item.date && new Date(item.date + "T00:00:00") >= today && !cancelled;
            const statusLabel = cancelled ? "تم إلغاء الطلب" : (isUpcoming ? "موعد قادم" : "موعد سابق");
            const statusClass = cancelled ? "bg-red-50 text-red-700" : (isUpcoming ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-600");
            return `
                <article class="border rounded-2xl p-5 ${cancelled ? "opacity-75" : ""}">
                    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div>
                            <div class="flex flex-wrap items-center gap-2 mb-2">
                                <h3 class="text-lg font-bold">${escapeHtml(item.doctorName || "طبيب")}</h3>
                                <span class="text-xs px-3 py-1 rounded-full ${statusClass}">${statusLabel}</span>
                            </div>
                            <p class="text-blue-600">${escapeHtml(item.specialty || "")}</p>
                            <p class="text-gray-500 text-sm mt-2">📍 ${escapeHtml(item.city || "")}، ${escapeHtml(item.area || "")}</p>
                        </div>
                        <div class="sm:text-left">
                            <p class="font-bold">${escapeHtml(item.price ?? "—")} جنيه</p>
                            ${!cancelled && isUpcoming ? `<button type="button" data-cancel-id="${escapeHtml(item.id)}" class="mt-3 text-sm text-red-600 hover:underline">إلغاء الطلب</button>` : ""}
                        </div>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-gray-50 rounded-xl p-4 mt-4 text-sm">
                        <p>📅 <strong>التاريخ:</strong> ${escapeHtml(item.date || "—")}</p>
                        <p>🕒 <strong>الوقت:</strong> ${escapeHtml(item.time || "—")}</p>
                        <p>👤 <strong>الاسم:</strong> ${escapeHtml(item.patientName || user.name)}</p>
                        <p>📞 <strong>الهاتف:</strong> ${escapeHtml(item.patientPhone || user.phone)}</p>
                    </div>
                </article>`;
        }).join("");

        appointmentsList.querySelectorAll("[data-cancel-id]").forEach(button => {
            button.addEventListener("click", function () {
                if (!window.confirm("هل تريد إلغاء طلب الموعد التجريبي؟")) return;
                const all = readArray(APPOINTMENTS_KEY);
                const appointment = all.find(item => item.id === button.dataset.cancelId && item.userEmail === email);
                if (appointment) {
                    appointment.status = "cancelled";
                    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(all));
                    renderAppointments();
                }
            });
        });
    }

    function renderUser() {
        nameInput.value = user.name || "";
        phoneInput.value = user.phone || "";
        emailInput.value = user.email || "";
        document.getElementById("nav-user-name").textContent = user.name || "حسابي";
    }

    document.getElementById("profile-form").addEventListener("submit", function (event) {
        event.preventDefault();
        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();

        if (!name || !phone) {
            showMessage("من فضلك أدخل الاسم ورقم الهاتف.", false);
            return;
        }

        users = readArray(USERS_KEY);
        const index = users.findIndex(item => item.email === email);
        if (index < 0) {
            showMessage("لم نتمكن من العثور على الحساب. سجّل الدخول مرة أخرى.", false);
            return;
        }

        users[index].name = name;
        users[index].phone = phone;
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        user = users[index];
        renderUser();
        showMessage("تم حفظ بياناتك بنجاح.", true);
    });

    document.getElementById("logout-btn").addEventListener("click", function () {
        sessionStorage.removeItem("tabibakLoggedIn");
        sessionStorage.removeItem("tabibakCurrentUser");
        window.location.href = "../index.html";
    });

    renderUser();
    renderAppointments();
})();