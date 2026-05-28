const dayNames = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const schedules = {
  Senin: [
    {
      time: "08.00-10.00",
      activities: ["Lab A: JARKOM B1", "Lab B: PJK A1", "Lab C: KRIPTO B2", "Lab E: AI B1"],
      device: "Sesuai",
      note: "Normal",
    },
    {
      time: "10.30-12.30",
      activities: ["Lab A: JARKOM A2", "Lab B: SIM A1", "Lab C: PJK A2", "Lab E: AI B2"],
      device: "Sesuai",
      note: "Normal",
    },
    {
      time: "13.00-15.00",
      activities: ["Tidak ada jadwal reguler"],
      device: "3 PC menyala",
      note: "Potensi Pemborosan",
    },
    {
      time: "15.00-17.00",
      activities: ["Tidak ada jadwal reguler"],
      device: "Semua mati",
      note: "Hemat energi",
    },
  ],
  Selasa: [
    {
      time: "08.00-10.00",
      activities: ["Lab A: JARKOM A1", "Lab B: PBS B1", "Lab C: PJK B2", "Lab E: WEB II B1"],
      device: "Sesuai",
      note: "Normal",
    },
    {
      time: "10.30-12.30",
      activities: ["Lab B: PBO B1", "Lab E: WEB II A1", "Lab A dan C tidak digunakan"],
      device: "AC Lab A menyala",
      note: "Potensi Pemborosan",
    },
    {
      time: "13.00-15.00",
      activities: ["Penggunaan tambahan lab"],
      device: "Sesuai input asisten",
      note: "Perlu validasi",
    },
  ],
  Rabu: [
    {
      time: "08.00-10.00",
      activities: ["Lab A: JARKOM B2", "Lab B: AI A2", "Lab C: KRIPTO A1", "Lab E: SIM B2"],
      device: "Sesuai",
      note: "Normal",
    },
    {
      time: "10.30-12.30",
      activities: ["Lab A: SBD A1", "Lab B: PBO A2", "Lab C: KRIPTO B1", "Lab E: SIM A2"],
      device: "Sesuai",
      note: "Normal",
    },
  ],
  Kamis: [
    {
      time: "08.00-10.00",
      activities: ["Lab A: SBD B1", "Lab B: PBS A2", "Lab C: SIM B1", "Lab E: PBO B2"],
      device: "Sesuai",
      note: "Normal",
    },
    {
      time: "10.30-12.30",
      activities: ["Lab A: AI A1", "Lab B: KRIPTO A2", "Lab C dan E tidak digunakan"],
      device: "Proyektor Lab E menyala",
      note: "Potensi Pemborosan",
    },
  ],
  Jumat: [
    {
      time: "08.00-17.00",
      activities: ["Tidak ada jadwal reguler SEM GENAP 2025/2026"],
      device: "Semua perangkat wajib mati kecuali ada izin penggunaan",
      note: "Tidak Aktif",
    },
  ],
  Sabtu: [
    {
      time: "08.00-17.00",
      activities: ["Tidak ada jadwal reguler SEM GENAP 2025/2026"],
      device: "Semua perangkat wajib mati kecuali ada izin penggunaan",
      note: "Tidak Aktif",
    },
  ],
  Minggu: [
    {
      time: "08.00-17.00",
      activities: ["Tidak ada jadwal reguler SEM GENAP 2025/2026"],
      device: "Semua perangkat wajib mati kecuali ada izin penggunaan",
      note: "Tidak Aktif",
    },
  ],
};

const devices = [
  ["PC-01", "Baris A", "Menyala", "3 jam", "0.45 kWh", "Normal", "Detail"],
  ["PC-02", "Baris A", "Mati", "-", "0 kWh", "Aman", "Detail"],
  ["AC-01", "Depan", "Menyala", "4 jam", "3.2 kWh", "Boros", "Matikan"],
  ["Proyektor", "Depan", "Menyala", "2 jam", "0.6 kWh", "Perlu Cek", "Detail"],
  ["Lampu Lab", "Tengah", "Menyala", "5 jam", "1.0 kWh", "Normal", "Detail"],
  ["PC Utama", "Meja Asisten", "Menyala", "2.5 jam", "0.38 kWh", "Aman", "Detail"],
];

const checklistItems = [
  "Semua PC sudah dimatikan setelah praktikum?",
  "Proyektor sudah dimatikan?",
  "AC sudah dimatikan saat lab kosong?",
  "Lampu sudah dimatikan setelah kegiatan selesai?",
  "Asisten lab sudah melakukan pengecekan akhir?",
  "Mahasiswa sudah diingatkan untuk hemat energi?",
  "Ruangan sudah dipastikan aman sebelum ditinggalkan?",
];

function parseHourMinute(value) {
  const [hour, minute] = value.split(".").map(Number);
  return hour * 60 + minute;
}

function isNowWithinLabSchedule(date) {
  const day = dayNames[date.getDay()];
  if (!["Senin", "Selasa", "Rabu", "Kamis"].includes(day)) return false;

  const now = date.getHours() * 60 + date.getMinutes();
  const todaySchedule = schedules[day] || [];

  return todaySchedule.some((item) => {
    const [start, end] = item.time.split("-");
    if (!end || item.activities.some((activity) => activity.includes("Tidak ada jadwal"))) return false;
    return now >= parseHourMinute(start) && now <= parseHourMinute(end);
  });
}

function setupHeader() {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  document.getElementById("todayDate").textContent = formatter.format(now);

  const status = document.getElementById("labStatus");
  const active = isNowWithinLabSchedule(now);
  status.textContent = active ? "Status Lab: Aktif" : "Status Lab: Tidak Aktif";
  status.classList.add(active ? "active" : "inactive");
}

function badgeClass(condition) {
  const normalized = condition.toLowerCase();
  if (normalized.includes("boros") || normalized.includes("pemborosan")) return "danger-soft";
  if (normalized.includes("perlu") || normalized.includes("validasi")) return "warning-soft";
  if (normalized.includes("mati") || normalized.includes("tidak aktif")) return "off";
  if (normalized.includes("aman") || normalized.includes("normal") || normalized.includes("hemat")) return "safe";
  return "neutral";
}

function setupDeviceRows() {
  const rows = devices
    .map(([name, location, status, duration, consumption, condition, action]) => {
      const actionClass = action === "Matikan" ? "action-btn danger" : "action-btn";
      const conditionText = condition === "Normal" ? "Aman" : condition;
      return `
        <tr>
          <td>${name}</td>
          <td>${location}</td>
          <td><span class="badge ${status === "Mati" ? "off" : "safe"}">${status}</span></td>
          <td>${duration}</td>
          <td>${consumption}</td>
          <td><span class="badge ${badgeClass(conditionText)}">${conditionText}</span></td>
          <td><button class="${actionClass}" type="button">${action}</button></td>
        </tr>
      `;
    })
    .join("");

  document.getElementById("deviceRows").innerHTML = rows;
}

function setupSchedule(day) {
  const rows = (schedules[day] || [])
    .map((item) => {
      const inactive = item.activities.some((activity) => activity.includes("Tidak ada jadwal"));
      const status = inactive || item.note === "Tidak Aktif" ? "Tidak Aktif" : "Aktif";
      const waste = item.note.includes("Pemborosan");
      return `
        <tr>
          <td>${item.time}</td>
          <td>${item.activities.join("<br>")}</td>
          <td><span class="badge ${status === "Aktif" ? "safe" : "off"}">${status}</span></td>
          <td>${item.device}</td>
          <td><span class="badge ${waste ? "danger-soft" : badgeClass(item.note)}">${item.note}</span></td>
        </tr>
      `;
    })
    .join("");

  document.getElementById("scheduleRows").innerHTML = rows;
}

function setupChecklist() {
  const form = document.getElementById("energyChecklist");
  form.innerHTML = checklistItems
    .map((item, index) => {
      const checked = index !== 2;
      return `
        <label>
          <input type="checkbox" ${checked ? "checked" : ""} />
          <span>${item}</span>
        </label>
      `;
    })
    .join("");

  const updateScore = () => {
    const checkboxes = [...form.querySelectorAll("input")];
    const checked = checkboxes.filter((input) => input.checked).length;
    const score = Math.round((checked / checkboxes.length) * 100);
    const status = score >= 86 ? "Sangat Baik" : score >= 70 ? "Baik" : "Perlu Perbaikan";
    const note =
      score >= 86
        ? "Pertahankan checklist akhir dan dokumentasi penggunaan tambahan."
        : "Tingkatkan pengecekan AC setelah sesi praktikum selesai.";

    document.getElementById("checklistScore").textContent = `${score}/100`;
    document.getElementById("checklistStatus").textContent = `Status: ${status}`;
    document.getElementById("checklistNote").textContent = `Rekomendasi: ${note}`;
    document.getElementById("scoreValue").textContent = `${score}/100`;
    document.getElementById("complianceValue").textContent = `${score}%`;
  };

  form.addEventListener("change", updateScore);
  updateScore();
}

function setupCharts() {
  const sharedOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#52605a",
          font: { family: "Inter", weight: "700" },
        },
      },
    },
  };

  new Chart(document.getElementById("energyChart"), {
    type: "line",
    data: {
      labels: ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"],
      datasets: [
        {
          label: "kWh",
          data: [15.2, 13.8, 12.4, 11.7, 10.9, 7.2, 4.5],
          borderColor: "#127a56",
          backgroundColor: "rgba(32, 177, 107, 0.16)",
          fill: true,
          tension: 0.38,
          pointBackgroundColor: "#127a56",
          pointRadius: 5,
        },
      ],
    },
    options: {
      ...sharedOptions,
      scales: {
        y: { beginAtZero: true, grid: { color: "#e7ece9" } },
        x: { grid: { display: false } },
      },
    },
  });

  new Chart(document.getElementById("deviceChart"), {
    type: "doughnut",
    data: {
      labels: ["AC", "PC", "Proyektor", "Lampu"],
      datasets: [
        {
          data: [45, 30, 15, 10],
          backgroundColor: ["#127a56", "#2f80ed", "#f59e0b", "#8aa39b"],
          borderColor: "#ffffff",
          borderWidth: 5,
        },
      ],
    },
    options: {
      ...sharedOptions,
      cutout: "62%",
    },
  });
}

function setupReportButton() {
  document.getElementById("generateReport").addEventListener("click", () => {
    alert("Laporan dummy berhasil dibuat. Versi backend dapat mengambil data dari MySQL untuk PDF/Excel.");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  setupHeader();
  setupDeviceRows();
  setupChecklist();
  setupCharts();
  setupReportButton();

  const today = dayNames[new Date().getDay()];
  const daySelect = document.getElementById("daySelect");
  daySelect.value = schedules[today] ? today : "Senin";
  setupSchedule(daySelect.value);
  daySelect.addEventListener("change", (event) => setupSchedule(event.target.value));

  const dateInput = document.querySelector('input[name="tanggal"]');
  dateInput.valueAsDate = new Date();
});
