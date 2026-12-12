
// ============================================
// KHOI TASK MANAGER - NOTION PREMIUM
// Student: Le Ngoc Khoi
// MSSV: CDCNTT18B16
// ============================================

"use strict";

const API_URL = "/api/tasks";

let allTasks = [];
let currentView = "table";
let datePicker = null;
let deleteTaskId = null;
let toastTimer = null;
let filterVersion = 0;

const $ = (id) => document.getElementById(id);

const STATUS = {
    pending: "Chưa thực hiện",
    "in-progress": "Đang thực hiện",
    completed: "Đã hoàn thành"
};

const PRIORITY = {
    low: "Thấp",
    medium: "Trung bình",
    high: "Cao"
};

const PRIORITY_ORDER = {
    high: 3,
    medium: 2,
    low: 1
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", async () => {
    initTheme();
    initDatePicker();
    initEvents();
    updateGreeting();
    updateCurrentDate();

    await loadTasks();

    setInterval(() => {
        updateGreeting();
        updateCurrentDate();
    }, 60000);
});

// ============================================
// API REQUEST
// ============================================

async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {})
        }
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(
            data?.message ||
            `Lỗi HTTP ${response.status}`
        );
    }

    return data;
}

// ============================================
// LOAD TASKS
// ============================================

async function loadTasks() {
    try {
        const data = await apiRequest(API_URL);

        allTasks = Array.isArray(data)
            ? data
            : Array.isArray(data?.data)
                ? data.data
                : [];

        updateStatistics();

        await applyFilters();

    } catch (error) {
        $("taskList").innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <h3>Không thể tải công việc</h3>
                <p>${escapeHTML(error.message)}</p>
                <br>
                <button class="btn btn-primary"
                    data-action="reload">
                    Thử lại
                </button>
            </div>
        `;

        showToast("Không thể kết nối API!", "error");
    }
}

// ============================================
// GREETING AND CURRENT DATE
// ============================================

function updateGreeting() {
    const hour = Number(
        new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            hourCycle: "h23",
            timeZone: "Asia/Ho_Chi_Minh"
        }).format(new Date())
    );

    let greeting = "";

    if (hour < 5) {
        greeting = "Chúc Khôi một đêm an lành!";
    } else if (hour < 11) {
        greeting = "Chào buổi sáng, Khôi!";
    } else if (hour < 13) {
        greeting = "Chào buổi trưa, Khôi!";
    } else if (hour < 18) {
        greeting = "Chào buổi chiều, Khôi!";
    } else {
        greeting = "Chào buổi tối, Khôi!";
    }

    $("greeting").textContent = greeting;
}

function updateCurrentDate() {
    $("currentDate").textContent =
        new Intl.DateTimeFormat("vi-VN", {
            weekday: "long",
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            timeZone: "Asia/Ho_Chi_Minh"
        }).format(new Date());
}

// ============================================
// STATISTICS
// ============================================

function updateStatistics() {
    const total = allTasks.length;

    const pending = allTasks.filter(
        task => task.status === "pending"
    ).length;

    const progress = allTasks.filter(
        task => task.status === "in-progress"
    ).length;

    const completed = allTasks.filter(
        task => task.status === "completed"
    ).length;

    const high = allTasks.filter(
        task => task.priority === "high"
    ).length;

    const percent = total
        ? Math.round(completed / total * 100)
        : 0;

    $("totalTasks").textContent = total;
    $("pendingTasks").textContent = pending;
    $("progressTasks").textContent = progress;
    $("completedTasks").textContent = completed;

    $("navTotal").textContent = total;
    $("navPending").textContent = pending;
    $("navProgress").textContent = progress;
    $("navCompleted").textContent = completed;
    $("navHigh").textContent = high;

    $("progressPercent").textContent = `${percent}%`;
    $("progressBar").style.width = `${percent}%`;

    $("progressText").textContent = total
        ? `Bạn đã hoàn thành ${completed}/${total} công việc.`
        : "Bạn chưa có công việc nào.";

    $("donutTotal").textContent = total;
    $("legendPending").textContent = pending;
    $("legendProgress").textContent = progress;
    $("legendCompleted").textContent = completed;

    updateDonutChart(total, pending, progress);
}

// ============================================
// DONUT CHART
// ============================================

function updateDonutChart(total, pending, progress) {
    const chart = $("donutChart");

    if (total === 0) {
        chart.style.background =
            "conic-gradient(var(--border) 0% 100%)";

        return;
    }

    const pendingPercent = pending / total * 100;

    const progressEnd =
        pendingPercent + progress / total * 100;

    chart.style.background = `
        conic-gradient(
            #d5bd8c 0% ${pendingPercent}%,
            #91acbc ${pendingPercent}% ${progressEnd}%,
            #81977c ${progressEnd}% 100%
        )
    `;
}

// ============================================
// SEARCH - VIETNAMESE WITHOUT ACCENTS
// ============================================

function normalizeText(value = "") {
    return String(value)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .trim();
}

// ============================================
// FILTER AND SORT
// ============================================

async function applyFilters() {
    const version = ++filterVersion;

    const keyword = normalizeText(
        $("searchInput").value
    );

    const status = $("statusFilter").value;
    const priority = $("priorityFilter").value;
    const sort = $("sortFilter").value;

    let tasks = [...allTasks];

    // Filter using RESTful API
    if (status || priority) {
        const params = new URLSearchParams();

        if (status) {
            params.set("status", status);
        }

        if (priority) {
            params.set("priority", priority);
        }

        try {
            const result = await apiRequest(
                `${API_URL}?${params.toString()}`
            );

            tasks = Array.isArray(result)
                ? result
                : result?.data || [];

        } catch (error) {
            // Local filtering if API request fails
            tasks = [...allTasks];
        }
    }

    // Ignore outdated filter requests
    if (version !== filterVersion) return;

    if (status) {
        tasks = tasks.filter(
            task => task.status === status
        );
    }

    if (priority) {
        tasks = tasks.filter(
            task => task.priority === priority
        );
    }

    if (keyword) {
        tasks = tasks.filter(task => {
            const title = normalizeText(task.title);
            const description = normalizeText(
                task.description
            );

            return title.includes(keyword) ||
                description.includes(keyword);
        });
    }

    switch (sort) {
        case "oldest":
            tasks.sort((a, b) =>
                new Date(a.createdAt) -
                new Date(b.createdAt)
            );
            break;

        case "deadline":
            tasks.sort((a, b) =>
                new Date(a.deadline) -
                new Date(b.deadline)
            );
            break;

        case "priority":
            tasks.sort((a, b) =>
                PRIORITY_ORDER[b.priority] -
                PRIORITY_ORDER[a.priority]
            );
            break;

        case "title":
            tasks.sort((a, b) =>
                a.title.localeCompare(b.title, "vi")
            );
            break;

        default:
            tasks.sort((a, b) =>
                new Date(b.createdAt) -
                new Date(a.createdAt)
            );
    }

    $("taskCount").textContent =
        `${tasks.length} công việc`;

    updateActiveNavigation();

    renderTasks(tasks);
}

// ============================================
// RENDER TASKS
// ============================================

function renderTasks(tasks) {
    if (tasks.length === 0) {
        $("taskList").innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-folder-open"></i>
                <h3>Không có công việc</h3>
                <p>Thêm công việc mới hoặc thay đổi bộ lọc.</p>
                <br>
                <button class="btn btn-primary"
                    data-action="add">
                    <i class="fa-solid fa-plus"></i>
                    Thêm công việc
                </button>
            </div>
        `;

        return;
    }

    if (currentView === "card") {
        renderCardView(tasks);
    } else if (currentView === "kanban") {
        renderKanbanView(tasks);
    } else {
        renderTableView(tasks);
    }
}

// ============================================
// TABLE VIEW
// ============================================

function renderTableView(tasks) {
    $("taskList").innerHTML = `
        <div class="table-wrapper">
            <table class="task-table">
                <thead>
                    <tr>
                        <th>Công việc</th>
                        <th>Thời hạn</th>
                        <th>Ưu tiên</th>
                        <th>Trạng thái</th>
                        <th>Thao tác</th>
                    </tr>
                </thead>

                <tbody>
                    ${tasks.map(task => `
                        <tr>
                            <td>
                                <div class="task-name">

                                    <input
                                        type="checkbox"
                                        class="task-checkbox"
                                        data-action="toggle"
                                        data-id="${escapeHTML(task._id)}"
                                        aria-label="Đổi trạng thái hoàn thành"
                                        ${task.status === "completed"
                                            ? "checked" : ""}
                                    >

                                    <div>
                                        <div class="task-title
                                            ${task.status === "completed"
                                                ? "completed-title" : ""}">
                                            ${escapeHTML(task.title)}
                                        </div>

                                        <div class="task-description">
                                            ${escapeHTML(
                                                truncate(
                                                    task.description ||
                                                    "Không có mô tả",
                                                    85
                                                )
                                            )}
                                        </div>
                                    </div>

                                </div>
                            </td>

                            <td>
                                ${renderDeadline(task)}
                            </td>

                            <td>
                                ${renderPriority(task.priority)}
                            </td>

                            <td>
                                ${renderStatus(task.status)}
                            </td>

                            <td>
                                ${renderActions(task._id)}
                            </td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
}

// ============================================
// CARD VIEW
// ============================================

function renderCardView(tasks) {
    $("taskList").innerHTML = `
        <div class="cards-grid">
            ${tasks.map(task =>
                createTaskCard(task)
            ).join("")}
        </div>
    `;
}

function createTaskCard(task) {
    return `
        <article class="task-card">

            <div class="task-card-header">

                ${renderPriority(task.priority)}

                <input
                    type="checkbox"
                    class="task-checkbox"
                    data-action="toggle"
                    data-id="${escapeHTML(task._id)}"
                    aria-label="Đổi trạng thái hoàn thành"
                    ${task.status === "completed"
                        ? "checked" : ""}
                >

            </div>

            <h3 class="${task.status === "completed"
                ? "completed-title" : ""}">
                ${escapeHTML(task.title)}
            </h3>

            <p class="task-description">
                ${escapeHTML(
                    truncate(
                        task.description || "Không có mô tả",
                        120
                    )
                )}
            </p>

            <div class="task-meta">
                ${renderStatus(task.status)}
            </div>

            <div class="task-card-footer">
                ${renderDeadline(task)}
                ${renderActions(task._id)}
            </div>

        </article>
    `;
}

// ============================================
// KANBAN VIEW
// ============================================

function renderKanbanView(tasks) {
    const columns = [
        {
            status: "pending",
            title: "Chưa thực hiện",
            dot: "pending-dot"
        },
        {
            status: "in-progress",
            title: "Đang thực hiện",
            dot: "progress-dot"
        },
        {
            status: "completed",
            title: "Đã hoàn thành",
            dot: "completed-dot"
        }
    ];

    $("taskList").innerHTML = `
        <div class="kanban-board">

            ${columns.map(column => {
                const items = tasks.filter(
                    task => task.status === column.status
                );

                return `
                    <section class="kanban-column">

                        <div class="kanban-header">
                            <span class="legend-dot ${column.dot}">
                            </span>

                            <h3>${column.title}</h3>

                            <span class="kanban-count">
                                ${items.length}
                            </span>
                        </div>

                        ${items.length
                            ? items.map(createTaskCard).join("")
                            : `
                                <div class="kanban-empty">
                                    Không có công việc
                                </div>
                            `
                        }

                    </section>
                `;
            }).join("")}

        </div>
    `;
}

// ============================================
// STATUS AND PRIORITY BADGES
// ============================================

function renderStatus(status) {
    const icons = {
        pending: "fa-regular fa-circle",
        "in-progress": "fa-regular fa-clock",
        completed: "fa-regular fa-circle-check"
    };

    const safeStatus = Object.hasOwn(STATUS, status)
        ? status
        : "pending";

    return `
        <span class="status-badge status-${safeStatus}">
            <i class="${icons[safeStatus]}"></i>
            ${STATUS[safeStatus]}
        </span>
    `;
}

function renderPriority(priority) {
    const safePriority = Object.hasOwn(PRIORITY, priority)
        ? priority
        : "medium";

    return `
        <span class="priority-badge priority-${safePriority}">
            <i class="fa-solid fa-flag"></i>
            ${PRIORITY[safePriority]}
        </span>
    `;
}

// ============================================
// DEADLINE
// ============================================

function localDateValue(date = new Date()) {
    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Ho_Chi_Minh",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(date);

    const get = type =>
        parts.find(part => part.type === type)?.value;

    return `${get("year")}-${get("month")}-${get("day")}`;
}

function formatDate(value) {
    if (!value) return "Chưa có thời hạn";

    const date = String(value).slice(0, 10);

    if (!isValidISODate(date)) {
        return "Ngày không hợp lệ";
    }

    const [year, month, day] = date.split("-");

    return `${day}/${month}/${year}`;
}

function formatDateTime(value) {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "—";
    }

    return new Intl.DateTimeFormat("vi-VN", {
        dateStyle: "short",
        timeStyle: "short",
        timeZone: "Asia/Ho_Chi_Minh"
    }).format(date);
}

function renderDeadline(task) {
    const deadline = String(
        task.deadline || ""
    ).slice(0, 10);

    const today = localDateValue();

    let className = "deadline";
    let label = "";

    if (
        task.status !== "completed" &&
        isValidISODate(deadline)
    ) {
        const days = Math.round(
            (Date.parse(deadline) - Date.parse(today))
            / 86400000
        );

        if (days < 0) {
            className += " overdue";
            label = " · Quá hạn";
        } else if (days === 0) {
            className += " due-soon";
            label = " · Hôm nay";
        } else if (days <= 3) {
            className += " due-soon";
            label = " · Sắp đến hạn";
        }
    }

    return `
        <span class="${className}">
            <i class="fa-regular fa-calendar"></i>
            ${formatDate(deadline)}${label}
        </span>
    `;
}

// ============================================
// ACTION BUTTONS
// ============================================

function renderActions(id) {
    const safeId = escapeHTML(id);

    return `
        <div class="task-actions">

            <button
                class="action-btn"
                data-action="detail"
                data-id="${safeId}"
                title="Xem chi tiết"
                aria-label="Xem chi tiết">
                <i class="fa-regular fa-eye"></i>
            </button>

            <button
                class="action-btn"
                data-action="edit"
                data-id="${safeId}"
                title="Chỉnh sửa"
                aria-label="Chỉnh sửa">
                <i class="fa-regular fa-pen-to-square"></i>
            </button>

            <button
                class="action-btn delete-btn"
                data-action="delete"
                data-id="${safeId}"
                title="Xóa công việc"
                aria-label="Xóa công việc">
                <i class="fa-regular fa-trash-can"></i>
            </button>

        </div>
    `;
}

// ============================================
// DATE PICKER - DD/MM/YYYY
// ============================================

function initDatePicker() {
    const input = $("deadline");

    if (typeof window.flatpickr !== "function") {
        input.placeholder = "dd/mm/yyyy";
        return;
    }

    datePicker = flatpickr(input, {
        locale: flatpickr.l10ns.vn ||
            flatpickr.l10ns.default,

        dateFormat: "Y-m-d",
        altInput: true,
        altFormat: "d/m/Y",
        altInputClass: "date-display-input",

        disableMobile: true,
        allowInput: false,
        static: true,
        clickOpens: true,

        onReady: function (_, __, instance) {
            if (instance.altInput) {
                instance.altInput.placeholder =
                    "dd/mm/yyyy";

                instance.altInput.setAttribute(
                    "aria-label",
                    "Thời hạn ngày tháng năm"
                );
            }
        },

        onOpen: function (_, __, instance) {
            requestAnimationFrame(() => {
                instance.calendarContainer.scrollIntoView({
                    block: "nearest",
                    behavior: "smooth"
                });
            });
        }
    });
}

function setDeadline(value) {
    const date = String(value || "").slice(0, 10);

    if (datePicker) {
        if (isValidISODate(date)) {
            datePicker.setDate(date, false, "Y-m-d");
        } else {
            datePicker.clear();
        }
    } else {
        $("deadline").value = isValidISODate(date)
            ? formatDate(date)
            : "";
    }
}

function getDeadlineValue() {
    if (datePicker) {
        return datePicker.input.value;
    }

    const value = $("deadline").value.trim();

    if (/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
        const [day, month, year] = value.split("/");

        return `${year}-${month}-${day}`;
    }

    return value;
}

function isValidISODate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const date = new Date(`${value}T00:00:00Z`);

    return !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value;
}

// ============================================
// ADD TASK MODAL
// ============================================

function openAddModal() {
    $("taskForm").reset();

    $("taskId").value = "";
    $("modalTitle").textContent = "Thêm công việc";
    $("priority").value = "medium";
    $("status").value = "pending";

    setDeadline(localDateValue());

    $("taskModal").showModal();

    $("title").focus();
}

// ============================================
// EDIT TASK MODAL
// ============================================

async function openEditModal(id) {
    try {
        const result = await apiRequest(
            `${API_URL}/${encodeURIComponent(id)}`
        );

        const task = result?.data || result;

        $("taskId").value = task._id;
        $("modalTitle").textContent =
            "Chỉnh sửa công việc";

        $("title").value = task.title || "";
        $("description").value =
            task.description || "";

        $("priority").value =
            task.priority || "medium";

        $("status").value =
            task.status || "pending";

        setDeadline(task.deadline);

        $("taskModal").showModal();

    } catch (error) {
        showToast(error.message, "error");
    }
}

function closeTaskModal() {
    if (datePicker) {
        datePicker.close();
    }

    $("taskModal").close();
}

// ============================================
// CREATE AND UPDATE TASK
// ============================================

async function saveTask(event) {
    event.preventDefault();

    const id = $("taskId").value;

    const title = $("title").value.trim();

    const description =
        $("description").value.trim();

    const deadline = getDeadlineValue();

    const priority = $("priority").value;
    const status = $("status").value;

    if (!title) {
        showToast(
            "Vui lòng nhập tên công việc!",
            "error"
        );

        $("title").focus();
        return;
    }

    if (!isValidISODate(deadline)) {
        showToast(
            "Vui lòng chọn ngày hợp lệ!",
            "error"
        );

        return;
    }

    const payload = {
        title,
        description,
        deadline,
        priority,
        status
    };

    const saveBtn = $("saveBtn");

    saveBtn.disabled = true;

    saveBtn.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        Đang lưu...
    `;

    try {
        await apiRequest(
            id
                ? `${API_URL}/${encodeURIComponent(id)}`
                : API_URL,
            {
                method: id ? "PUT" : "POST",
                body: JSON.stringify(payload)
            }
        );

        closeTaskModal();

        showToast(
            id
                ? "Cập nhật công việc thành công!"
                : "Thêm công việc thành công!"
        );

        await loadTasks();

    } catch (error) {
        showToast(error.message, "error");

    } finally {
        saveBtn.disabled = false;

        saveBtn.innerHTML = `
            <i class="fa-solid fa-check"></i>
            Lưu công việc
        `;
    }
}

// ============================================
// TASK DETAIL
// ============================================

async function openDetailModal(id) {
    try {
        const result = await apiRequest(
            `${API_URL}/${encodeURIComponent(id)}`
        );

        const task = result?.data || result;

        $("detailContent").innerHTML = `
            <h3 class="detail-title">
                ${escapeHTML(task.title)}
            </h3>

            <div class="task-meta">
                ${renderPriority(task.priority)}
                ${renderStatus(task.status)}
            </div>

            <p class="detail-label">Mô tả công việc</p>

            <div class="detail-description">
                ${escapeHTML(
                    task.description || "Không có mô tả."
                )}
            </div>

            <div class="detail-row">
                <span>Thời hạn</span>
                ${renderDeadline(task)}
            </div>

            <div class="detail-row">
                <span>Ngày tạo</span>
                <strong>
                    ${formatDateTime(task.createdAt)}
                </strong>
            </div>

            <div class="detail-row">
                <span>Cập nhật gần nhất</span>
                <strong>
                    ${formatDateTime(task.updatedAt)}
                </strong>
            </div>

            <div class="modal-actions">

                <button class="btn btn-secondary"
                    data-action="close-detail">
                    Đóng
                </button>

                <button class="btn btn-primary"
                    data-action="edit-detail"
                    data-id="${escapeHTML(task._id)}">
                    <i class="fa-regular fa-pen-to-square"></i>
                    Chỉnh sửa
                </button>

            </div>
        `;

        $("detailModal").showModal();

    } catch (error) {
        showToast(error.message, "error");
    }
}

// ============================================
// DELETE TASK
// ============================================

function openDeleteModal(id) {
    deleteTaskId = id;

    const task = allTasks.find(
        item => item._id === id
    );

    $("deleteModal").querySelector("p").textContent =
        `Bạn có chắc muốn xóa "${task?.title || "công việc này"}"? Thao tác này không thể hoàn tác.`;

    $("deleteModal").showModal();
}

async function confirmDeleteTask() {
    if (!deleteTaskId) return;

    const id = deleteTaskId;

    const button = $("confirmDeleteBtn");

    button.disabled = true;

    try {
        await apiRequest(
            `${API_URL}/${encodeURIComponent(id)}`,
            {
                method: "DELETE"
            }
        );

        $("deleteModal").close();

        deleteTaskId = null;

        showToast("Đã xóa công việc thành công!");

        await loadTasks();

    } catch (error) {
        showToast(error.message, "error");

    } finally {
        button.disabled = false;
    }
}

// ============================================
// QUICK COMPLETE
// ============================================

async function toggleTask(id, checkbox) {
    const task = allTasks.find(
        item => item._id === id
    );

    if (!task) return;

    const newStatus = checkbox.checked
        ? "completed"
        : "pending";

    checkbox.disabled = true;

    try {
        await apiRequest(
            `${API_URL}/${encodeURIComponent(id)}`,
            {
                method: "PUT",

                body: JSON.stringify({
                    title: task.title,
                    description: task.description || "",
                    deadline: task.deadline,
                    priority: task.priority,
                    status: newStatus
                })
            }
        );

        showToast(
            newStatus === "completed"
                ? "Tuyệt vời! Đã hoàn thành công việc."
                : "Đã chuyển về chưa thực hiện."
        );

        await loadTasks();

    } catch (error) {
        checkbox.checked =
            task.status === "completed";

        showToast(error.message, "error");

    } finally {
        checkbox.disabled = false;
    }
}

// ============================================
// VIEW SWITCH
// ============================================

function switchView(view) {
    currentView = view;

    $("tableView").classList.toggle(
        "active",
        view === "table"
    );

    $("cardView").classList.toggle(
        "active",
        view === "card"
    );

    $("kanbanView").classList.toggle(
        "active",
        view === "kanban"
    );

    applyFilters();
}

// ============================================
// SIDEBAR NAVIGATION
// ============================================

function selectNavigation(filter) {
    $("statusFilter").value = "";
    $("priorityFilter").value = "";
    $("searchInput").value = "";

    if (filter === "high") {
        $("priorityFilter").value = "high";

    } else if (filter !== "all") {
        $("statusFilter").value = filter;
    }

    $("sidebar").classList.remove("open");

    applyFilters();

    if (filter !== "all") {
        document.querySelector(".task-section")
            .scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
    } else {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}

function updateActiveNavigation() {
    const status = $("statusFilter").value;
    const priority = $("priorityFilter").value;

    let active = "all";

    if (status && !priority) {
        active = status;
    } else if (priority === "high" && !status) {
        active = "high";
    } else if (status || priority) {
        active = "";
    }

    document.querySelectorAll("[data-filter]")
        .forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === active
            );
        });
}

function resetFilters() {
    $("searchInput").value = "";
    $("statusFilter").value = "";
    $("priorityFilter").value = "";
    $("sortFilter").value = "newest";

    applyFilters();

    showToast("Đã đặt lại bộ lọc.");
}

// ============================================
// DARK MODE
// ============================================

function initTheme() {
    const theme = localStorage.getItem(
        "khoi-task-theme"
    ) || "light";

    document.body.classList.toggle(
        "dark",
        theme === "dark"
    );

    updateThemeButton();
}

function toggleTheme() {
    const dark = document.body.classList.toggle(
        "dark"
    );

    localStorage.setItem(
        "khoi-task-theme",
        dark ? "dark" : "light"
    );

    updateThemeButton();

    showToast(
        dark
            ? "Đã bật chế độ tối."
            : "Đã bật chế độ sáng."
    );
}

function updateThemeButton() {
    const dark = document.body.classList.contains(
        "dark"
    );

    $("themeBtn").innerHTML = dark
        ? `
            <i class="fa-regular fa-sun"></i>
            Chế độ sáng
        `
        : `
            <i class="fa-regular fa-moon"></i>
            Chế độ tối
        `;
}

// ============================================
// TOAST NOTIFICATION
// ============================================

function showToast(message, type = "success") {
    const toast = $("toast");

    clearTimeout(toastTimer);

    toast.className = "toast";

    if (type === "error") {
        toast.classList.add("error");
    }

    toast.innerHTML = `
        <i class="fa-solid ${
            type === "error"
                ? "fa-circle-exclamation"
                : "fa-circle-check"
        }"></i>

        <span>${escapeHTML(message)}</span>
    `;

    toast.classList.add("show");

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3500);
}

// ============================================
// UTILITIES
// ============================================

function escapeHTML(value = "") {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function truncate(value, maxLength = 100) {
    const text = String(value || "");

    return text.length > maxLength
        ? text.slice(0, maxLength) + "..."
        : text;
}

// ============================================
// EVENT LISTENERS
// ============================================

function initEvents() {

    // Add task
    $("addBtn").addEventListener(
        "click",
        openAddModal
    );

    // Modal controls
    $("closeModalBtn").addEventListener(
        "click",
        closeTaskModal
    );

    $("cancelBtn").addEventListener(
        "click",
        closeTaskModal
    );

    $("taskForm").addEventListener(
        "submit",
        saveTask
    );

    $("closeDetailBtn").addEventListener(
        "click",
        () => $("detailModal").close()
    );

    // Delete confirmation
    $("cancelDeleteBtn").addEventListener(
        "click",
        () => {
            deleteTaskId = null;
            $("deleteModal").close();
        }
    );

    $("confirmDeleteBtn").addEventListener(
        "click",
        confirmDeleteTask
    );

    // Search debounce
    let searchTimer;

    $("searchInput").addEventListener(
        "input",
        () => {
            clearTimeout(searchTimer);

            searchTimer = setTimeout(
                applyFilters,
                200
            );
        }
    );

    // Filters
    $("statusFilter").addEventListener(
        "change",
        applyFilters
    );

    $("priorityFilter").addEventListener(
        "change",
        applyFilters
    );

    $("sortFilter").addEventListener(
        "change",
        applyFilters
    );

    $("resetBtn").addEventListener(
        "click",
        resetFilters
    );

    // View buttons
    $("tableView").addEventListener(
        "click",
        () => switchView("table")
    );

    $("cardView").addEventListener(
        "click",
        () => switchView("card")
    );

    $("kanbanView").addEventListener(
        "click",
        () => switchView("kanban")
    );

    // Navigation
    document.querySelectorAll("[data-filter]")
        .forEach(button => {
            button.addEventListener("click", () => {
                selectNavigation(
                    button.dataset.filter
                );
            });
        });

    // Theme
    $("themeBtn").addEventListener(
        "click",
        toggleTheme
    );

    // Mobile sidebar
    $("menuBtn").addEventListener(
        "click",
        () => {
            $("sidebar").classList.toggle("open");
        }
    );

    document.addEventListener("click", event => {
        if (
            window.innerWidth <= 1000 &&
            $("sidebar").classList.contains("open") &&
            !$("sidebar").contains(event.target) &&
            !$("menuBtn").contains(event.target)
        ) {
            $("sidebar").classList.remove("open");
        }
    });

    // Task action delegation
    $("taskList").addEventListener(
        "click",
        event => {
            const button = event.target.closest(
                "button[data-action]"
            );

            if (!button) return;

            const action = button.dataset.action;
            const id = button.dataset.id;

            switch (action) {
                case "detail":
                    openDetailModal(id);
                    break;

                case "edit":
                    openEditModal(id);
                    break;

                case "delete":
                    openDeleteModal(id);
                    break;

                case "add":
                    openAddModal();
                    break;

                case "reload":
                    loadTasks();
                    break;
            }
        }
    );

    // Quick completion checkbox
    $("taskList").addEventListener(
        "change",
        event => {
            const checkbox = event.target;

            if (checkbox.dataset.action === "toggle") {
                toggleTask(
                    checkbox.dataset.id,
                    checkbox
                );
            }
        }
    );

    // Detail modal actions
    $("detailContent").addEventListener(
        "click",
        event => {
            const button = event.target.closest(
                "[data-action]"
            );

            if (!button) return;

            if (
                button.dataset.action === "close-detail"
            ) {
                $("detailModal").close();
            }

            if (
                button.dataset.action === "edit-detail"
            ) {
                $("detailModal").close();

                openEditModal(button.dataset.id);
            }
        }
    );

    // Close dialogs when clicking outside
    ["taskModal", "detailModal", "deleteModal"]
        .forEach(id => {
            const dialog = $(id);

            dialog.addEventListener("click", event => {
                if (event.target !== dialog) return;

                const rect = dialog.getBoundingClientRect();

                const outside =
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom;

                if (outside) {
                    if (id === "taskModal") {
                        closeTaskModal();
                    } else {
                        dialog.close();
                    }
                }
            });
        });

    $("taskModal").addEventListener(
        "close",
        () => {
            if (datePicker) datePicker.close();
        }
    );

    $("deleteModal").addEventListener(
        "close",
        () => {
            deleteTaskId = null;
        }
    );
}
