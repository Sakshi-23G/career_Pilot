import React from "react";
import { useState } from "react";
import {
  MdSearch,
  MdAdd,
  MdEdit,
  MdDelete,
  MdFilterList,
  MdDownload,
  MdKeyboardArrowUp,
  MdKeyboardArrowDown,
} from "react-icons/md";

const initialApps = [
  {
    id: 1,
    company: "Stripe",
    role: "Frontend Engineer",
    location: "Remote",
    date: "2024-12-01",
    status: "Interview",
  },
  {
    id: 2,
    company: "Vercel",
    role: "React Developer",
    location: "San Francisco",
    date: "2024-12-05",
    status: "Applied",
  },
  {
    id: 3,
    company: "Notion",
    role: "UI Engineer",
    location: "New York",
    date: "2024-11-28",
    status: "Offer",
  },
  {
    id: 4,
    company: "Linear",
    role: "Product Engineer",
    location: "Remote",
    date: "2024-11-20",
    status: "Rejected",
  },
  {
    id: 5,
    company: "Figma",
    role: "JS Developer",
    location: "Remote",
    date: "2024-11-15",
    status: "Applied",
  },
  {
    id: 6,
    company: "GitHub",
    role: "UI Developer",
    location: "Remote",
    date: "2024-11-10",
    status: "Interview",
  },
  {
    id: 7,
    company: "Netflix",
    role: "React Engineer",
    location: "Los Angeles",
    date: "2024-11-05",
    status: "Rejected",
  },
  {
    id: 8,
    company: "Airbnb",
    role: "Frontend Dev",
    location: "San Francisco",
    date: "2024-10-30",
    status: "Applied",
  },
  {
    id: 9,
    company: "Shopify",
    role: "Web Engineer",
    location: "Remote",
    date: "2024-10-25",
    status: "Offer",
  },
  {
    id: 10,
    company: "Atlassian",
    role: "Software Engineer",
    location: "Remote",
    date: "2024-10-20",
    status: "Applied",
  },
];

const statuses = ["All", "Applied", "Interview", "Offer", "Rejected"];
const statusList = ["Applied", "Interview", "Offer", "Rejected"];

const badgeColor = {
  Applied: "primary",
  Interview: "warning",
  Offer: "success",
  Rejected: "danger",
};

const emptyForm = {
  company: "",
  role: "",
  location: "",
  date: "",
  status: "Applied",
};

const PER_PAGE = 5;

const Application = () => {
  const [apps, setApps] = useState(initialApps);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [sortKey, setSortKey] = useState("date");
  const [sortDir, setSortDir] = useState("desc");

  const [page, setPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [deleteId, setDeleteId] = useState(null);
  
  const filtered = apps

    .filter(
      (a) =>
        a.company.toLowerCase().includes(search.toLowerCase()) ||
        a.role.toLowerCase().includes(search.toLowerCase()),
    )

    .filter((a) => (filter === "All" ? true : a.status === filter))

    .slice()
    .sort((a, b) => {
      let valA = a[sortKey];
      let valB = b[sortKey];

      const result = String(valA).localeCompare(String(valB));

      return sortDir === "asc" ? result : -result;
    });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const countOf = (s) =>
    s === "All" ? apps.length : apps.filter((a) => a.status === s).length;

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const SortIcon = ({ col }) => {
    if (sortKey !== col) return null;
    return sortDir === "asc" ? (
      <MdKeyboardArrowUp size={16} />
    ) : (
      <MdKeyboardArrowDown size={16} />
    );
  };

  const handleOpenAdd = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowModal(true);
  };

  const handleOpenEdit = (app) => {
    setForm({
      company: app.company,
      role: app.role,
      location: app.location,
      date: app.date,
      status: app.status,
    });
    setEditId(app.id);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditId(null);
    setForm(emptyForm);
  };

  const handleFormChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    if (!form.company.trim() || !form.role.trim()) return;

    if (editId === null) {
      const newApp = {
        ...form,
        id: Date.now(),
      };
      setApps((prev) => [newApp, ...prev]);
    } else {
      setApps((prev) =>
        prev.map((a) => (a.id === editId ? { ...a, ...form } : a)),
      );
    }
    handleCloseModal();
  };

  const handleStatusChange = (id, newStatus) => {
    setApps((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a)),
    );
  };

  const handleDeleteConfirm = (id) => setDeleteId(id);

  const handleDeleteFinal = () => {
    setApps((prev) => prev.filter((a) => a.id !== deleteId));
    setDeleteId(null);

    setPage(1);
  };

  const handleExport = () => {
    const headers = ["Company", "Role", "Location", "Date", "Status"];
    const rows = apps.map((a) =>
      [a.company, a.role, a.location, a.date, a.status].join(","),
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "applications.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
  };
  const handleFilter = (val) => {
    setFilter(val);
    setPage(1);
  };

  return (
    <>
      <div>
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
          <div>
            <h4 className="fw-bold mb-1">Applications</h4>
            <p className="text-muted mb-0 small">
              {filtered.length} of {apps.length} applications
            </p>
          </div>

          <button
            className="btn btn-outline-secondary d-flex align-items-center gap-1"
            onClick={handleExport}
          >
            <MdDownload size={17} /> Export CSV
          </button>

          <button
            className="btn btn-primary d-flex align-items-center gap-1"
            onClick={handleOpenAdd}
          >
            <MdAdd size={18} /> Add Application
          </button>
        </div>
      </div>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3 align-items-center">
            <div className="col-12 col-md-5">
              <div className="input-group">
                <span className="input-group-text bg-body border-end-0">
                  <MdSearch size={17} className="text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 ps-0"
                  placeholder="Search company or role..."
                  value={search}
                  onChange={(e) => handleSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-12 col-md-7">
              <div className="d-flex align-items-center gap-2 flex-wrap">
                <MdFilterList className="text-muted" size={18} />
                {statuses.map((s) => (
                  <button
                    key={s}
                    className={`btn btn-sm ${filter === s ? "btn-primary" : "btn-outline-secondary"}`}
                    onClick={() => handleFilter(s)}
                  >
                    {s}

                    <span
                      className={`ms-1 badge rounded-pill ${filter === s ? "bg-white text-primary" : "bg-secondary"}`}
                    >
                      {countOf(s)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr className="small text-uppercase text-muted">
                {[
                  { key: "company", label: "Company" },
                  { key: "role", label: "Role" },
                  { key: "location", label: "Location" },
                  { key: "date", label: "Date" },
                ].map((col) => (
                  <th
                    key={col.key}
                    className="fw-semibold ps-3"
                    onClick={() => handleSort(col.key)}
                    style={{
                      cursor: "pointer",
                      userSelect: "none",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {col.label}
                    <SortIcon col={col.key} />
                  </th>
                ))}

                <th className="fw-semibold">Status</th>
                <th className="fw-semibold text-end pe-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-5 text-muted">
                    <MdSearch size={32} className="d-block mx-auto mb-2" />
                    No applications found.
                  </td>
                </tr>
              ) : (
                paginated.map((app) => (
                  <tr key={app.id}>
                    <td className="ps-3">
                      <div className="d-flex align-items-center gap-2">
                        <div
                          className="rounded-2 d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0"
                          style={{
                            width: 32,
                            height: 32,
                            fontSize: 12,
                            background: "var(--brand)",
                          }}
                        >
                          {app.company[0]}
                        </div>
                        <span className="fw-medium">{app.company}</span>
                      </div>
                    </td>

                    <td className="text-muted small">{app.role}</td>
                    <td className="text-muted small">{app.location}</td>
                    <td className="text-muted small">{app.date}</td>

                    <td>
                      <select
                        className={`form-select form-select-sm w-auto border-0 text-bg-${badgeColor[app.status]} rounded-pill`}
                        value={app.status}
                        onChange={(e) =>
                          handleStatusChange(app.id, e.target.value)
                        }
                        style={{ fontSize: 12, cursor: "pointer" }}
                      >
                        {statusList.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Actions */}
                    <td className="text-end pe-3">
                      <div className="d-flex justify-content-end gap-1">
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => handleOpenEdit(app)}
                          title="Edit"
                        >
                          <MdEdit size={15} />
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteConfirm(app.id)}
                          title="Delete"
                        >
                          <MdDelete size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="card-footer bg-body border-top d-flex justify-content-between align-items-center px-3 py-2">
            <small className="text-muted">
              Page {page} of {totalPages} — {filtered.length} results
            </small>

            <ul className="pagination pagination-sm mb-0">
              <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => setPage((p) => p - 1)}
                >
                  &laquo;
                </button>
              </li>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <li
                  key={n}
                  className={`page-item ${page === n ? "active" : ""}`}
                >
                  <button className="page-link" onClick={() => setPage(n)}>
                    {n}
                  </button>
                </li>
              ))}

              <li
                className={`page-item ${page === totalPages ? "disabled" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => setPage((p) => p + 1)}
                >
                  &raquo;
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>

      {deleteId && (
        <div
          className="modal d-block"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered modal-sm">
            <div className="modal-content">
              <div className="modal-body text-center p-4">
                <MdDelete size={36} className="text-danger mb-2" />
                <h6 className="fw-bold mb-1">Delete Application?</h6>
                <p className="text-muted small mb-3">
                  This action cannot be undone.
                </p>
                <div className="d-flex gap-2 justify-content-center">
                  <button
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => setDeleteId(null)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={handleDeleteFinal}
                  >
                    Yes, Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div
          className="modal d-block"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header border-bottom">
                <h5 className="modal-title fw-semibold">
                  {editId === null ? "Add Application" : "Edit Application"}
                </h5>
                <button className="btn-close" onClick={handleCloseModal} />
              </div>

              <div className="modal-body p-4">
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label small fw-semibold">
                      Company <span className="text-danger">*</span>
                    </label>
                    <input
                      name="company"
                      className="form-control"
                      placeholder="e.g. Google"
                      value={form.company}
                      onChange={handleFormChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label small fw-semibold">
                      Role <span className="text-danger">*</span>
                    </label>
                    <input
                      name="role"
                      className="form-control"
                      placeholder="e.g. Frontend Engineer"
                      value={form.role}
                      onChange={handleFormChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">
                      Location
                    </label>
                    <input
                      name="location"
                      className="form-control"
                      placeholder="e.g. Remote"
                      value={form.location}
                      onChange={handleFormChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">
                      Date Applied
                    </label>
                    <input
                      type="date"
                      name="date"
                      className="form-control"
                      value={form.date}
                      onChange={handleFormChange}
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label small fw-semibold">
                      Status
                    </label>
                    <select
                      name="status"
                      className="form-select"
                      value={form.status}
                      onChange={handleFormChange}
                    >
                      {statusList.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="modal-footer border-top">
                <button
                  className="btn btn-outline-secondary"
                  onClick={handleCloseModal}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleSave}
                  disabled={!form.company.trim() || !form.role.trim()}
                >
                  {editId === null ? "Add Application" : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Application;
