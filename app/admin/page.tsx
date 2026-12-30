"use client";

import { useState, useEffect } from "react";
import { INITIAL_STUDENTS, StudentRecord, calculateAge } from "@/data/dojo";

type AdminTab = "roster" | "attendance" | "kumite";
type AttendanceStatus = "None" | "Present" | "Absent" | "Holiday";

interface FighterSlot {
  id: number | null;
  name: string;
}

interface BracketMatch {
  p1: FighterSlot | null;
  p2: FighterSlot | null;
  winner: FighterSlot | null;
}

interface ScoreState {
  score: number;
  senshu: boolean;
  chui: number;
}

const BELTS = ["White", "Yellow", "Orange", "Green", "Blue", "Purple", "Brown", "Black"];

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<AdminTab>("roster");
  const [toast, setToast] = useState<string | null>(null);

  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [editId, setEditId] = useState<number | null>(null);
  const [formName, setFormName] = useState("");
  const [formDob, setFormDob] = useState("");
  const [formBelt, setFormBelt] = useState("White");

  const [attendanceDate, setAttendanceDate] = useState("2026-12-30");
  const [attendanceMap, setAttendanceMap] = useState<Record<number, AttendanceStatus>>({});

  const [kumiteSize, setKumiteSize] = useState<2 | 4 | 8>(4);
  const [kumiteSearch, setKumiteSearch] = useState("");
  const [queue, setQueue] = useState<FighterSlot[]>([]);
  const [bracket, setBracket] = useState<BracketMatch[][]>([]);

  const [activeMatch, setActiveMatch] = useState<{ rIdx: number; mIdx: number } | null>(null);
  const [sbDefaultTime, setSbDefaultTime] = useState(120);
  const [sbTimeLeft, setSbTimeLeft] = useState(120);
  const [sbRunning, setSbRunning] = useState(false);
  const [sbRed, setSbRed] = useState<ScoreState>({ score: 0, senshu: false, chui: 0 });
  const [sbBlue, setSbBlue] = useState<ScoreState>({ score: 0, senshu: false, chui: 0 });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    if (!sbRunning) return;
    if (sbTimeLeft <= 0) {
      setSbRunning(false);
      showToast("Time up!");
      return;
    }
    const id = setInterval(() => {
      setSbTimeLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [sbRunning, sbTimeLeft]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;
    setIsLoggedIn(true);
    setUsername("");
    setPassword("");
    showToast("Signed in to Sensei Portal");
  };

  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formDob) return;

    if (editId !== null) {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === editId ? { ...s, name: formName.trim(), dob: formDob, belt: formBelt } : s
        )
      );
      showToast("Student updated");
    } else {
      const nextId = students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 1;
      setStudents((prev) => [
        ...prev,
        {
          id: nextId,
          name: formName.trim(),
          dob: formDob,
          belt: formBelt,
          wins: 0,
          matches: 0,
          attendance: {},
        },
      ]);
      showToast("Student enrolled");
    }

    setEditId(null);
    setFormName("");
    setFormDob("");
    setFormBelt("White");
  };

  const startEdit = (student: StudentRecord) => {
    setEditId(student.id);
    setFormName(student.name);
    setFormDob(student.dob);
    setFormBelt(student.belt);
  };

  const deleteStudent = (id: number) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setQueue((prev) => prev.filter((q) => q.id !== id));
    showToast("Student removed");
  };

  const setAllAttendance = (status: AttendanceStatus) => {
    const next: Record<number, AttendanceStatus> = {};
    students.forEach((s) => {
      next[s.id] = status;
    });
    setAttendanceMap(next);
    showToast(`All marked as ${status}`);
  };

  const saveAttendance = () => {
    setStudents((prev) =>
      prev.map((s) => {
        const status = attendanceMap[s.id];
        if (!status || status === "None") return s;
        return {
          ...s,
          attendance: { ...s.attendance, [attendanceDate]: status },
        };
      })
    );
    showToast(`Attendance saved for ${attendanceDate}`);
  };

  const toggleQueue = (student: StudentRecord) => {
    const exists = queue.some((q) => q.id === student.id);
    if (exists) {
      setQueue((prev) => prev.filter((q) => q.id !== student.id));
      return;
    }
    if (queue.length >= kumiteSize) {
      showToast(`Bracket is full (${kumiteSize})`);
      return;
    }
    setQueue((prev) => [...prev, { id: student.id, name: student.name }]);
  };

  const advanceSlot = (rounds: BracketMatch[][], rIdx: number, mIdx: number, fighter: FighterSlot) => {
    const nextR = rIdx + 1;
    if (nextR < rounds.length) {
      const nextM = Math.floor(mIdx / 2);
      if (mIdx % 2 === 0) rounds[nextR][nextM].p1 = fighter;
      else rounds[nextR][nextM].p2 = fighter;
    }
  };

  const resolveByes = (rounds: BracketMatch[][]) => {
    for (let r = 0; r < rounds.length; r++) {
      for (let m = 0; m < rounds[r].length; m++) {
        const match = rounds[r][m];
        if (match.winner || !match.p1 || !match.p2) continue;
        if (match.p1.name !== "BYE" && match.p2.name === "BYE") {
          match.winner = match.p1;
          advanceSlot(rounds, r, m, match.p1);
        } else if (match.p1.name === "BYE" && match.p2.name !== "BYE") {
          match.winner = match.p2;
          advanceSlot(rounds, r, m, match.p2);
        } else if (match.p1.name === "BYE" && match.p2.name === "BYE") {
          match.winner = { id: null, name: "BYE" };
          advanceSlot(rounds, r, m, match.winner);
        }
      }
    }
  };

  const generateBracket = (randomize = false) => {
    if (queue.length < 2) {
      showToast("Select at least 2 fighters");
      return;
    }
    const list = randomize ? [...queue].sort(() => Math.random() - 0.5) : [...queue];
    const numRounds = Math.log2(kumiteSize);
    const matchesInFirst = kumiteSize / 2;

    const round0: BracketMatch[] = [];
    for (let i = 0; i < matchesInFirst; i++) {
      round0.push({
        p1: list[i] || { id: null, name: "BYE" },
        p2: list[i + matchesInFirst] || { id: null, name: "BYE" },
        winner: null,
      });
    }

    const rounds: BracketMatch[][] = [round0];
    for (let r = 1; r < numRounds; r++) {
      const count = kumiteSize / Math.pow(2, r + 1);
      rounds.push(Array.from({ length: count }, () => ({ p1: null, p2: null, winner: null })));
    }

    resolveByes(rounds);
    setBracket(rounds);
    showToast(randomize ? "Bracket randomized" : "Bracket generated");
  };

  const openScoreboard = (rIdx: number, mIdx: number) => {
    setActiveMatch({ rIdx, mIdx });
    setSbRunning(false);
    setSbTimeLeft(sbDefaultTime);
    setSbRed({ score: 0, senshu: false, chui: 0 });
    setSbBlue({ score: 0, senshu: false, chui: 0 });
  };

  const advanceWinner = (side: "red" | "blue") => {
    if (!activeMatch) return;
    const { rIdx, mIdx } = activeMatch;
    const cloned = bracket.map((round) => round.map((m) => ({ ...m })));
    const match = cloned[rIdx][mIdx];
    const winner = side === "red" ? match.p1 : match.p2;
    const loser = side === "red" ? match.p2 : match.p1;
    if (!winner) return;

    match.winner = winner;
    advanceSlot(cloned, rIdx, mIdx, winner);
    resolveByes(cloned);
    setBracket(cloned);

    setStudents((prev) =>
      prev.map((s) => {
        if (winner.id && s.id === winner.id) {
          return { ...s, wins: s.wins + 1, matches: s.matches + 1 };
        }
        if (loser && loser.id && s.id === loser.id) {
          return { ...s, matches: s.matches + 1 };
        }
        return s;
      })
    );

    setSbRunning(false);
    setActiveMatch(null);
    showToast(`${winner.name} advances`);
  };

  const filteredPool = students.filter((s) => {
    const q = kumiteSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      s.name.toLowerCase().includes(q) ||
      s.belt.toLowerCase().includes(q) ||
      String(calculateAge(s.dob)) === q
    );
  });

  const formatTime = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  if (!isLoggedIn) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-md border border-gold/25 bg-sumi-light/70 p-10">
          <p className="font-serif-jp text-crimson-bright text-xs tracking-[0.45em] mb-3">
            管理者入口
          </p>
          <h1 className="font-serif-display text-3xl text-washi tracking-wide">
            Sensei Portal
          </h1>
          <p className="text-xs text-washi-muted mt-2 mb-8">
            Frontend preview mode — enter any username and password to unlock the desk.
          </p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.25em] text-gold mb-2">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="sensei"
                className="w-full bg-transparent border-b border-gold/35 focus:border-crimson py-2.5 text-sm text-washi focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.25em] text-gold mb-2">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent border-b border-gold/35 focus:border-crimson py-2.5 text-sm text-washi focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-crimson hover:bg-crimson-bright text-washi text-xs uppercase tracking-[0.25em] font-serif-display transition-colors cursor-pointer"
            >
              Enter Portal
            </button>
          </form>
        </div>
      </main>
    );
  }

  const currentMatchObj = activeMatch ? bracket[activeMatch.rIdx]?.[activeMatch.mIdx] : null;
  const finalMatch = bracket.length > 0 ? bracket[bracket.length - 1][0] : null;

  return (
    <main className="max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-gold/15">
        <div>
          <p className="font-serif-jp text-crimson-bright text-xs tracking-[0.45em] mb-2">
            指導員管理室
          </p>
          <h1 className="font-serif-display text-3xl md:text-5xl text-washi tracking-wide">
            Sensei Desk
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setIsLoggedIn(false)}
          className="self-start md:self-auto px-5 py-2.5 border border-crimson/60 text-crimson-bright text-xs uppercase tracking-[0.2em] hover:bg-crimson hover:text-washi transition-colors cursor-pointer"
        >
          Logout
        </button>
      </div>

      <div className="flex flex-wrap gap-8 py-6 border-b border-gold/15 mb-12">
        {[
          { id: "roster", label: "Roster CRUD", kanji: "名簿" },
          { id: "attendance", label: "Attendance", kanji: "出席" },
          { id: "kumite", label: "Kumite Arena", kanji: "組手" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as AdminTab)}
            className={`pb-2 flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] border-b-2 transition-colors cursor-pointer ${
              activeTab === tab.id
                ? "border-crimson text-gold"
                : "border-transparent text-washi-muted hover:text-washi"
            }`}
          >
            <span className="font-serif-jp text-sm">{tab.kanji}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {activeTab === "roster" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <form onSubmit={handleSaveStudent} className="lg:col-span-4 space-y-6">
            <p className="text-xs uppercase tracking-[0.25em] text-gold">
              {editId !== null ? "Update Student" : "Enroll New Student"}
            </p>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.25em] text-washi-muted mb-2">
                Full Name
              </label>
              <input
                type="text"
                required
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                className="w-full bg-transparent border-b border-gold/30 focus:border-crimson py-2.5 text-sm text-washi focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.25em] text-washi-muted mb-2">
                Date of Birth
              </label>
              <input
                type="date"
                required
                value={formDob}
                onChange={(e) => setFormDob(e.target.value)}
                className="w-full bg-transparent border-b border-gold/30 focus:border-crimson py-2.5 text-sm text-washi focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.25em] text-washi-muted mb-2">
                Belt Rank
              </label>
              <select
                value={formBelt}
                onChange={(e) => setFormBelt(e.target.value)}
                className="w-full bg-sumi border-b border-gold/30 focus:border-crimson py-2.5 text-sm text-washi focus:outline-none"
              >
                {BELTS.map((b) => (
                  <option key={b} value={b}>
                    {b} Belt
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 py-3 bg-crimson hover:bg-crimson-bright text-washi text-xs uppercase tracking-[0.2em] cursor-pointer"
              >
                {editId !== null ? "Update" : "Add Student"}
              </button>
              {editId !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setEditId(null);
                    setFormName("");
                    setFormDob("");
                    setFormBelt("White");
                  }}
                  className="px-4 py-3 border border-gold/30 text-gold text-xs uppercase tracking-[0.2em] cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-8 divide-y divide-gold/15 border-t border-b border-gold/15">
            {students.map((s) => (
              <div key={s.id} className="py-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-serif-display text-lg text-washi">{s.name}</p>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold/80 mt-0.5">
                    {s.belt} Belt · Age {calculateAge(s.dob)}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => startEdit(s)}
                    className="px-4 py-1.5 border border-gold/30 text-gold text-[11px] uppercase tracking-widest hover:bg-gold/10 cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteStudent(s.id)}
                    className="px-4 py-1.5 border border-crimson/40 text-crimson-bright text-[11px] uppercase tracking-widest hover:bg-crimson/15 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "attendance" && (
        <div>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.25em] text-gold mb-2">
                Class Date
              </label>
              <input
                type="date"
                value={attendanceDate}
                onChange={(e) => setAttendanceDate(e.target.value)}
                className="bg-transparent border-b border-gold/35 focus:border-crimson py-2 text-sm text-washi focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              {(["Present", "Absent", "Holiday", "None"] as AttendanceStatus[]).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setAllAttendance(status)}
                  className="px-4 py-2 border border-gold/30 text-xs uppercase tracking-widest text-washi-muted hover:text-gold hover:border-gold cursor-pointer"
                >
                  All {status === "None" ? "Reset" : status}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-gold/15 border-t border-b border-gold/15">
            {students.map((s) => (
              <div key={s.id} className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-serif-display text-base text-washi">{s.name}</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-washi-muted">
                    {s.belt} Belt
                  </p>
                </div>
                <select
                  value={attendanceMap[s.id] || "None"}
                  onChange={(e) =>
                    setAttendanceMap((prev) => ({
                      ...prev,
                      [s.id]: e.target.value as AttendanceStatus,
                    }))
                  }
                  className="bg-sumi border border-gold/30 px-4 py-2 text-xs text-washi focus:outline-none focus:border-crimson"
                >
                  <option value="None">None</option>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Holiday">Holiday</option>
                </select>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={saveAttendance}
            className="mt-8 px-10 py-4 bg-crimson hover:bg-crimson-bright text-washi text-xs uppercase tracking-[0.25em] font-serif-display cursor-pointer"
          >
            Save Attendance
          </button>
        </div>
      )}

      {activeTab === "kumite" && (
        <div>
          {bracket.length === 0 ? (
            <div className="space-y-8">
              <div className="flex flex-wrap gap-4">
                {([2, 4, 8] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setKumiteSize(size);
                      setQueue((prev) => prev.slice(0, size));
                    }}
                    className={`px-6 py-2.5 text-xs uppercase tracking-[0.2em] border cursor-pointer ${
                      kumiteSize === size
                        ? "border-crimson bg-crimson text-washi"
                        : "border-gold/30 text-gold hover:border-gold"
                    }`}
                  >
                    {size === 2 ? "Individual (2)" : `${size}-Man Bracket`}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <input
                    type="text"
                    value={kumiteSearch}
                    onChange={(e) => setKumiteSearch(e.target.value)}
                    placeholder="Search fighters by name, belt, or age..."
                    className="w-full bg-transparent border-b border-gold/35 focus:border-crimson py-2.5 text-sm text-washi mb-6 focus:outline-none"
                  />
                  <div className="divide-y divide-gold/15 border-t border-b border-gold/15 max-h-80 overflow-y-auto">
                    {filteredPool.map((s) => {
                      const inQueue = queue.some((q) => q.id === s.id);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => toggleQueue(s)}
                          className={`w-full py-3.5 px-2 flex items-center justify-between text-left cursor-pointer ${
                            inQueue ? "text-gold bg-gold/[0.04]" : "text-washi hover:bg-gold/[0.02]"
                          }`}
                        >
                          <span className="font-serif-display text-sm">{s.name}</span>
                          <span className="text-[11px] uppercase tracking-widest text-washi-muted">
                            {s.belt} · {calculateAge(s.dob)}y
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-gold mb-6">
                    Selected Queue ({queue.length} / {kumiteSize})
                  </p>
                  <div className="divide-y divide-gold/15 border-t border-b border-gold/15 min-h-[160px]">
                    {queue.length === 0 ? (
                      <p className="py-10 text-xs text-washi-muted">
                        Click fighters on the left to add them to the bracket.
                      </p>
                    ) : (
                      queue.map((f, idx) => (
                        <div key={`${f.id}-${idx}`} className="py-3.5 flex items-center justify-between">
                          <span className="text-sm text-washi">
                            <span className="text-gold mr-3">{idx + 1}.</span>
                            {f.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQueue((prev) => prev.filter((q) => q.id !== f.id))}
                            className="text-xs text-crimson-bright cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="flex flex-wrap gap-4 mt-6">
                    <button
                      type="button"
                      onClick={() => generateBracket(false)}
                      className="px-8 py-3.5 bg-crimson hover:bg-crimson-bright text-washi text-xs uppercase tracking-[0.2em] cursor-pointer"
                    >
                      Generate Bracket
                    </button>
                    <button
                      type="button"
                      onClick={() => generateBracket(true)}
                      className="px-6 py-3.5 border border-gold/40 text-gold text-xs uppercase tracking-[0.2em] hover:bg-gold/10 cursor-pointer"
                    >
                      Randomize
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
                <p className="text-xs uppercase tracking-[0.22em] text-washi-muted">
                  Click any ready bout to launch the live scoreboard.
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => generateBracket(true)}
                    className="px-5 py-2 border border-gold/30 text-gold text-xs uppercase tracking-widest cursor-pointer"
                  >
                    Randomize
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBracket([]);
                      setActiveMatch(null);
                      setQueue([]);
                    }}
                    className="px-5 py-2 border border-crimson/50 text-crimson-bright text-xs uppercase tracking-widest cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto pb-4">
                <div className="flex gap-10 min-w-max items-center">
                  {bracket.map((round, rIdx) => (
                    <div key={rIdx} className="flex flex-col justify-around gap-6 w-60">
                      {round.map((match, mIdx) => {
                        const isBye = match.p1?.name === "BYE" || match.p2?.name === "BYE";
                        const ready = match.p1 && match.p2 && !isBye && !match.winner;
                        return (
                          <div
                            key={mIdx}
                            onClick={() => ready && openScoreboard(rIdx, mIdx)}
                            className={`border ${
                              ready
                                ? "border-crimson cursor-pointer hover:bg-gold/[0.03]"
                                : "border-gold/20"
                            }`}
                          >
                            <div
                              className={`px-4 py-3 text-sm border-b border-gold/15 ${
                                match.winner && match.winner.id === match.p1?.id
                                  ? "text-emerald-400 bg-emerald-500/10"
                                  : match.p1?.name === "BYE"
                                  ? "text-washi-muted/40 italic"
                                  : "text-washi"
                              }`}
                            >
                              {match.p1 ? match.p1.name : "TBD"}
                            </div>
                            <div
                              className={`px-4 py-3 text-sm ${
                                match.winner && match.winner.id === match.p2?.id
                                  ? "text-emerald-400 bg-emerald-500/10"
                                  : match.p2?.name === "BYE"
                                  ? "text-washi-muted/40 italic"
                                  : "text-washi"
                              }`}
                            >
                              {match.p2 ? match.p2.name : "TBD"}
                            </div>
                            {ready && (
                              <div className="bg-crimson text-washi text-[10px] uppercase tracking-[0.25em] text-center py-1.5">
                                Launch Scoreboard
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}

                  {finalMatch?.winner && finalMatch.winner.name !== "BYE" && (
                    <div className="px-8 py-6 border border-gold/50 text-center">
                      <p className="font-serif-jp text-gold text-2xl mb-1">優勝</p>
                      <p className="font-serif-display text-xl text-washi">
                        {finalMatch.winner.name}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.25em] text-gold mt-1">
                        Champion
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeMatch && currentMatchObj && (
        <div className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-4xl bg-sumi border border-gold/30 p-6 md:p-8 relative">
            <button
              type="button"
              onClick={() => {
                setSbRunning(false);
                setActiveMatch(null);
              }}
              className="absolute top-4 right-5 text-washi-muted hover:text-washi text-2xl cursor-pointer"
            >
              ×
            </button>

            <div className="text-center mb-6">
              <div className="flex justify-center gap-2 mb-3">
                {[60, 90, 120].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => {
                      setSbRunning(false);
                      setSbDefaultTime(sec);
                      setSbTimeLeft(sec);
                    }}
                    className="px-3 py-1 border border-gold/30 text-[11px] text-gold cursor-pointer"
                  >
                    {sec / 60}:00
                  </button>
                ))}
              </div>
              <p
                className={`font-serif-display text-5xl md:text-6xl font-bold ${
                  sbTimeLeft === 0
                    ? "text-crimson-bright"
                    : sbTimeLeft <= 15
                    ? "text-amber-400"
                    : "text-washi"
                }`}
              >
                {formatTime(sbTimeLeft)}
              </p>
              <div className="flex justify-center gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setSbRunning((r) => !r)}
                  className="px-6 py-2 bg-crimson text-washi text-xs uppercase tracking-[0.2em] cursor-pointer"
                >
                  {sbRunning ? "Pause" : "Start"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSbRunning(false);
                    setSbTimeLeft(sbDefaultTime);
                  }}
                  className="px-5 py-2 border border-gold/30 text-gold text-xs uppercase tracking-[0.2em] cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-sky-500/50 bg-sky-500/5 p-5 text-center">
                <p className="text-[11px] uppercase tracking-[0.25em] text-sky-400">Ao (Blue)</p>
                <p className="font-serif-display text-xl text-washi mt-1 truncate">
                  {currentMatchObj.p2?.name}
                </p>
                <p className="font-serif-display text-7xl text-sky-400 my-4">{sbBlue.score}</p>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSbBlue((p) => ({ ...p, senshu: !p.senshu }));
                      setSbRed((p) => ({ ...p, senshu: false }));
                    }}
                    className={`py-2 text-xs uppercase border cursor-pointer ${
                      sbBlue.senshu
                        ? "bg-sky-600 text-washi border-sky-500"
                        : "border-sky-500/50 text-sky-400"
                    }`}
                  >
                    Senshu
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSbBlue((p) => ({ ...p, chui: p.chui >= 5 ? 0 : p.chui + 1 }))
                    }
                    className="py-2 text-xs uppercase border border-sky-500/50 text-sky-400 cursor-pointer"
                  >
                    Chui: {sbBlue.chui}
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  {[
                    { pts: 3, lbl: "Ippon" },
                    { pts: 2, lbl: "Wazari" },
                    { pts: 1, lbl: "Yuko" },
                  ].map((item) => (
                    <button
                      key={item.lbl}
                      type="button"
                      onClick={() =>
                        setSbBlue((p) => ({ ...p, score: p.score + item.pts }))
                      }
                      className="py-2.5 bg-sky-600 hover:bg-sky-500 text-washi text-xs font-semibold cursor-pointer"
                    >
                      +{item.pts} {item.lbl}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSbBlue((p) => ({ ...p, score: Math.max(0, p.score - 1) }))
                    }
                    className="py-2 border border-gold/25 text-xs text-washi-muted cursor-pointer"
                  >
                    Undo
                  </button>
                  <button
                    type="button"
                    onClick={() => advanceWinner("blue")}
                    className="py-2 bg-sky-700 hover:bg-sky-600 text-washi text-xs uppercase tracking-widest cursor-pointer"
                  >
                    Advance
                  </button>
                </div>
              </div>

              <div className="border border-crimson/60 bg-crimson/5 p-5 text-center">
                <p className="text-[11px] uppercase tracking-[0.25em] text-crimson-bright">
                  Aka (Red)
                </p>
                <p className="font-serif-display text-xl text-washi mt-1 truncate">
                  {currentMatchObj.p1?.name}
                </p>
                <p className="font-serif-display text-7xl text-crimson-bright my-4">
                  {sbRed.score}
                </p>
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSbRed((p) => ({ ...p, senshu: !p.senshu }));
                      setSbBlue((p) => ({ ...p, senshu: false }));
                    }}
                    className={`py-2 text-xs uppercase border cursor-pointer ${
                      sbRed.senshu
                        ? "bg-crimson text-washi border-crimson"
                        : "border-crimson/50 text-crimson-bright"
                    }`}
                  >
                    Senshu
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSbRed((p) => ({ ...p, chui: p.chui >= 5 ? 0 : p.chui + 1 }))
                    }
                    className="py-2 text-xs uppercase border border-crimson/50 text-crimson-bright cursor-pointer"
                  >
                    Chui: {sbRed.chui}
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  {[
                    { pts: 3, lbl: "Ippon" },
                    { pts: 2, lbl: "Wazari" },
                    { pts: 1, lbl: "Yuko" },
                  ].map((item) => (
                    <button
                      key={item.lbl}
                      type="button"
                      onClick={() =>
                        setSbRed((p) => ({ ...p, score: p.score + item.pts }))
                      }
                      className="py-2.5 bg-crimson hover:bg-crimson-bright text-washi text-xs font-semibold cursor-pointer"
                    >
                      +{item.pts} {item.lbl}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSbRed((p) => ({ ...p, score: Math.max(0, p.score - 1) }))
                    }
                    className="py-2 border border-gold/25 text-xs text-washi-muted cursor-pointer"
                  >
                    Undo
                  </button>
                  <button
                    type="button"
                    onClick={() => advanceWinner("red")}
                    className="py-2 bg-crimson hover:bg-crimson-bright text-washi text-xs uppercase tracking-widest cursor-pointer"
                  >
                    Advance
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-sumi border border-gold/40 px-5 py-3 text-xs uppercase tracking-[0.2em] text-gold shadow-lg">
          {toast}
        </div>
      )}
    </main>
  );
}