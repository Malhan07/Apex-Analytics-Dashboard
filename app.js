/**
 * Apex Analytics Dashboard Application Logic
 * Modular vanilla JavaScript (ES6+)
 */

// ==========================================
// 1. Initial State & Sample Data
// ==========================================

const INITIAL_RECORDS = [
  {
    id: "rec-101",
    name: "Alex Morgan",
    email: "alex.morgan@apex.io",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80",
    role: "Engineering",
    status: "Active",
    revenue: 28400,
    joinedDate: "2025-01-15"
  },
  {
    id: "rec-102",
    name: "Sophia Chen",
    email: "sophia.chen@apex.io",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80",
    role: "Product",
    status: "Active",
    revenue: 34200,
    joinedDate: "2024-11-20"
  },
  {
    id: "rec-103",
    name: "Marcus Vance",
    email: "marcus.vance@apex.io",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80",
    role: "Design",
    status: "Pending",
    revenue: 14800,
    joinedDate: "2025-02-04"
  },
  {
    id: "rec-104",
    name: "Emma Watson",
    email: "emma.w@apex.io",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
    role: "Marketing",
    status: "Active",
    revenue: 19500,
    joinedDate: "2024-09-12"
  },
  {
    id: "rec-105",
    name: "Liam O'Connor",
    email: "liam.oc@apex.io",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    role: "Sales",
    status: "Active",
    revenue: 41200,
    joinedDate: "2024-08-30"
  },
  {
    id: "rec-106",
    name: "Aaliyah Patel",
    email: "aaliyah.p@apex.io",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    role: "Engineering",
    status: "Inactive",
    revenue: 8900,
    joinedDate: "2024-05-18"
  },
  {
    id: "rec-107",
    name: "David Kim",
    email: "david.kim@apex.io",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    role: "Executive",
    status: "Active",
    revenue: 56000,
    joinedDate: "2024-01-10"
  },
  {
    id: "rec-108",
    name: "Olivia Sterling",
    email: "olivia.s@apex.io",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80",
    role: "Design",
    status: "Active",
    revenue: 17300,
    joinedDate: "2025-01-28"
  },
  {
    id: "rec-109",
    name: "Lucas Bennett",
    email: "lucas.b@apex.io",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80",
    role: "Product",
    status: "Suspended",
    revenue: 4200,
    joinedDate: "2024-06-22"
  },
  {
    id: "rec-110",
    name: "Isabella Rossi",
    email: "isabella.r@apex.io",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80",
    role: "Marketing",
    status: "Active",
    revenue: 22400,
    joinedDate: "2024-10-05"
  },
  {
    id: "rec-111",
    name: "Noah Jackson",
    email: "noah.j@apex.io",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=80",
    role: "Engineering",
    status: "Active",
    revenue: 31000,
    joinedDate: "2024-03-14"
  },
  {
    id: "rec-112",
    name: "Chloe Dupont",
    email: "chloe.d@apex.io",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
    role: "Sales",
    status: "Pending",
    revenue: 12600,
    joinedDate: "2025-02-11"
  }
];

class DashboardApp {
  constructor() {
    this.records = this.loadRecords();
    this.selectedIds = new Set();
    this.filterState = {
      search: "",
      status: "ALL",
      role: "ALL",
      sortBy: "name",
      sortOrder: "asc",
      currentPage: 1,
      pageSize: 8
    };

    this.pendingDeleteId = null;
    this.isBulkDelete = false;

    this.initElements();
    this.initTheme();
    this.initEventListeners();
    this.render();
  }

  // Load records from localStorage or initial dataset
  loadRecords() {
    try {
      const saved = localStorage.getItem("apex_dashboard_records");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn("Could not load from localStorage, using defaults", e);
    }
    return [...INITIAL_RECORDS];
  }

  saveRecords() {
    try {
      localStorage.setItem("apex_dashboard_records", JSON.stringify(this.records));
    } catch (e) {
      console.warn("Could not save to localStorage", e);
    }
  }

  // ==========================================
  // 2. DOM Elements Initialization
  // ==========================================
  initElements() {
    // Theme
    this.themeToggleBtn = document.getElementById("theme-toggle-btn");
    this.themeSunIcon = document.getElementById("theme-sun-icon");
    this.themeMoonIcon = document.getElementById("theme-moon-icon");

    // Search & Filters
    this.globalSearchInput = document.getElementById("global-search-input");
    this.tableSearchInput = document.getElementById("table-search-input");
    this.clearSearchBtn = document.getElementById("clear-search-btn");
    this.statusFilterSelect = document.getElementById("status-filter-select");
    this.roleFilterSelect = document.getElementById("role-filter-select");
    this.resetFiltersBtn = document.getElementById("reset-filters-btn");
    this.pageSizeSelect = document.getElementById("page-size-select");

    // Metrics
    this.metricUsers = document.getElementById("metric-users-count");
    this.metricRevenue = document.getElementById("metric-revenue-amount");
    this.metricGrowth = document.getElementById("metric-growth-rate");
    this.metricTasks = document.getElementById("metric-tasks-count");

    // Table & Selection
    this.tableBody = document.getElementById("table-body");
    this.selectAllCheckbox = document.getElementById("select-all-checkbox");
    this.tableEmptyState = document.getElementById("table-empty-state");
    this.emptyStateResetBtn = document.getElementById("empty-state-reset-btn");
    this.recordsTotalBadge = document.getElementById("records-total-badge");
    this.paginationInfo = document.getElementById("pagination-info");
    this.paginationControls = document.getElementById("pagination-controls");

    // Bulk actions
    this.bulkActionsBar = document.getElementById("bulk-actions-bar");
    this.selectedCountLabel = document.getElementById("selected-count-label");
    this.bulkActivateBtn = document.getElementById("bulk-activate-btn");
    this.bulkDeleteBtn = document.getElementById("bulk-delete-btn");
    this.bulkClearBtn = document.getElementById("bulk-clear-btn");

    // Modals & Form
    this.memberModal = document.getElementById("member-modal");
    this.modalBackdrop = document.getElementById("modal-backdrop");
    this.modalTitle = document.getElementById("modal-title");
    this.memberForm = document.getElementById("member-form");
    this.formRecordId = document.getElementById("form-record-id");
    this.formName = document.getElementById("form-name");
    this.formEmail = document.getElementById("form-email");
    this.formRole = document.getElementById("form-role");
    this.formStatus = document.getElementById("form-status");
    this.formRevenue = document.getElementById("form-revenue");
    this.openAddModalBtn = document.getElementById("open-add-modal-btn");
    this.modalCloseBtn = document.getElementById("modal-close-btn");
    this.modalCancelBtn = document.getElementById("modal-cancel-btn");

    // Delete Modal
    this.deleteModal = document.getElementById("delete-modal");
    this.deleteModalBackdrop = document.getElementById("delete-modal-backdrop");
    this.deleteConfirmBtn = document.getElementById("delete-confirm-btn");
    this.deleteCancelBtn = document.getElementById("delete-cancel-btn");
    this.deleteModalMessage = document.getElementById("delete-modal-message");

    // Toast Container & Action Buttons
    this.toastContainer = document.getElementById("toast-container");
    this.exportCsvBtn = document.getElementById("export-csv-btn");
    this.notificationsBtn = document.getElementById("notifications-btn");
  }

  // ==========================================
  // 3. Theme Manager
  // ==========================================
  initTheme() {
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    const isDark = savedTheme ? savedTheme === "dark" : systemPrefersDark;
    this.setTheme(isDark);

    // Listen for OS theme changes if user hasn't explicitly set preference
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      if (!localStorage.getItem("theme")) {
        this.setTheme(e.matches);
      }
    });
  }

  setTheme(isDark) {
    if (isDark) {
      document.documentElement.classList.add("dark");
      this.themeSunIcon.classList.remove("hidden");
      this.themeMoonIcon.classList.add("hidden");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      this.themeSunIcon.classList.add("hidden");
      this.themeMoonIcon.classList.remove("hidden");
      localStorage.setItem("theme", "light");
    }
  }

  toggleTheme() {
    const isDark = document.documentElement.classList.contains("dark");
    this.setTheme(!isDark);
    this.showToast(`Switched to ${!isDark ? "Dark" : "Light"} mode`, "info");
  }

  // ==========================================
  // 4. Event Listeners
  // ==========================================
  initEventListeners() {
    // Theme Toggle
    this.themeToggleBtn.addEventListener("click", () => this.toggleTheme());

    // Search synchronization
    const handleSearch = (val) => {
      this.filterState.search = val.trim();
      this.filterState.currentPage = 1;
      this.globalSearchInput.value = val;
      this.tableSearchInput.value = val;
      this.clearSearchBtn.classList.toggle("hidden", val.length === 0);
      this.render();
    };

    this.globalSearchInput.addEventListener("input", (e) => handleSearch(e.target.value));
    this.tableSearchInput.addEventListener("input", (e) => handleSearch(e.target.value));
    this.clearSearchBtn.addEventListener("click", () => handleSearch(""));

    // Global keyboard shortcut (Ctrl+K or /) to focus search
    window.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        this.globalSearchInput.focus();
      } else if (e.key === "/" && document.activeElement !== this.globalSearchInput && document.activeElement !== this.tableSearchInput && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
        e.preventDefault();
        this.tableSearchInput.focus();
      } else if (e.key === "Escape") {
        this.closeModals();
      }
    });

    // Filter dropdowns
    this.statusFilterSelect.addEventListener("change", (e) => {
      this.filterState.status = e.target.value;
      this.filterState.currentPage = 1;
      this.render();
    });

    this.roleFilterSelect.addEventListener("change", (e) => {
      this.filterState.role = e.target.value;
      this.filterState.currentPage = 1;
      this.render();
    });

    // Reset filters
    const resetAllFilters = () => {
      this.filterState.search = "";
      this.filterState.status = "ALL";
      this.filterState.role = "ALL";
      this.filterState.currentPage = 1;
      this.globalSearchInput.value = "";
      this.tableSearchInput.value = "";
      this.statusFilterSelect.value = "ALL";
      this.roleFilterSelect.value = "ALL";
      this.clearSearchBtn.classList.add("hidden");
      this.render();
      this.showToast("Filters reset to default", "info");
    };

    this.resetFiltersBtn.addEventListener("click", resetAllFilters);
    this.emptyStateResetBtn.addEventListener("click", resetAllFilters);

    // Page size change
    this.pageSizeSelect.addEventListener("change", (e) => {
      this.filterState.pageSize = parseInt(e.target.value, 10);
      this.filterState.currentPage = 1;
      this.render();
    });

    // Table Header Sorting
    document.querySelectorAll("th[data-sort]").forEach((th) => {
      th.addEventListener("click", () => {
        const column = th.getAttribute("data-sort");
        if (this.filterState.sortBy === column) {
          this.filterState.sortOrder = this.filterState.sortOrder === "asc" ? "desc" : "asc";
        } else {
          this.filterState.sortBy = column;
          this.filterState.sortOrder = "asc";
        }
        this.render();
      });
    });

    // Select all checkbox
    this.selectAllCheckbox.addEventListener("change", (e) => {
      const currentPaginated = this.getProcessedData().paginated;
      if (e.target.checked) {
        currentPaginated.forEach((r) => this.selectedIds.add(r.id));
      } else {
        currentPaginated.forEach((r) => this.selectedIds.delete(r.id));
      }
      this.updateSelectionUI();
    });

    // Bulk actions
    this.bulkClearBtn.addEventListener("click", () => {
      this.selectedIds.clear();
      this.updateSelectionUI();
    });

    this.bulkActivateBtn.addEventListener("click", () => {
      if (this.selectedIds.size === 0) return;
      this.records.forEach((r) => {
        if (this.selectedIds.has(r.id)) {
          r.status = "Active";
        }
      });
      const count = this.selectedIds.size;
      this.selectedIds.clear();
      this.saveRecords();
      this.render();
      this.showToast(`Updated ${count} member(s) to Active status`, "success");
    });

    this.bulkDeleteBtn.addEventListener("click", () => {
      if (this.selectedIds.size === 0) return;
      this.isBulkDelete = true;
      this.deleteModalMessage.textContent = `Are you sure you want to delete all ${this.selectedIds.size} selected member record(s)?`;
      this.openDeleteModal();
    });

    // Add / Edit Modal Controls
    this.openAddModalBtn.addEventListener("click", () => this.openMemberModal());
    this.modalCloseBtn.addEventListener("click", () => this.closeMemberModal());
    this.modalCancelBtn.addEventListener("click", () => this.closeMemberModal());
    this.modalBackdrop.addEventListener("click", () => this.closeMemberModal());

    this.memberForm.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleFormSubmit();
    });

    // Delete Modal Controls
    this.deleteCancelBtn.addEventListener("click", () => this.closeDeleteModal());
    this.deleteModalBackdrop.addEventListener("click", () => this.closeDeleteModal());
    this.deleteConfirmBtn.addEventListener("click", () => this.confirmDelete());

    // Export CSV
    this.exportCsvBtn.addEventListener("click", () => this.exportToCSV());

    // Notifications Button
    this.notificationsBtn.addEventListener("click", () => {
      this.showToast("All background sync tasks completed with 0 errors.", "info");
    });
  }

  // ==========================================
  // 5. Data Processing (Filter, Sort, Paginate)
  // ==========================================
  getProcessedData() {
    let result = [...this.records];

    // Search filter
    if (this.filterState.search) {
      const q = this.filterState.search.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q) ||
          r.role.toLowerCase().includes(q) ||
          r.status.toLowerCase().includes(q)
      );
    }

    // Status filter
    if (this.filterState.status !== "ALL") {
      result = result.filter((r) => r.status.toLowerCase() === this.filterState.status.toLowerCase());
    }

    // Role filter
    if (this.filterState.role !== "ALL") {
      result = result.filter((r) => r.role.toLowerCase() === this.filterState.role.toLowerCase());
    }

    // Sort
    const { sortBy, sortOrder } = this.filterState;
    result.sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];

      if (typeof valA === "string") {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }

      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    // Pagination calculations
    const totalCount = result.length;
    const totalPages = Math.max(1, Math.ceil(totalCount / this.filterState.pageSize));
    
    // Boundary check for current page
    if (this.filterState.currentPage > totalPages) {
      this.filterState.currentPage = totalPages;
    }

    const startIndex = (this.filterState.currentPage - 1) * this.filterState.pageSize;
    const endIndex = Math.min(startIndex + this.filterState.pageSize, totalCount);
    const paginated = result.slice(startIndex, endIndex);

    return {
      filteredTotal: totalCount,
      totalPages,
      startIndex,
      endIndex,
      paginated
    };
  }

  // ==========================================
  // 6. Rendering Logic
  // ==========================================
  render() {
    this.renderMetrics();
    this.renderTable();
    this.renderSortIndicators();
    this.renderPagination();
    this.updateSelectionUI();
  }

  // Metric cards calculations
  renderMetrics() {
    const totalUsers = this.records.length;
    const totalRevenue = this.records.reduce((acc, curr) => acc + (Number(curr.revenue) || 0), 0);
    const activeMembers = this.records.filter((r) => r.status === "Active").length;
    const activeRate = totalUsers > 0 ? ((activeMembers / totalUsers) * 100).toFixed(1) : "0.0";

    this.metricUsers.textContent = (24500 + totalUsers).toLocaleString();
    this.metricRevenue.textContent = `$${totalRevenue.toLocaleString()}`;
    this.metricGrowth.textContent = `${activeRate}%`;
    this.metricTasks.textContent = (activeMembers * 115).toLocaleString();
  }

  // Render Table Rows
  renderTable() {
    const { filteredTotal, startIndex, endIndex, paginated } = this.getProcessedData();

    this.recordsTotalBadge.textContent = `${filteredTotal} ${filteredTotal === 1 ? "record" : "records"}`;

    if (filteredTotal === 0) {
      this.tableBody.innerHTML = "";
      this.tableEmptyState.classList.remove("hidden");
      this.tableEmptyState.classList.add("flex");
      return;
    }

    this.tableEmptyState.classList.add("hidden");
    this.tableEmptyState.classList.remove("flex");

    const rowsHtml = paginated
      .map((r) => {
        const isSelected = this.selectedIds.has(r.id);
        const statusBadge = this.getStatusBadgeMarkup(r.status);
        const roleBadge = this.getRoleBadgeMarkup(r.role);
        const formattedRevenue = `$${(Number(r.revenue) || 0).toLocaleString()}`;
        const formattedDate = this.formatDate(r.joinedDate);

        return `
          <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/60 transition-colors ${isSelected ? "bg-brand-50/50 dark:bg-brand-950/30" : ""}" data-id="${r.id}">
            <td class="py-3.5 pl-5 pr-3 w-10">
              <input 
                type="checkbox" 
                data-select-id="${r.id}"
                class="row-checkbox h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-brand-600 focus:ring-brand-500 dark:bg-slate-800 cursor-pointer"
                ${isSelected ? "checked" : ""}
                aria-label="Select row for ${this.escapeHtml(r.name)}"
              />
            </td>
            <td class="py-3.5 px-4">
              <div class="flex items-center gap-3">
                <div class="h-9 w-9 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-700 flex-shrink-0 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300 ring-1 ring-slate-200 dark:ring-slate-700">
                  ${
                    r.avatar
                      ? `<img src="${this.escapeHtml(r.avatar)}" alt="${this.escapeHtml(r.name)}" class="h-full w-full object-cover" onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(r.name)}&background=random'" />`
                      : `<span>${r.name.charAt(0)}</span>`
                  }
                </div>
                <div class="min-w-0">
                  <p class="font-semibold text-slate-900 dark:text-white truncate">${this.escapeHtml(r.name)}</p>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate">${this.escapeHtml(r.email)}</p>
                </div>
              </div>
            </td>
            <td class="py-3.5 px-4">
              ${roleBadge}
            </td>
            <td class="py-3.5 px-4">
              ${statusBadge}
            </td>
            <td class="py-3.5 px-4 text-right font-medium text-slate-800 dark:text-slate-200">
              ${formattedRevenue}
            </td>
            <td class="py-3.5 px-4 text-slate-500 dark:text-slate-400 hidden md:table-cell">
              ${formattedDate}
            </td>
            <td class="py-3.5 pl-4 pr-6 text-right">
              <div class="flex items-center justify-end gap-1">
                <button 
                  type="button" 
                  data-action="edit" 
                  data-id="${r.id}"
                  title="Edit member"
                  class="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-950/60 dark:hover:text-brand-400 transition-colors"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
                <button 
                  type="button" 
                  data-action="delete" 
                  data-id="${r.id}"
                  title="Delete member"
                  class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/60 dark:hover:text-rose-400 transition-colors"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    this.tableBody.innerHTML = rowsHtml;

    // Attach row action event listeners
    this.tableBody.querySelectorAll("input[data-select-id]").forEach((chk) => {
      chk.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-select-id");
        if (e.target.checked) {
          this.selectedIds.add(id);
        } else {
          this.selectedIds.delete(id);
        }
        this.updateSelectionUI();
        this.renderTableRowHighlights();
      });
    });

    this.tableBody.querySelectorAll("button[data-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const action = btn.getAttribute("data-action");
        const id = btn.getAttribute("data-id");
        if (action === "edit") {
          this.openMemberModal(id);
        } else if (action === "delete") {
          this.openSingleDeleteModal(id);
        }
      });
    });
  }

  renderTableRowHighlights() {
    this.tableBody.querySelectorAll("tr[data-id]").forEach((tr) => {
      const id = tr.getAttribute("data-id");
      if (this.selectedIds.has(id)) {
        tr.classList.add("bg-brand-50/50", "dark:bg-brand-950/30");
      } else {
        tr.classList.remove("bg-brand-50/50", "dark:bg-brand-950/30");
      }
    });
  }

  // Header Sort Indicators
  renderSortIndicators() {
    document.querySelectorAll("th[data-sort]").forEach((th) => {
      const column = th.getAttribute("data-sort");
      const icon = th.querySelector(".sort-icon");
      if (!icon) return;

      if (this.filterState.sortBy === column) {
        icon.textContent = this.filterState.sortOrder === "asc" ? "↑" : "↓";
        icon.classList.remove("text-slate-400");
        icon.classList.add("text-brand-600", "dark:text-brand-400", "font-bold");
      } else {
        icon.textContent = "↕";
        icon.classList.remove("text-brand-600", "dark:text-brand-400", "font-bold");
        icon.classList.add("text-slate-400");
      }
    });
  }

  // Pagination Footer
  renderPagination() {
    const { filteredTotal, totalPages, startIndex, endIndex } = this.getProcessedData();

    if (filteredTotal === 0) {
      this.paginationInfo.textContent = "Showing 0 to 0 of 0 results";
      this.paginationControls.innerHTML = "";
      return;
    }

    this.paginationInfo.textContent = `Showing ${startIndex + 1} to ${endIndex} of ${filteredTotal} results`;

    let controlsHtml = "";

    // Previous Button
    const prevDisabled = this.filterState.currentPage === 1;
    controlsHtml += `
      <button 
        type="button" 
        data-page="${this.filterState.currentPage - 1}"
        ${prevDisabled ? "disabled" : ""}
        class="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        title="Previous Page"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
    `;

    // Page Number Buttons
    for (let p = 1; p <= totalPages; p++) {
      if (totalPages > 6 && Math.abs(p - this.filterState.currentPage) > 2 && p !== 1 && p !== totalPages) {
        if (p === 2 || p === totalPages - 1) {
          controlsHtml += `<span class="px-1.5 text-slate-400">...</span>`;
        }
        continue;
      }

      const isActive = p === this.filterState.currentPage;
      controlsHtml += `
        <button 
          type="button" 
          data-page="${p}"
          class="min-w-[32px] h-8 px-2 rounded-lg font-medium transition-colors ${
            isActive
              ? "bg-brand-600 text-white shadow-sm"
              : "border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          }"
        >
          ${p}
        </button>
      `;
    }

    // Next Button
    const nextDisabled = this.filterState.currentPage === totalPages;
    controlsHtml += `
      <button 
        type="button" 
        data-page="${this.filterState.currentPage + 1}"
        ${nextDisabled ? "disabled" : ""}
        class="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        title="Next Page"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    `;

    this.paginationControls.innerHTML = controlsHtml;

    // Attach pagination listeners
    this.paginationControls.querySelectorAll("button[data-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const page = parseInt(btn.getAttribute("data-page"), 10);
        if (page >= 1 && page <= totalPages && page !== this.filterState.currentPage) {
          this.filterState.currentPage = page;
          this.render();
        }
      });
    });
  }

  // Update Checkbox / Selection UI
  updateSelectionUI() {
    const { paginated } = this.getProcessedData();
    const count = this.selectedIds.size;

    if (count > 0) {
      this.bulkActionsBar.classList.remove("hidden");
      this.bulkActionsBar.classList.add("flex");
      this.selectedCountLabel.textContent = `${count} selected`;
    } else {
      this.bulkActionsBar.classList.add("hidden");
      this.bulkActionsBar.classList.remove("flex");
    }

    if (paginated.length > 0) {
      const allSelectedOnPage = paginated.every((r) => this.selectedIds.has(r.id));
      const someSelectedOnPage = paginated.some((r) => this.selectedIds.has(r.id));
      this.selectAllCheckbox.checked = allSelectedOnPage;
      this.selectAllCheckbox.indeterminate = !allSelectedOnPage && someSelectedOnPage;
    } else {
      this.selectAllCheckbox.checked = false;
      this.selectAllCheckbox.indeterminate = false;
    }
  }

  // ==========================================
  // 7. Modals & Forms
  // ==========================================
  openMemberModal(recordId = null) {
    this.memberForm.reset();
    if (recordId) {
      const record = this.records.find((r) => r.id === recordId);
      if (record) {
        this.modalTitle.textContent = "Edit Member Details";
        this.formRecordId.value = record.id;
        this.formName.value = record.name;
        this.formEmail.value = record.email;
        this.formRole.value = record.role;
        this.formStatus.value = record.status;
        this.formRevenue.value = record.revenue || 0;
      }
    } else {
      this.modalTitle.textContent = "Add New Member";
      this.formRecordId.value = "";
      this.formRole.value = "Engineering";
      this.formStatus.value = "Active";
      this.formRevenue.value = "15000";
    }

    this.memberModal.classList.remove("hidden");
    this.formName.focus();
  }

  closeMemberModal() {
    this.memberModal.classList.add("hidden");
  }

  handleFormSubmit() {
    const id = this.formRecordId.value;
    const name = this.formName.value.trim();
    const email = this.formEmail.value.trim();
    const role = this.formRole.value;
    const status = this.formStatus.value;
    const revenue = parseFloat(this.formRevenue.value) || 0;

    if (!name || !email) {
      this.showToast("Please fill in all required fields", "warning");
      return;
    }

    if (id) {
      // Update existing
      const index = this.records.findIndex((r) => r.id === id);
      if (index !== -1) {
        this.records[index] = {
          ...this.records[index],
          name,
          email,
          role,
          status,
          revenue
        };
        this.showToast(`Updated record for ${name}`, "success");
      }
    } else {
      // Create new
      const newRecord = {
        id: `rec-${Date.now()}`,
        name,
        email,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff`,
        role,
        status,
        revenue,
        joinedDate: new Date().toISOString().split("T")[0]
      };
      this.records.unshift(newRecord);
      this.showToast(`Added ${name} to directory`, "success");
    }

    this.saveRecords();
    this.closeMemberModal();
    this.render();
  }

  openSingleDeleteModal(id) {
    const record = this.records.find((r) => r.id === id);
    if (!record) return;

    this.pendingDeleteId = id;
    this.isBulkDelete = false;
    this.deleteModalMessage.textContent = `Are you sure you want to delete ${record.name} (${record.email})?`;
    this.openDeleteModal();
  }

  openDeleteModal() {
    this.deleteModal.classList.remove("hidden");
  }

  closeDeleteModal() {
    this.deleteModal.classList.add("hidden");
    this.pendingDeleteId = null;
    this.isBulkDelete = false;
  }

  confirmDelete() {
    if (this.isBulkDelete) {
      const count = this.selectedIds.size;
      this.records = this.records.filter((r) => !this.selectedIds.has(r.id));
      this.selectedIds.clear();
      this.saveRecords();
      this.closeDeleteModal();
      this.render();
      this.showToast(`Successfully deleted ${count} record(s)`, "success");
    } else if (this.pendingDeleteId) {
      const record = this.records.find((r) => r.id === this.pendingDeleteId);
      const name = record ? record.name : "Member";
      this.records = this.records.filter((r) => r.id !== this.pendingDeleteId);
      this.selectedIds.delete(this.pendingDeleteId);
      this.saveRecords();
      this.closeDeleteModal();
      this.render();
      this.showToast(`Removed ${name} from directory`, "success");
    }
  }

  closeModals() {
    this.closeMemberModal();
    this.closeDeleteModal();
  }

  // ==========================================
  // 8. CSV Export
  // ==========================================
  exportToCSV() {
    if (this.records.length === 0) {
      this.showToast("No data available to export", "warning");
      return;
    }

    const headers = ["ID", "Name", "Email", "Role", "Status", "Revenue", "Joined Date"];
    const rows = this.records.map((r) => [
      r.id,
      `"${r.name.replace(/"/g, '""')}"`,
      `"${r.email.replace(/"/g, '""')}"`,
      r.role,
      r.status,
      r.revenue,
      r.joinedDate
    ]);

    const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `apex_analytics_export_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    this.showToast("CSV export generated and downloaded", "success");
  }

  // ==========================================
  // 9. Toast Notification Helper
  // ==========================================
  showToast(message, type = "info") {
    const toast = document.createElement("div");
    
    let borderClass = "border-brand-500/30 text-brand-600 dark:text-brand-400";
    let iconSvg = `
      <svg class="w-4 h-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    `;

    if (type === "success") {
      borderClass = "border-emerald-500/30 text-emerald-600 dark:text-emerald-400";
      iconSvg = `
        <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
      `;
    } else if (type === "warning") {
      borderClass = "border-amber-500/30 text-amber-600 dark:text-amber-400";
      iconSvg = `
        <svg class="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      `;
    } else if (type === "error") {
      borderClass = "border-rose-500/30 text-rose-600 dark:text-rose-400";
      iconSvg = `
        <svg class="w-4 h-4 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      `;
    }

    toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 bg-white dark:bg-slate-900 border ${borderClass} rounded-xl shadow-lg shadow-slate-900/10 text-xs font-medium text-slate-800 dark:text-slate-200 toast-enter transition-all`;
    toast.innerHTML = `
      <div class="flex-shrink-0">${iconSvg}</div>
      <div class="flex-1">${this.escapeHtml(message)}</div>
    `;

    this.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px) scale(0.95)";
      setTimeout(() => toast.remove(), 250);
    }, 3200);
  }

  // ==========================================
  // 10. Markup Helpers & Badges
  // ==========================================
  getStatusBadgeMarkup(status) {
    const s = (status || "").toLowerCase();
    if (s === "active") {
      return `
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60">
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-subtle-pulse"></span>
          Active
        </span>
      `;
    }
    if (s === "pending") {
      return `
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/60">
          <span class="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
          Pending
        </span>
      `;
    }
    if (s === "suspended") {
      return `
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300 border border-rose-200/60 dark:border-rose-800/60">
          <span class="h-1.5 w-1.5 rounded-full bg-rose-500"></span>
          Suspended
        </span>
      `;
    }
    return `
      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
        <span class="h-1.5 w-1.5 rounded-full bg-slate-400"></span>
        Inactive
      </span>
    `;
  }

  getRoleBadgeMarkup(role) {
    const colors = {
      Engineering: "bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 border-blue-200/60 dark:border-blue-800/60",
      Product: "bg-purple-50 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300 border-purple-200/60 dark:border-purple-800/60",
      Design: "bg-pink-50 text-pink-700 dark:bg-pink-950/70 dark:text-pink-300 border-pink-200/60 dark:border-pink-800/60",
      Marketing: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 border-indigo-200/60 dark:border-indigo-800/60",
      Sales: "bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300 border-teal-200/60 dark:border-teal-800/60",
      Executive: "bg-amber-50 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200/60 dark:border-amber-800/60"
    };

    const styleClass = colors[role] || "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700";

    return `
      <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border ${styleClass}">
        ${this.escapeHtml(role || "Member")}
      </span>
    `;
  }

  formatDate(dateStr) {
    if (!dateStr) return "N/A";
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    } catch (e) {
      return dateStr;
    }
  }

  escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
}

// Initialize Application when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  window.app = new DashboardApp();
});
