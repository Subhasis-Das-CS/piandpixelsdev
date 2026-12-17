import React, { useState, useEffect, useCallback } from 'react';
import {
  Save,
  FolderOpen,
  FilePlus2,
  CopyPlus,
  Trash2,
  Pencil,
  Check,
  X,
  Clock,
  Cpu,
} from 'lucide-react';
import {
  listStudentCircuits,
  saveStudentCircuit,
  renameStudentCircuit,
  deleteStudentCircuit,
  parseCircuitJson,
  MAX_CIRCUITS_PER_STUDENT,
} from '../../services/logicCircuitsService';

const formatTime = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
};

const SavedCircuitsBar = ({
  uid,
  activeCircuitId,
  activeCircuitName,
  hasUnsavedChanges,
  getCircuitSnapshot, // () => ({ circuitState, gateCount, wireCount })
  onCircuitLoaded,    // ({ id, name, circuitState }) => void
  onCircuitSaved,     // ({ id, name }) => void
  onNewCircuit,       // () => void
}) => {
  const [circuits, setCircuits] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [saveModalMode, setSaveModalMode] = useState(null); // null | 'save' | 'saveAs'
  const [nameInput, setNameInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [loadingList, setLoadingList] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [renamingId, setRenamingId] = useState(null);
  const [renameText, setRenameText] = useState('');

  const refreshList = useCallback(async () => {
    if (!uid) return;
    setLoadingList(true);
    try {
      const items = await listStudentCircuits(uid);
      setCircuits(items);
    } catch (err) {
      console.error('Failed to load circuits:', err);
      setErrorMsg('Could not load saved circuits.');
    } finally {
      setLoadingList(false);
    }
  }, [uid]);

  useEffect(() => {
    refreshList();
  }, [refreshList]);

  const showToast = (msg) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 2500);
  };

  // Direct Save (overwrites if already saved, otherwise asks for a name)
  const handleQuickSave = async () => {
    setErrorMsg('');
    if (!activeCircuitId) {
      setNameInput(activeCircuitName || '');
      setSaveModalMode('save');
      return;
    }

    setSaving(true);
    try {
      const { circuitState, gateCount, wireCount } = getCircuitSnapshot();
      const saved = await saveStudentCircuit(uid, {
        id: activeCircuitId,
        name: activeCircuitName,
        circuitState,
        gateCount,
        wireCount,
      });
      onCircuitSaved({ id: saved.id, name: saved.name });
      await refreshList();
      showToast('Saved!');
    } catch (err) {
      setErrorMsg(err.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  // Submit Save / Save As modal
  const handleModalSave = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    const targetId = saveModalMode === 'saveAs' ? null : activeCircuitId;

    setSaving(true);
    try {
      const { circuitState, gateCount, wireCount } = getCircuitSnapshot();
      const saved = await saveStudentCircuit(uid, {
        id: targetId,
        name: nameInput,
        circuitState,
        gateCount,
        wireCount,
      });
      onCircuitSaved({ id: saved.id, name: saved.name });
      setSaveModalMode(null);
      setNameInput('');
      await refreshList();
      showToast(targetId ? 'Changes saved!' : `Saved "${saved.name}"`);
    } catch (err) {
      setErrorMsg(err.message || 'Could not save circuit.');
    } finally {
      setSaving(false);
    }
  };

  const handleLoad = (item) => {
    if (
      hasUnsavedChanges &&
      !window.confirm('You have unsaved changes. Load this circuit anyway?')
    ) {
      return;
    }
    const parsed = parseCircuitJson(item.circuitJson);
    if (!parsed) {
      setErrorMsg('Saved circuit data could not be read.');
      return;
    }
    onCircuitLoaded({ id: item.id, name: item.name, circuitState: parsed });
    setDrawerOpen(false);
    showToast(`Loaded "${item.name}"`);
  };

  const handleNew = () => {
    if (
      hasUnsavedChanges &&
      !window.confirm('Start a blank circuit? Any unsaved changes will be lost.')
    ) {
      return;
    }
    onNewCircuit();
  };

  const handleConfirmRename = async (circuitId) => {
    try {
      const updated = await renameStudentCircuit(uid, circuitId, renameText);
      if (circuitId === activeCircuitId) {
        onCircuitSaved({ id: circuitId, name: updated });
      }
      setRenamingId(null);
      await refreshList();
    } catch (err) {
      setErrorMsg(err.message || 'Rename failed.');
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete "${item.name}" permanently?`)) return;
    try {
      await deleteStudentCircuit(uid, item.id);
      if (item.id === activeCircuitId) {
        onCircuitSaved({ id: null, name: '' });
      }
      await refreshList();
      showToast('Circuit deleted');
    } catch (err) {
      setErrorMsg(err.message || 'Delete failed.');
    }
  };

  return (
    <>
      {/* Top Save Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white">
        <div className="flex items-center gap-2 min-w-0">
          <Cpu className="h-4 w-4 text-cyan-400 shrink-0" />
          <span className="text-sm font-bold truncate">
            {activeCircuitName || 'Untitled Circuit'}
          </span>
          {hasUnsavedChanges && (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Unsaved
            </span>
          )}
          {statusMsg && (
            <span className="text-xs font-semibold text-emerald-400">{statusMsg}</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleNew}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold"
          >
            <FilePlus2 className="h-3.5 w-3.5" /> New
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={handleQuickSave}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-xs font-bold"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? 'Saving...' : 'Save'}
          </button>

          {activeCircuitId && (
            <button
              type="button"
              onClick={() => {
                setErrorMsg('');
                setNameInput(`${activeCircuitName} (Copy)`);
                setSaveModalMode('saveAs');
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold"
            >
              <CopyPlus className="h-3.5 w-3.5" /> Save As
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setErrorMsg('');
              setDrawerOpen(true);
              refreshList();
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/30 text-xs font-bold"
          >
            <FolderOpen className="h-3.5 w-3.5" /> My Circuits ({circuits.length})
          </button>
        </div>
      </div>

      {errorMsg && (
        <p className="text-xs font-semibold text-rose-400 px-1 mt-1">{errorMsg}</p>
      )}

      {/* Save / Save As Modal */}
      {saveModalMode && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleModalSave}
            className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-4 text-white shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold">
                {saveModalMode === 'saveAs' ? 'Save Circuit Copy As' : 'Save Circuit'}
              </h3>
              <button
                type="button"
                onClick={() => setSaveModalMode(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Circuit Name
              </label>
              <input
                type="text"
                autoFocus
                required
                maxLength={80}
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="e.g., Full Adder using NAND Gates"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSaveModalMode(null)}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving || !nameInput.trim()}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-xs font-bold"
              >
                {saving ? 'Saving...' : 'Save Circuit'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* My Saved Circuits Modal / Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex justify-end">
          <div className="w-full max-w-md bg-slate-950 border-l border-slate-800 h-full flex flex-col text-white">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold">My Saved Circuits</h3>
                <p className="text-xs text-slate-400">
                  {circuits.length} / {MAX_CIRCUITS_PER_STUDENT} slots used • Synced to your account
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {loadingList ? (
                <p className="text-sm text-slate-400 text-center py-8">Loading circuits...</p>
              ) : circuits.length === 0 ? (
                <div className="text-center py-10 space-y-2">
                  <p className="text-sm font-bold text-slate-300">No saved circuits yet</p>
                  <p className="text-xs text-slate-500">
                    Design a circuit in the lab and tap Save to access it anytime on phone or laptop.
                  </p>
                </div>
              ) : (
                circuits.map((item) => {
                  const isActive = item.id === activeCircuitId;
                  const isRenaming = renamingId === item.id;

                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border p-3 transition-colors ${
                        isActive
                          ? 'bg-blue-950/50 border-blue-500/50'
                          : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {isRenaming ? (
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            autoFocus
                            maxLength={80}
                            value={renameText}
                            onChange={(e) => setRenameText(e.target.value)}
                            className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white"
                          />
                          <button
                            type="button"
                            onClick={() => handleConfirmRename(item.id)}
                            className="p-1.5 rounded-lg bg-emerald-600 text-white"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setRenamingId(null)}
                            className="p-1.5 rounded-lg bg-slate-800 text-slate-300"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-sm font-bold truncate">
                                {item.name}
                                {isActive && (
                                  <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-blue-600 text-white">
                                    Open
                                  </span>
                                )}
                              </p>
                              <p className="text-[11px] text-slate-400 flex items-center gap-2 mt-1">
                                <span>{item.gateCount || 0} gates</span>
                                <span>•</span>
                                <span>{item.wireCount || 0} wires</span>
                                <span>•</span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3 w-3" /> {formatTime(item.updatedAt)}
                                </span>
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 mt-3">
                            <button
                              type="button"
                              onClick={() => handleLoad(item)}
                              className="flex-1 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-bold"
                            >
                              Open / Continue
                            </button>
                            <button
                              type="button"
                              title="Rename"
                              onClick={() => {
                                setRenamingId(item.id);
                                setRenameText(item.name);
                              }}
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              title="Delete"
                              onClick={() => handleDelete(item)}
                              className="p-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900/70 text-rose-300"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SavedCircuitsBar;