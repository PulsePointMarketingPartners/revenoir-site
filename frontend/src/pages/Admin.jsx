import { useCallback, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { http, asList, errMsg } from "../lib/api";
import { useAuth } from "../components/AuthProvider";

const fmt = (s) => (s ? new Date(s).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }) : "");
const Empty = ({ t }) => <p className="text-[var(--mist)] py-10">{t}</p>;
const Th = ({ children }) => <th className="text-left font-mono text-xs tracking-[0.2em] uppercase text-[var(--mist)] font-normal py-3 pr-6">{children}</th>;

const Reservations = ({ rows, reload }) => {
  const setStatus = async (id, status) => {
    try { await http.patch(`/admin/reservations/${id}`, { status }); reload(); } catch (e) { toast.error(errMsg(e)); }
  };
  if (!rows.length) return <Empty t="No reservation requests yet." />;
  const statusSelect = (r, suffix = "") => (
    <select value={r.status} onChange={(e) => setStatus(r.id, e.target.value)} data-testid={`admin-reservation-status${suffix}-${r.id}`} className="bg-[var(--noir)] border border-[var(--line)] px-3 py-2 text-[var(--bone)]">
      {["pending", "confirmed", "archived"].map((s) => <option key={s} value={s}>{s}</option>)}
    </select>
  );
  return (
    <>
    <div className="md:hidden space-y-4" data-testid="admin-reservations-cards">
      {rows.map((r) => (
        <div key={r.id} className="border border-[var(--line)] p-5 space-y-2 text-sm">
          <p className="text-base text-[var(--bone)]">{r.first_name} {r.last_name}</p>
          <a href={`mailto:${r.email}`} className="block text-[var(--gold)] break-all">{r.email}</a>
          {r.phone && <a href={`tel:${r.phone}`} className="block text-[var(--stone)]">{r.phone}</a>}
          <p className="text-[var(--stone)]">{r.check_in} to {r.check_out} · {r.guests} guests</p>
          {r.message && <p className="text-[var(--stone)]">{r.message}</p>}
          <p className="text-xs text-[var(--mist)]">Received {fmt(r.created_at)}</p>
          <div className="pt-2">{statusSelect(r, "-m")}</div>
        </div>
      ))}
    </div>
    <div className="hidden md:block overflow-x-auto" data-lenis-prevent>
      <table className="w-full min-w-[900px] text-sm" data-testid="admin-reservations-table">
        <thead className="border-b border-[var(--line)]"><tr><Th>Received</Th><Th>Guest</Th><Th>Dates</Th><Th>Guests</Th><Th>Message</Th><Th>Status</Th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b border-[var(--line)] align-top" data-testid={`admin-reservation-${r.id}`}>
              <td className="py-4 pr-6 text-[var(--mist)] whitespace-nowrap">{fmt(r.created_at)}</td>
              <td className="py-4 pr-6"><p className="text-[var(--bone)]">{r.first_name} {r.last_name}</p><a href={`mailto:${r.email}`} className="text-[var(--gold)]">{r.email}</a><p className="text-[var(--mist)]">{r.phone}</p></td>
              <td className="py-4 pr-6 whitespace-nowrap text-[var(--stone)]">{r.check_in} → {r.check_out}</td>
              <td className="py-4 pr-6 text-[var(--stone)]">{r.guests}</td>
              <td className="py-4 pr-6 text-[var(--stone)] max-w-xs">{r.message || "—"}</td>
              <td className="py-4">
                <select value={r.status} onChange={(e) => setStatus(r.id, e.target.value)} data-testid={`admin-reservation-status-${r.id}`} className="bg-[var(--noir)] border border-[var(--line)] px-3 py-2 text-[var(--bone)]">
                  {["pending", "confirmed", "archived"].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                {!r.email_sent && <p className="mt-2 text-xs text-[var(--gold)]">Email not delivered</p>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
};

const Messages = ({ rows, reload }) => {
  const del = async (id) => { await http.delete(`/admin/contacts/${id}`); reload(); };
  if (!rows.length) return <Empty t="No messages yet." />;
  return (
    <div className="space-y-4" data-testid="admin-messages-list">
      {rows.map((m) => (
        <div key={m.id} className="border border-[var(--line)] p-6 flex justify-between gap-6" data-testid={`admin-message-${m.id}`}>
          <div><p className="text-[var(--bone)]">{m.name} · <a href={`mailto:${m.email}`} className="text-[var(--gold)]">{m.email}</a></p><p className="text-xs text-[var(--mist)] mt-1">{fmt(m.created_at)}</p><p className="mt-4 text-[var(--stone)] whitespace-pre-wrap">{m.message}</p></div>
          <button onClick={() => del(m.id)} data-testid={`admin-message-delete-${m.id}`} aria-label="Delete" className="h-10 w-10 shrink-0 grid place-items-center border border-[var(--line)] hover:border-red-400"><Trash2 className="h-4 w-4" /></button>
        </div>
      ))}
    </div>
  );
};

const Availability = ({ rows, reload }) => {
  const [f, setF] = useState({ start: "", end: "", note: "" });
  const add = async (e) => {
    e.preventDefault();
    try { await http.post("/admin/availability", f); setF({ start: "", end: "", note: "" }); reload(); toast.success("Dates blocked"); } catch (err) { toast.error(errMsg(err)); }
  };
  const del = async (id) => { await http.delete(`/admin/availability/${id}`); reload(); };
  return (
    <div className="grid lg:grid-cols-2 gap-12">
      <form onSubmit={add} className="grid gap-6 border border-[var(--line)] p-8 self-start" data-testid="admin-block-form">
        <p className="font-display text-2xl text-[var(--bone)]">Mark dates as booked</p>
        <div className="grid grid-cols-2 gap-6">
          <label><span className="field-label">From</span><input required type="date" className="field" value={f.start} onChange={(e) => setF({ ...f, start: e.target.value })} data-testid="admin-block-start" /></label>
          <label><span className="field-label">To</span><input required type="date" className="field" value={f.end} onChange={(e) => setF({ ...f, end: e.target.value })} data-testid="admin-block-end" /></label>
        </div>
        <label><span className="field-label">Private note</span><input className="field" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} data-testid="admin-block-note" /></label>
        <button data-testid="admin-block-date-button" className="bg-[var(--bone)] text-[var(--noir)] py-4 font-mono text-xs tracking-[0.25em] uppercase hover:bg-[var(--gold)] transition-colors">Block dates</button>
      </form>
      <div className="space-y-3" data-testid="admin-blocks-list">
        {!rows.length && <Empty t="No booked dates yet. The public calendar shows every date as available." />}
        {rows.map((b) => (
          <div key={b.id} className="flex items-center justify-between border border-[var(--line)] px-5 py-4" data-testid={`admin-block-${b.id}`}>
            <div><p className="text-[var(--bone)]">{b.start} → {b.end}</p>{b.note && <p className="text-xs text-[var(--mist)] mt-1">{b.note}</p>}</div>
            <button onClick={() => del(b.id)} data-testid={`admin-block-delete-${b.id}`} aria-label="Remove" className="h-10 w-10 grid place-items-center border border-[var(--line)] hover:border-red-400"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
};

const EMPTY_REVIEW = { name: "", location: "", rating: 5, text: "" };

const AddGoogleReview = ({ reload }) => {
  const [f, setF] = useState(EMPTY_REVIEW);
  const submit = async (e) => {
    e.preventDefault();
    try { await http.post("/admin/reviews", { ...f, rating: Number(f.rating), source: "google", featured: true }); setF(EMPTY_REVIEW); reload(); toast.success("Review added and featured on the home page"); }
    catch (err) { toast.error(errMsg(err)); }
  };
  return (
    <form onSubmit={submit} className="grid gap-6 border border-[var(--line)] p-8 mb-10" data-testid="admin-add-review-form">
      <p className="font-display text-2xl text-[var(--bone)]">Add a review from Google</p>
      <div className="grid sm:grid-cols-3 gap-6">
        <label><span className="field-label">Guest name</span><input required className="field" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} data-testid="admin-add-review-name" /></label>
        <label><span className="field-label">From (optional)</span><input className="field" value={f.location} onChange={(e) => setF({ ...f, location: e.target.value })} data-testid="admin-add-review-location" /></label>
        <label><span className="field-label">Stars</span><select className="field bg-[var(--noir)]" value={f.rating} onChange={(e) => setF({ ...f, rating: e.target.value })} data-testid="admin-add-review-rating">{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
      </div>
      <label><span className="field-label">Review text</span><textarea required minLength={10} rows={3} className="field resize-none" value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} data-testid="admin-add-review-text" /></label>
      <button data-testid="admin-add-review-submit" className="justify-self-start bg-[var(--bone)] text-[var(--noir)] px-6 py-3 font-mono text-xs tracking-[0.18em] uppercase hover:bg-[var(--gold)] transition-colors">Add and feature</button>
    </form>
  );
};

const ReviewsAdmin = ({ rows, reload }) => {
  const patch = async (id, body) => { await http.patch(`/admin/reviews/${id}`, body); reload(); };
  const del = async (id) => { await http.delete(`/admin/reviews/${id}`); reload(); };
  return (
    <div>
      <AddGoogleReview reload={reload} />
      {!rows.length ? <Empty t="No reviews yet." /> : (
    <div className="space-y-4" data-testid="admin-reviews-list">
      {rows.map((r) => (
        <div key={r.id} className="border border-[var(--line)] p-6" data-testid={`admin-review-${r.id}`}>
          <div className="flex justify-between gap-4"><p className="text-[var(--bone)]">{r.name} · {r.rating}★ {r.location && `· ${r.location}`} {r.source === "google" && "· Google"}</p><span className={`font-mono text-xs uppercase tracking-[0.2em] ${r.approved ? "text-[var(--tide)]" : "text-[var(--stone)]"}`}>{r.approved ? (r.featured ? "Published · on home page" : "Published") : "Awaiting approval"}</span></div>
          <p className="mt-3 text-[var(--stone)]">{r.text}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button onClick={() => patch(r.id, { approved: !r.approved })} data-testid={`admin-review-toggle-${r.id}`} className="border border-[var(--line)] px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] hover:border-[var(--gold)]">{r.approved ? "Unpublish" : "Approve"}</button>
            <button onClick={() => patch(r.id, { featured: !r.featured, ...(r.featured ? {} : { approved: true }) })} data-testid={`admin-review-feature-${r.id}`} className="border border-[var(--line)] px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] hover:border-[var(--gold)]">{r.featured ? "Remove from home" : "Feature on home"}</button>
            <button onClick={() => del(r.id)} data-testid={`admin-review-delete-${r.id}`} className="border border-[var(--line)] px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] hover:border-red-400">Delete</button>
          </div>
        </div>
      ))}
    </div>
      )}
    </div>
  );
};

export default function Admin() {
  const { user, logout } = useAuth();
  const [data, setData] = useState({ res: [], msg: [], av: [], rev: [] });
  const load = useCallback(async () => {
    const [res, msg, av, rev] = await Promise.allSettled([http.get("/admin/reservations"), http.get("/admin/contacts"), http.get("/admin/availability"), http.get("/admin/reviews")]);
    const v = (p) => (p.status === "fulfilled" ? asList(p.value) : []);
    setData({ res: v(res), msg: v(msg), av: v(av), rev: v(rev) });
  }, []);
  useEffect(() => { if (user) load(); return undefined; }, [user, load]);
  if (user === null) return <main className="min-h-screen" />;
  if (!user) return <Navigate to="/admin/login" replace />;
  const tabs = [["res", "Reservations", data.res.filter((r) => r.status === "pending").length], ["msg", "Messages", data.msg.length], ["av", "Availability", data.av.length], ["rev", "Reviews", data.rev.filter((r) => !r.approved).length]];
  return (
    <main className="mx-auto max-w-[1600px] px-6 lg:px-12 pt-32 pb-24 min-h-screen" data-testid="admin-dashboard">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
        <div><h1 className="font-display text-4xl text-[var(--bone)]">Owner inbox</h1></div>
        <button onClick={logout} data-testid="admin-logout-button" className="border border-[var(--line)] px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] hover:border-[var(--gold)]">Sign out</button>
      </div>
      <Tabs defaultValue="res">
        <TabsList className="h-auto flex flex-wrap justify-start gap-2 bg-transparent p-0 mb-10">
          {tabs.map(([k, l, n]) => (
            <TabsTrigger key={k} value={k} data-testid={`admin-tab-${k}`} className="border border-[var(--line)] px-5 py-3 font-mono text-xs tracking-[0.2em] uppercase text-[var(--stone)] data-[state=active]:bg-[var(--bone)] data-[state=active]:text-[var(--noir)]">{l}{n > 0 && <span className="ml-2 text-[var(--gold)]">{n}</span>}</TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="res"><Reservations rows={data.res} reload={load} /></TabsContent>
        <TabsContent value="msg"><Messages rows={data.msg} reload={load} /></TabsContent>
        <TabsContent value="av"><Availability rows={data.av} reload={load} /></TabsContent>
        <TabsContent value="rev"><ReviewsAdmin rows={data.rev} reload={load} /></TabsContent>
      </Tabs>
    </main>
  );
}
