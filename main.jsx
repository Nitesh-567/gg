import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createClient } from '@supabase/supabase-js';
import { BookOpen, LayoutDashboard, ClipboardList, FileText, Calculator, BriefcaseBusiness, UserRound, Mail, LogIn, LogOut, Menu, CheckCircle2, GraduationCap } from 'lucide-react';
import './style.css';

const url = import.meta.env.VITE_SUPABASE_URL;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = url && anon ? createClient(url, anon) : null;

const nav = [
  ['Dashboard', LayoutDashboard], ['Live Syllabus', BookOpen], ['PYQ Library', ClipboardList],
  ['Solved Papers', FileText], ['Formula Sheet', Calculator], ['Career Desk', BriefcaseBusiness],
  ['Self Attendance', CheckCircle2], ['User Profile', UserRound], ['Contact', Mail]
];

function App() {
  const [page, setPage] = useState('Dashboard');
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');
  const [attendance, setAttendance] = useState([]);
  const [profile, setProfile] = useState({ full_name: '', college: '', branch: 'Civil Engineering', semester: '5th Semester' });

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => listener.subscription.unsubscribe();
  }, []);

  async function signIn(e) {
    e.preventDefault();
    if (!supabase) return setNotice('Add Supabase credentials to .env.local first.');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setNotice(error ? error.message : 'Signed in successfully.');
  }
  async function signUp(e) {
    e.preventDefault();
    if (!supabase) return setNotice('Add Supabase credentials to .env.local first.');
    const { error } = await supabase.auth.signUp({ email, password });
    setNotice(error ? error.message : 'Account created. Check your email to confirm your account.');
  }
  async function signOut() { if (supabase) await supabase.auth.signOut(); setSession(null); }
  async function checkIn() {
    if (!session) return setNotice('Sign in to record attendance.');
    const { error } = await supabase.from('attendance').insert({ user_id: session.user.id, attendance_date: new Date().toISOString().slice(0,10), status: 'self_present' });
    setNotice(error ? error.message : 'Your self attendance check-in was saved.');
  }

  const content = {
    Dashboard: <><div className="hero"><span className="eyebrow">LEARN · PRACTICE · GROW</span><h2>Your learning journey,<br/><em>all in one place.</em></h2><p>Track your syllabus, practise with previous papers, revise formulas and plan your career.</p><button onClick={() => setPage('Live Syllabus')}>Explore syllabus →</button></div><div className="cards"><Card icon={<BookOpen/>} title="Live Syllabus" text="Semester-wise subjects and unit progress."/><Card icon={<ClipboardList/>} title="PYQ Library" text="Organised previous-year question papers."/><Card icon={<Calculator/>} title="Formula Sheet" text="Quick engineering revision references."/></div></>,
    'Live Syllabus': <><h2>Live Syllabus</h2><p className="muted">Choose your university, branch and semester. Connect verified syllabus records through the admin workflow.</p><div className="panel"><label>University <select><option>Bihar Engineering University (BEU)</option><option>Other university — configure in admin</option></select></label><label>Branch <select><option>Civil Engineering</option><option>Computer Science</option><option>Mechanical Engineering</option><option>Electrical Engineering</option></select></label><label>Semester <select><option>5th Semester</option>{[1,2,3,4,6,7,8].map(n=><option key={n}>{n}th Semester</option>)}</select></label><p className="muted">No official syllabus records are loaded yet. Add verified subjects and units in the admin content workflow.</p></div></>,
    'PYQ Library': <><h2>PYQ Library</h2><p className="muted">Filter previous-year papers by university, branch, semester, subject and year.</p><div className="panel"><input placeholder="Search subject or paper title"/><p className="muted">Paper records and PDF links will appear here after an admin uploads verified resources.</p></div></>,
    'Solved Papers': <><h2>Solved Question Papers</h2><p className="muted">Exam-ready worked solutions with diagrams, steps and marking guidance.</p><div className="panel">No solved papers published yet. Add solution records from the admin panel.</div></>,
    'Formula Sheet': <><h2>Formula Sheet</h2><p className="muted">Searchable subject-wise formula collection.</p><div className="panel"><p><b>Open channel discharge</b> — Q = A × V</p><p><b>Superelevation (common highway relation)</b> — e + f = V² / (127R)</p><p className="muted">Check units, assumptions and your course reference before using a formula.</p></div></>,
    'Career Desk': <><h2>Career Desk</h2><div className="cards"><Card title="Government exams" text="SSC JE, RRB JE, GATE and state recruitment."/><Card title="Internships" text="Site, design, planning and public-sector experience."/><Card title="Skill builder" text="AutoCAD, Excel, estimation, surveying and communication."/></div></>,
    'Self Attendance': <><h2>Self Attendance</h2><p className="muted">Personal check-in record. This is not official college attendance.</p><div className="panel"><button onClick={checkIn}>Mark today's attendance</button><p className="muted">Attendance history is stored against your signed-in account when Supabase is configured.</p></div></>,
    'User Profile': <><h2>User Profile</h2><div className="panel"><label>Full name<input value={profile.full_name} onChange={e=>setProfile({...profile,full_name:e.target.value})}/></label><label>College<input value={profile.college} onChange={e=>setProfile({...profile,college:e.target.value})}/></label><label>Branch<input value={profile.branch} onChange={e=>setProfile({...profile,branch:e.target.value})}/></label><label>Semester<input value={profile.semester} onChange={e=>setProfile({...profile,semester:e.target.value})}/></label><p className="muted">Profile persistence can be wired to the profiles table after project setup.</p></div></>,
    Contact: <><h2>Contact GyanHub</h2><div className="panel"><label>Your message<textarea placeholder="Share feedback, report an issue or ask a question."/></label><button onClick={()=>setNotice('Connect an email or support-ticket service to receive messages.')}>Submit message</button></div></>
  };

  return <div className="shell"><aside className="sidebar"><div className="brand"><span className="brandmark">G</span><b>Gyan<span>Hub</span></b><small>2.0</small></div><div className="navlabel">STUDENT WORKSPACE</div>{nav.map(([name, Icon])=><button key={name} className={page===name?'nav active':'nav'} onClick={()=>setPage(name)}><Icon size={18}/>{name}</button>)}<div className="sidefoot">Learn. Practice. Grow.</div></aside><main className="main"><header><div><div className="eyebrow">YOUR CAMPUS, ONE HUB</div><h1>{page}</h1></div><div className="auth"><span className="muted">{session?.user?.email || 'Guest mode'}</span>{session?<button className="ghost" onClick={signOut}><LogOut size={16}/> Sign out</button>:<button className="ghost" onClick={()=>setPage('Sign in')}><LogIn size={16}/> Sign in</button>}</div></header>{page==='Sign in'?<div className="panel authpanel"><h2>Student account</h2><form onSubmit={signIn}><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label><button>Sign in</button><button type="button" className="ghost" onClick={signUp}>Create account</button></form></div>:content[page]}{notice&&<div className="notice" role="status">{notice}<button onClick={()=>setNotice('')}>×</button></div>}<footer>© 2026 GyanHub · Student learning platform</footer></main></div>;
}
function Card({icon,title,text}) { return <article className="card">{icon&&<div className="cardicon">{icon}</div>}<h3>{title}</h3><p>{text}</p></article> }
createRoot(document.getElementById('root')).render(<App/>);
