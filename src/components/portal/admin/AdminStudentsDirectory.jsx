import React, { useState, useMemo } from 'react';
import { updateDoc, doc } from 'firebase/firestore';
import { db } from '../../../firebase';
import { PORTAL_CLASSES, getAvatarById } from '../../../data/portalConfig';
import { Search, Download, BarChart3, Flame } from 'lucide-react';

const AdminStudentsDirectory = ({
  students,
  onStudentsChange,
  onInspectStudent,
}) => {
  const [studentSearch, setStudentSearch] = useState('');
  const [studentClassFilter, setStudentClassFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [updatingId, setUpdatingId] = useState(null);

  const getClassLabel = (cid) =>
    cid === 'all'
      ? 'All Classes'
      : PORTAL_CLASSES.find((c) => c.id === cid)?.label || cid;

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    const list = students.filter((s) => {
      if (studentClassFilter !== 'all' && s.classId !== studentClassFilter) return false;
      if (
        q &&
        !(s.name || '').toLowerCase().includes(q) &&
        !(s.email || '').toLowerCase().includes(q) &&
        !(s.phone || '').includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'solved') return (b.totalSolved || 0) - (a.totalSolved || 0);
      if (sortBy === 'accuracy') return (b.firstTryAccuracy || 0) - (a.firstTryAccuracy || 0);
      if (sortBy === 'xp') return (b.xp || 0) - (a.xp || 0);
      if (sortBy === 'name') return (a.name || '').localeCompare(b.name || '');
      return (b.createdAt || '').localeCompare(a.createdAt || '');
    });
  }, [students, studentSearch, studentClassFilter, sortBy]);

  const handleChangeClass = async (student, nextClassId) => {
    if (nextClassId === student.classId) return;
    const ok = window.confirm(
      `Move "${student.name}" from ${getClassLabel(student.classId)} to ${getClassLabel(nextClassId)}?`
    );
    if (!ok) return;

    setUpdatingId(student.id);
    try {
      await Promise.all([
        updateDoc(doc(db, 'users', student.id), { classId: nextClassId }),
        updateDoc(doc(db, 'public_profiles', student.id), { classId: nextClassId }),
      ]);
      onStudentsChange((prev) =>
        prev.map((s) => (s.id === student.id ? { ...s, classId: nextClassId } : s))
      );
    } catch (err) {
      console.error('Failed to update class:', err);
      alert('Could not update student class. Check Firestore permissions.');
    } finally {
      setUpdatingId(null);
    }
  };

  const exportStudentsCsv = () => {
    const headers = [
      'Name',
      'Phone',
      'Email',
      'Class',
      'Board',
      'Solved',
      'Accuracy%',
      '1stTry%',
      'Level',
      'XP',
      'Streak',
    ];
    const rows = filteredStudents.map((s) => [
      `"${(s.name || '').replace(/"/g, '""')}"`,
      `"${s.phone || ''}"`,
      `"${s.email || ''}"`,
      getClassLabel(s.classId),
      s.board || '',
      s.totalSolved || 0,
      s.accuracy || 0,
      s.firstTryAccuracy || 0,
      s.level || 1,
      s.xp || 0,
      s.streak || 1,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pi-pixels-students-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="h-4 w-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={studentSearch}
              onChange={(e) => setStudentSearch(e.target.value)}
              placeholder="Search name, phone, email..."
              className="pl-9 pr-3 py-2 rounded-xl border border-gray-300 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <select
            value={studentClassFilter}
            onChange={(e) => setStudentClassFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold bg-white"
          >
            <option value="all">All Classes ({students.length})</option>
            {PORTAL_CLASSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold bg-white"
          >
            <option value="recent">Sort: Newest Joined</option>
            <option value="solved">Sort: Most Solved</option>
            <option value="accuracy">Sort: Highest 1st-Try %</option>
            <option value="xp">Sort: Highest XP</option>
            <option value="name">Sort: Name (A–Z)</option>
          </select>
        </div>

        <button
          type="button"
          onClick={exportStudentsCsv}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
        >
          <Download className="h-3.5 w-3.5" /> Export CSV ({filteredStudents.length})
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-100 text-sm">
          <thead className="bg-gray-50 text-xs font-bold uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3 text-left">Student</th>
              <th className="px-4 py-3 text-left">Contact (Private)</th>
              <th className="px-4 py-3 text-left">Class / Board (Promote)</th>
              <th className="px-4 py-3 text-center">Solved</th>
              <th className="px-4 py-3 text-center">1st-Try Acc</th>
              <th className="px-4 py-3 text-center">Level / Streak</th>
              <th className="px-4 py-3 text-right">Analytics</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredStudents.map((s) => {
              const av = getAvatarById(s.avatarId);
              return (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-8 w-8 rounded-lg bg-gradient-to-br ${av.bg} flex items-center justify-center text-base shrink-0`}
                      >
                        {av.emoji}
                      </span>
                      <span className="font-bold text-gray-900">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <p className="font-bold text-gray-800">{s.phone}</p>
                    <p className="text-gray-500">{s.email}</p>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <div className="flex items-center gap-1.5">
                      <select
                        value={s.classId || 'class-10'}
                        disabled={updatingId === s.id}
                        onChange={(e) => handleChangeClass(s, e.target.value)}
                        className="px-2 py-1 rounded-lg border border-gray-200 bg-white text-xs font-bold text-gray-800 disabled:opacity-50"
                      >
                        {PORTAL_CLASSES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <span className="text-[11px] font-semibold text-gray-500">
                        ({s.board || 'ICSE'})
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center font-bold">{s.totalSolved}</td>
                  <td className="px-4 py-3 text-center">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs">
                      {s.firstTryAccuracy}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center text-xs font-bold text-blue-900">
                    <div>Lv.{s.level} ({s.xp} XP)</div>
                    <div className="text-[10px] text-amber-600 inline-flex items-center gap-0.5">
                      <Flame className="h-3 w-3" /> {s.streak || 1} day streak
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onInspectStudent(s.id)}
                      className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold inline-flex items-center gap-1"
                    >
                      <BarChart3 className="h-3.5 w-3.5" /> Inspect
                    </button>
                  </td>
                </tr>
              );
            })}
            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="7" className="p-8 text-center text-sm text-gray-500">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminStudentsDirectory;