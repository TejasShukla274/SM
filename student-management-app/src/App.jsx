import { useMemo, useState } from 'react';
import { Search, GraduationCap, Users, UserPlus, Pencil, Trash2, X, Check, BookOpen, Mail, Phone, CalendarDays, Filter, Plus } from 'lucide-react';

const initialStudents = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav.sharma@example.com', phone: '9876543210', course: 'Computer Science', year: '2nd Year', joined: '2026-08-12' },
  { id: 2, name: 'Diya Patel', email: 'diya.patel@example.com', phone: '9876501234', course: 'Information Technology', year: '1st Year', joined: '2026-08-18' },
  { id: 3, name: 'Kabir Verma', email: 'kabir.verma@example.com', phone: '9123456780', course: 'Business Administration', year: '3rd Year', joined: '2026-07-28' },
  { id: 4, name: 'Ananya Singh', email: 'ananya.singh@example.com', phone: '9988776655', course: 'Data Science', year: '2nd Year', joined: '2026-08-21' }
];

const emptyForm = { name: '', email: '', phone: '', course: '', year: '' };

function StatCard({ icon: Icon, label, value, tone }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={20} /></div><div><p>{label}</p><strong>{value}</strong></div></div>;
}

function StudentForm({ student, onSave, onCancel }) {
  const [form, setForm] = useState(student || emptyForm);
  const [errors, setErrors] = useState({});
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter the student name.';
    else if (form.name.trim().length < 2) next.name = 'Name must be at least 2 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (!/^\d{10}$/.test(form.phone)) next.phone = 'Enter a 10-digit phone number.';
    if (!form.course) next.course = 'Please select a course.';
    if (!form.year) next.year = 'Please select an academic year.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    if (validate()) onSave({ ...form, name: form.name.trim(), email: form.email.trim().toLowerCase() });
  }

  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
      <div className="modal-head"><div><span className="eyebrow">{student ? 'UPDATE RECORD' : 'NEW ENROLLMENT'}</span><h2 id="form-title">{student ? 'Edit student' : 'Register a student'}</h2><p>Fill in the details below to {student ? 'update this record' : 'add a student to your directory'}.</p></div><button className="icon-btn" onClick={onCancel} aria-label="Close"><X size={19}/></button></div>
      <form onSubmit={submit} noValidate>
        <div className="form-grid">
          <label className="field full">Full name<input name="name" value={form.name} onChange={update} placeholder="e.g. Priya Mehta" />{errors.name && <small>{errors.name}</small>}</label>
          <label className="field">Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="student@example.com" />{errors.email && <small>{errors.email}</small>}</label>
          <label className="field">Phone number<input name="phone" inputMode="numeric" maxLength="10" value={form.phone} onChange={update} placeholder="10-digit mobile number" />{errors.phone && <small>{errors.phone}</small>}</label>
          <label className="field">Course<select name="course" value={form.course} onChange={update}><option value="">Select course</option><option>Computer Science</option><option>Information Technology</option><option>Data Science</option><option>Business Administration</option><option>Electronics</option><option>Mechanical Engineering</option><option>Commerce</option><option>Arts & Humanities</option></select>{errors.course && <small>{errors.course}</small>}</label>
          <label className="field">Academic year<select name="year" value={form.year} onChange={update}><option value="">Select year</option><option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option><option>Postgraduate</option></select>{errors.year && <small>{errors.year}</small>}</label>
        </div>
        <div className="form-actions"><button type="button" className="btn secondary" onClick={onCancel}>Cancel</button><button type="submit" className="btn primary"><Check size={16}/>{student ? 'Save changes' : 'Register student'}</button></div>
      </form>
    </section>
  </div>;
}

function StudentRow({ student, onEdit, onDelete }) {
  const initials = student.name.split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase();
  return <tr>
    <td><div className="student-cell"><div className="avatar">{initials}</div><div><strong>{student.name}</strong><span>STU-{String(student.id).padStart(4, '0')}</span></div></div></td>
    <td><div className="contact"><span><Mail size={14}/>{student.email}</span><span><Phone size={14}/>{student.phone}</span></div></td>
    <td><span className="course-pill">{student.course}</span></td>
    <td><span className="year-pill">{student.year}</span></td>
    <td className="date-cell"><CalendarDays size={14}/>{new Date(student.joined + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
    <td><div className="actions"><button className="action-btn edit" onClick={() => onEdit(student)} aria-label={`Edit ${student.name}`} title="Edit"><Pencil size={16}/></button><button className="action-btn delete" onClick={() => onDelete(student)} aria-label={`Delete ${student.name}`} title="Delete"><Trash2 size={16}/></button></div></td>
  </tr>;
}

export default function App() {
  const [students, setStudents] = useState(() => {
    try { return JSON.parse(localStorage.getItem('campusdesk-students')) || initialStudents; } catch { return initialStudents; }
  });
  const [query, setQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('All courses');
  const [modalStudent, setModalStudent] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState('');

  function persist(next) { setStudents(next); localStorage.setItem('campusdesk-students', JSON.stringify(next)); }
  function saveStudent(data) {
    if (modalStudent) {
      persist(students.map(s => s.id === modalStudent.id ? { ...s, ...data } : s));
      notify('Student details updated successfully.');
    } else {
      const nextId = Math.max(0, ...students.map(s => s.id)) + 1;
      persist([{ ...data, id: nextId, joined: new Date().toISOString().slice(0, 10) }, ...students]);
      notify('Student registered successfully.');
    }
    setModalOpen(false); setModalStudent(null);
  }
  function notify(message) { setToast(message); window.setTimeout(() => setToast(''), 2600); }
  function editStudent(student) { setModalStudent(student); setModalOpen(true); }
  function deleteStudent(student) {
    if (window.confirm(`Delete ${student.name}'s record? This action cannot be undone.`)) {
      persist(students.filter(s => s.id !== student.id)); notify('Student record deleted.');
    }
  }
  const filtered = useMemo(() => students.filter(s => {
    const term = query.toLowerCase();
    const matches = [s.name, s.email, s.phone, s.course, s.year].some(v => v.toLowerCase().includes(term));
    return matches && (courseFilter === 'All courses' || s.course === courseFilter);
  }), [students, query, courseFilter]);
  const courses = [...new Set(students.map(s => s.course))].sort();

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><GraduationCap size={22}/></div><span>Campus<span className="brand-light">Desk</span></span></div>
      <div className="side-label">WORKSPACE</div>
      <div className="nav-item active"><Users size={18}/>Student directory</div>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><BookOpen size={18}/></div><strong>Need a hand?</strong><p>Keep your student records organized in one place.</p></div><div className="profile"><div className="profile-avatar">AD</div><div><strong>Administrator</strong><span>Campus admin</span></div><span className="online-dot"/></div></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>Student directory</strong></div><div className="topbar-right"><span className="status-dot"/> All changes saved <div className="mini-avatar">AD</div></div></header>
      <div className="page-wrap">
        <section className="welcome-row"><div><span className="eyebrow">CAMPUS OVERVIEW</span><h1>Student directory</h1><p>Manage registrations, keep details up to date, and find student records quickly.</p></div><button className="btn primary add-btn" onClick={() => { setModalStudent(null); setModalOpen(true); }}><Plus size={18}/>Add new student</button></section>
        <section className="stats-grid">
          <StatCard icon={Users} label="Total students" value={students.length} tone="blue"/>
          <StatCard icon={UserPlus} label="New this month" value={students.filter(s => s.joined.slice(0,7) === new Date().toISOString().slice(0,7)).length} tone="purple"/>
          <StatCard icon={BookOpen} label="Courses offered" value={new Set(students.map(s => s.course)).size} tone="orange"/>
        </section>
        <section className="directory-card">
          <div className="directory-head"><div><h2>All students <span className="count">{students.length}</span></h2><p>A complete list of registered students</p></div><div className="toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search students..." aria-label="Search students"/></div><div className="filter-box"><Filter size={16}/><select value={courseFilter} onChange={e => setCourseFilter(e.target.value)} aria-label="Filter by course"><option>All courses</option>{courses.map(c => <option key={c}>{c}</option>)}</select></div></div></div>
          <div className="table-wrap"><table><thead><tr><th>STUDENT</th><th>CONTACT</th><th>COURSE</th><th>YEAR</th><th>JOINED DATE</th><th>ACTIONS</th></tr></thead><tbody>
            {filtered.map(student => <StudentRow key={student.id} student={student} onEdit={editStudent} onDelete={deleteStudent}/>)}
          </tbody></table>
          {filtered.length === 0 && <div className="empty-state"><div className="empty-icon"><Search size={22}/></div><strong>No students found</strong><p>Try a different search term or change the course filter.</p><button className="btn secondary" onClick={() => {setQuery(''); setCourseFilter('All courses');}}>Clear filters</button></div>}
          </div>
          <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{students.length}</strong> students</span><span>Student records are saved in this browser</span></div>
        </section>
        <footer className="footer">© 2026 CampusDesk <span>•</span> Student management made simple</footer>
      </div>
    </main>
    {modalOpen && <StudentForm key={modalStudent?.id || 'new'} student={modalStudent} onSave={saveStudent} onCancel={() => {setModalOpen(false); setModalStudent(null);}}/>}
    {toast && <div className="toast"><Check size={17}/>{toast}</div>}
  </div>;
}
