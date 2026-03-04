let currentTab = "gregorian";

function switchTab(tab) {
    currentTab = tab;

    document.getElementById("gregorian").classList.add("hidden");
    document.getElementById("shamsi").classList.add("hidden");

    document.querySelectorAll(".tabs button").forEach(btn => btn.classList.remove("active"));

    document.getElementById(tab).classList.remove("hidden");
    event.target.classList.add("active");
}

function handleCalculation() {
    let birthDate;

    if (currentTab === "gregorian") {
        const dateVal = document.getElementById("gregorianDate").value;
        if (!dateVal) return showError("Please select a Gregorian date.");
        birthDate = new Date(dateVal);
    } else {
        const y = parseInt(document.getElementById("shYear").value);
        const m = parseInt(document.getElementById("shMonth").value);
        const d = parseInt(document.getElementById("shDay").value);

        if (!y || !m || !d) return showError("Enter complete Shamsi date.");

        birthDate = shamsiToGregorian(y, m, d);
    }

    calculateAge(birthDate);
}

function calculateAge(birthDate) {
    const today = new Date();
    if (birthDate > today) return showError("Birth date cannot be future.");

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;

    document.getElementById("error").textContent = "";
}

function showError(msg) {
    document.getElementById("error").textContent = msg;
}

/* Shamsi to Gregorian conversion */
function shamsiToGregorian(jy, jm, jd) {
    jy += 1595;
    let days = -355668 + (365 * jy)
        + Math.floor(jy / 33) * 8
        + Math.floor(((jy % 33) + 3) / 4)
        + jd
        + (jm < 7 ? (jm - 1) * 31 : ((jm - 7) * 30) + 186);

    let gy = 400 * Math.floor(days / 146097);
    days %= 146097;

    if (days > 36524) {
        gy += 100 * Math.floor(--days / 36524);
        days %= 36524;
        if (days >= 365) days++;
    }

    gy += 4 * Math.floor(days / 1461);
    days %= 1461;

    if (days > 365) {
        gy += Math.floor((days - 1) / 365);
        days = (days - 1) % 365;
    }

    let gd = days + 1;
    const sal_a = [0,31,(gy%4==0&&gy%100!=0)||gy%400==0?29:28,31,30,31,30,31,31,30,31,30,31];
    let gm;
    for (gm = 1; gm <= 12 && gd > sal_a[gm]; gm++) {
        gd -= sal_a[gm];
    }

    return new Date(gy, gm - 1, gd);
}