import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "girls-trip-pretty-v1";

const defaultChecklist = [
  "Reisepass / Ausweis",
  "Handy + Ladegerät",
  "Powerbank",
  "Outfit für Tag",
  "Outfit für Abend",
  "1 Extra-Look",
  "3 Paar Schuhe: bequem / chic / Abend",
  "Schmuck passend zur Stadt",
  "Skincare light",
  "Make-up Basics",
  "Sonnenbrille",
  "Snacks",
];

const bookingTypes = ["Flug", "Hotel", "Zug", "Restaurant", "Transfer", "Termin"];

const uid = () => Math.random().toString(36).slice(2, 10);

function formatMoney(value) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(Number(value || 0));
}

function fileToDataUrl(file, callback) {
  const reader = new FileReader();
  reader.onload = () => callback(reader.result);
  reader.readAsDataURL(file);
}

function useResponsiveStyles() {
  const [width, setWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isMobile = width < 900;
  const isSmall = width < 560;

  return {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #fff3f7 0%, #f7dfe8 45%, #f8efe8 100%)",
      fontFamily: "Arial, sans-serif",
      color: "#2d1d22",
      padding: isSmall ? "10px" : "16px",
    },
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
    },
    hero: {
      background: "rgba(255,255,255,0.92)",
      borderRadius: "26px",
      padding: isSmall ? "16px" : "22px",
      marginBottom: "16px",
      boxShadow: "0 10px 30px rgba(122,68,87,0.12)",
      border: "1px solid rgba(184,95,125,0.10)",
    },
    badge: {
      display: "inline-block",
      background: "#b85f7d",
      color: "white",
      borderRadius: "999px",
      padding: "8px 12px",
      fontSize: "12px",
      fontWeight: 700,
      marginBottom: "10px",
    },
    shell: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "320px 1fr",
      gap: "16px",
      alignItems: "start",
    },
    card: {
      background: "rgba(255,255,255,0.94)",
      borderRadius: "24px",
      padding: isSmall ? "14px" : "18px",
      boxShadow: "0 10px 28px rgba(122,68,87,0.10)",
      border: "1px solid rgba(184,95,125,0.10)",
      marginBottom: "14px",
    },
    darkCard: {
      background: "linear-gradient(180deg, #4b2b35, #321d23)",
      color: "white",
      borderRadius: "24px",
      padding: isSmall ? "14px" : "18px",
      boxShadow: "0 12px 28px rgba(0,0,0,0.18)",
    },
    sectionTitle: {
      fontSize: isSmall ? "18px" : "20px",
      fontWeight: 700,
      marginBottom: "12px",
    },
    input: {
      width: "100%",
      boxSizing: "border-box",
      padding: "12px 14px",
      borderRadius: "16px",
      border: "1px solid #ead5dd",
      marginBottom: "10px",
      fontSize: "14px",
      background: "white",
    },
    inputDark: {
      width: "100%",
      boxSizing: "border-box",
      padding: "12px 14px",
      borderRadius: "16px",
      border: "1px solid rgba(255,255,255,0.14)",
      marginBottom: "10px",
      fontSize: "14px",
      background: "rgba(255,255,255,0.08)",
      color: "white",
    },
    textarea: {
      width: "100%",
      boxSizing: "border-box",
      padding: "12px 14px",
      borderRadius: "16px",
      border: "1px solid #ead5dd",
      marginBottom: "10px",
      fontSize: "14px",
      background: "white",
      minHeight: "110px",
      resize: "vertical",
    },
    button: {
      width: "100%",
      background: "linear-gradient(135deg, #d69ab0, #b85f7d)",
      color: "white",
      border: "none",
      borderRadius: "16px",
      padding: "14px 18px",
      fontWeight: 700,
      fontSize: "15px",
      cursor: "pointer",
    },
    softButton: {
      background: "#f6e4ea",
      color: "#82495c",
      border: "none",
      borderRadius: "12px",
      padding: "8px 12px",
      fontWeight: 700,
      cursor: "pointer",
    },
    tripButton: {
      width: "100%",
      textAlign: "left",
      border: "1px solid #efdbe1",
      background: "white",
      borderRadius: "18px",
      padding: "14px",
      marginBottom: "10px",
      cursor: "pointer",
    },
    tripButtonActive: {
      width: "100%",
      textAlign: "left",
      border: "1px solid #b85f7d",
      background: "linear-gradient(135deg, #b85f7d, #d69ab0)",
      color: "white",
      borderRadius: "18px",
      padding: "14px",
      marginBottom: "10px",
      cursor: "pointer",
    },
    tabs: {
      display: "flex",
      flexWrap: "wrap",
      gap: "8px",
      marginBottom: "16px",
    },
    tab: {
      border: "1px solid #efdbe1",
      background: "white",
      color: "#82495c",
      borderRadius: "999px",
      padding: "10px 14px",
      fontWeight: 700,
      cursor: "pointer",
      fontSize: isSmall ? "13px" : "14px",
    },
    tabActive: {
      border: "1px solid #b85f7d",
      background: "linear-gradient(135deg, #b85f7d, #d69ab0)",
      color: "white",
      borderRadius: "999px",
      padding: "10px 14px",
      fontWeight: 700,
      cursor: "pointer",
      fontSize: isSmall ? "13px" : "14px",
    },
    item: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: "10px",
      padding: "12px",
      borderRadius: "14px",
      border: "1px solid #f0dde3",
      background: "white",
      marginBottom: "12px",
    },
    statGrid: {
      display: "grid",
      gridTemplateColumns: isSmall ? "1fr 1fr" : "repeat(auto-fit, minmax(170px, 1fr))",
      gap: "12px",
      marginBottom: "16px",
    },
    stat: {
      background: "linear-gradient(180deg, #fff7f9, #f8ebef)",
      borderRadius: "18px",
      padding: "14px",
      border: "1px solid #efdbe1",
      minHeight: "72px",
    },
    small: {
      fontSize: "13px",
      color: "#8f727b",
    },
    imagePreview: {
      width: "100%",
      maxWidth: isSmall ? "100%" : "220px",
      borderRadius: "14px",
      marginTop: "10px",
      display: "block",
      border: "1px solid #efdbe1",
    },
  };
}

export default function App() {
  const s = useResponsiveStyles();

  const [trips, setTrips] = useState([]);
  const [selectedTripId, setSelectedTripId] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  const [tripForm, setTripForm] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
  });

  const [checklistItem, setChecklistItem] = useState("");
  const [expenseForm, setExpenseForm] = useState({
    title: "",
    amount: "",
    category: "Allgemein",
  });

  const [bookingForm, setBookingForm] = useState({
    type: "Flug",
    title: "",
    ref: "",
    notes: "",
  });

  const [noteText, setNoteText] = useState("");
  const [noteImage, setNoteImage] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      setTrips(saved.trips || []);
      setSelectedTripId(saved.selectedTripId || saved.trips?.[0]?.id || null);
    } catch {
      setTrips([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ trips, selectedTripId }));
  }, [trips, selectedTripId]);

  const selectedTrip = useMemo(
    () => trips.find((trip) => trip.id === selectedTripId) || null,
    [trips, selectedTripId]
  );

  const totalSpent = useMemo(
    () => (selectedTrip?.expenses || []).reduce((sum, item) => sum + Number(item.amount || 0), 0),
    [selectedTrip]
  );

  const budgetLeft = Number(selectedTrip?.budget || 0) - totalSpent;
  const doneCount = selectedTrip ? selectedTrip.checklist.filter((item) => item.done).length : 0;

  function updateTrip(updater) {
    setTrips((prev) => prev.map((trip) => (trip.id === selectedTripId ? updater(trip) : trip)));
  }

  function createTrip() {
    if (!tripForm.title || !tripForm.destination) return;

    const newTrip = {
      id: uid(),
      ...tripForm,
      budget: Number(tripForm.budget || 0),
      checklist: defaultChecklist.map((text) => ({
        id: uid(),
        text,
        done: false,
      })),
      expenses: [],
      bookings: [],
      notes: [],
    };

    const next = [newTrip, ...trips];
    setTrips(next);
    setSelectedTripId(newTrip.id);
    setActiveTab("overview");

    setTripForm({
      title: "",
      destination: "",
      startDate: "",
      endDate: "",
      budget: "",
    });
  }

  function deleteTrip(id) {
    const next = trips.filter((trip) => trip.id !== id);
    setTrips(next);
    if (selectedTripId === id) {
      setSelectedTripId(next[0]?.id || null);
    }
  }

  function addChecklistItem() {
    if (!checklistItem.trim()) return;
    updateTrip((trip) => ({
      ...trip,
      checklist: [
        ...trip.checklist,
        { id: uid(), text: checklistItem.trim(), done: false },
      ],
    }));
    setChecklistItem("");
  }

  function toggleChecklist(id) {
    updateTrip((trip) => ({
      ...trip,
      checklist: trip.checklist.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      ),
    }));
  }

  function removeChecklistItem(id) {
    updateTrip((trip) => ({
      ...trip,
      checklist: trip.checklist.filter((item) => item.id !== id),
    }));
  }

  function addExpense() {
    if (!expenseForm.title || !expenseForm.amount) return;
    updateTrip((trip) => ({
      ...trip,
      expenses: [
        { id: uid(), ...expenseForm, amount: Number(expenseForm.amount) },
        ...trip.expenses,
      ],
    }));
    setExpenseForm({ title: "", amount: "", category: "Allgemein" });
  }

  function removeExpense(id) {
    updateTrip((trip) => ({
      ...trip,
      expenses: trip.expenses.filter((item) => item.id !== id),
    }));
  }

  function addBooking() {
    if (!bookingForm.title.trim()) return;
    updateTrip((trip) => ({
      ...trip,
      bookings: [{ id: uid(), ...bookingForm }, ...(trip.bookings || [])],
    }));
    setBookingForm({
      type: "Flug",
      title: "",
      ref: "",
      notes: "",
    });
  }

  function removeBooking(id) {
    updateTrip((trip) => ({
      ...trip,
      bookings: trip.bookings.filter((item) => item.id !== id),
    }));
  }

  function addNote() {
    if (!noteText.trim() && !noteImage) return;

    updateTrip((trip) => ({
      ...trip,
      notes: [
        {
          id: uid(),
          text: noteText.trim(),
          image: noteImage,
          createdAt: new Date().toLocaleString("de-DE"),
        },
        ...(trip.notes || []),
      ],
    }));

    setNoteText("");
    setNoteImage(null);
  }

  return (
    <div style={s.page}>
      <div style={s.container}>
        <div style={s.hero}>
          <div style={s.badge}>FRIENDS TRAVEL VERSION</div>
          <h1 style={{ margin: 0, fontSize: 34 }}>Girls Trip Planner</h1>
          <p style={{ color: "#6f5960", lineHeight: 1.7, maxWidth: 780 }}>
            Eine einfache, hübsche Handy-Version für Freundinnen: Trip anlegen, Packliste abhaken,
            Budget im Blick behalten, Buchungen speichern und Notizen mit Bild sichern.
          </p>
        </div>

        <div style={s.shell}>
          <div>
            <div style={s.darkCard}>
              <div style={s.sectionTitle}>Neuen Trip anlegen</div>

              <input
                style={s.inputDark}
                placeholder="Trip-Name"
                value={tripForm.title}
                onChange={(e) => setTripForm({ ...tripForm, title: e.target.value })}
              />

              <input
                style={s.inputDark}
                placeholder="Destination"
                value={tripForm.destination}
                onChange={(e) => setTripForm({ ...tripForm, destination: e.target.value })}
              />

              <input
                style={s.inputDark}
                type="date"
                value={tripForm.startDate}
                onChange={(e) => setTripForm({ ...tripForm, startDate: e.target.value })}
              />

              <input
                style={s.inputDark}
                type="date"
                value={tripForm.endDate}
                onChange={(e) => setTripForm({ ...tripForm, endDate: e.target.value })}
              />

              <input
                style={s.inputDark}
                type="number"
                placeholder="Budget in €"
                value={tripForm.budget}
                onChange={(e) => setTripForm({ ...tripForm, budget: e.target.value })}
              />

              <button style={s.button} onClick={createTrip}>
                Trip speichern
              </button>
            </div>

            <div style={s.card}>
              <div style={s.sectionTitle}>Trips</div>

              {trips.length === 0 ? (
                <div style={s.small}>Noch kein Trip angelegt.</div>
              ) : (
                trips.map((trip) => (
                  <div key={trip.id}>
                    <button
                      style={selectedTripId === trip.id ? s.tripButtonActive : s.tripButton}
                      onClick={() => setSelectedTripId(trip.id)}
                    >
                      <div style={{ fontWeight: 700 }}>{trip.title}</div>
                      <div style={{ fontSize: 13, opacity: 0.9 }}>{trip.destination}</div>
                      <div style={{ fontSize: 12, opacity: 0.9, marginTop: 6, lineHeight: 1.4 }}>
                        {trip.startDate || "ohne Datum"}
                        {trip.endDate ? ` bis ${trip.endDate}` : ""}
                      </div>
                    </button>
                    <button style={s.softButton} onClick={() => deleteTrip(trip.id)}>
                      Löschen
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            {!selectedTrip ? (
              <div style={s.card}>
                <h2>Noch kein Trip ausgewählt</h2>
                <p style={s.small}>Lege links einen Trip an. Danach ist die Friends-Version direkt einsatzbereit.</p>
              </div>
            ) : (
              <>
                <div style={s.tabs}>
                  {[
                    ["overview", "Übersicht"],
                    ["pack", "Packliste"],
                    ["budget", "Budget"],
                    ["bookings", "Buchungen"],
                    ["notes", "Notizen"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      style={activeTab === key ? s.tabActive : s.tab}
                      onClick={() => setActiveTab(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {activeTab === "overview" && (
                  <div style={s.card}>
                    <div style={s.statGrid}>
                      <div style={s.stat}>
                        <strong>Destination</strong>
                        <br />
                        {selectedTrip.destination}
                      </div>
                      <div style={s.stat}>
                        <strong>Zeitraum</strong>
                        <br />
                        <span style={s.small}>
                          {selectedTrip.startDate || "ohne Datum"}
                          {selectedTrip.endDate ? ` bis ${selectedTrip.endDate}` : ""}
                        </span>
                      </div>
                      <div style={s.stat}>
                        <strong>Budget übrig</strong>
                        <br />
                        {formatMoney(budgetLeft)}
                      </div>
                      <div style={s.stat}>
                        <strong>Packstatus</strong>
                        <br />
                        {doneCount}/{selectedTrip.checklist.length}
                      </div>
                    </div>

                    <div style={{ color: "#6f5960" }}>
                      Perfekt für einen einfachen Girls-Trip: schön, leicht verständlich und ohne Overload.
                    </div>
                  </div>
                )}

                {activeTab === "pack" && (
                  <div style={s.card}>
                    <div style={s.sectionTitle}>Packliste</div>

                    <input
                      style={s.input}
                      placeholder="Eigenen Punkt ergänzen"
                      value={checklistItem}
                      onChange={(e) => setChecklistItem(e.target.value)}
                    />

                    <button style={{ ...s.button, marginBottom: 16 }} onClick={addChecklistItem}>
                      Hinzufügen
                    </button>

                    {selectedTrip.checklist.map((item) => (
                      <div key={item.id} style={s.item}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <input
                            type="checkbox"
                            checked={item.done}
                            onChange={() => toggleChecklist(item.id)}
                          />
                          <span style={{ textDecoration: item.done ? "line-through" : "none" }}>
                            {item.text}
                          </span>
                        </div>
                        <button style={s.softButton} onClick={() => removeChecklistItem(item.id)}>
                          X
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "budget" && (
                  <div style={s.card}>
                    <div style={s.sectionTitle}>Budget</div>

                    <input
                      style={s.input}
                      placeholder="Ausgabe"
                      value={expenseForm.title}
                      onChange={(e) => setExpenseForm({ ...expenseForm, title: e.target.value })}
                    />

                    <input
                      style={s.input}
                      type="number"
                      placeholder="Betrag"
                      value={expenseForm.amount}
                      onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                    />

                    <input
                      style={s.input}
                      placeholder="Kategorie"
                      value={expenseForm.category}
                      onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
                    />

                    <button style={{ ...s.button, marginBottom: 16 }} onClick={addExpense}>
                      Speichern
                    </button>

                    {(selectedTrip.expenses || []).length === 0 ? (
                      <div style={s.small}>Noch keine Ausgaben gespeichert.</div>
                    ) : (
                      selectedTrip.expenses.map((item) => (
                        <div key={item.id} style={s.item}>
                          <div>
                            <strong>{item.title}</strong>
                            <br />
                            <span style={s.small}>{item.category}</span>
                          </div>
                          <div>
                            <strong>{formatMoney(item.amount)}</strong>{" "}
                            <button style={s.softButton} onClick={() => removeExpense(item.id)}>
                              X
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === "bookings" && (
                  <div style={s.card}>
                    <div style={s.sectionTitle}>Buchungen</div>

                    <select
                      style={s.input}
                      value={bookingForm.type}
                      onChange={(e) => setBookingForm({ ...bookingForm, type: e.target.value })}
                    >
                      {bookingTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>

                    <input
                      style={s.input}
                      placeholder="Titel"
                      value={bookingForm.title}
                      onChange={(e) => setBookingForm({ ...bookingForm, title: e.target.value })}
                    />

                    <input
                      style={s.input}
                      placeholder="Referenz"
                      value={bookingForm.ref}
                      onChange={(e) => setBookingForm({ ...bookingForm, ref: e.target.value })}
                    />

                    <textarea
                      style={s.textarea}
                      placeholder="Notizen"
                      value={bookingForm.notes}
                      onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                    />

                    <button style={{ ...s.button, marginBottom: 16 }} onClick={addBooking}>
                      Buchung speichern
                    </button>

                    {(selectedTrip.bookings || []).length === 0 ? (
                      <div style={s.small}>Noch keine Buchungen gespeichert.</div>
                    ) : (
                      selectedTrip.bookings.map((item) => (
                        <div key={item.id} style={s.item}>
                          <div>
                            <div style={s.small}>{item.type}</div>
                            <strong>{item.title}</strong>
                            {item.ref ? <div style={{ marginTop: 4 }}>Ref: {item.ref}</div> : null}
                            {item.notes ? <div style={{ marginTop: 4 }}>{item.notes}</div> : null}
                          </div>
                          <button style={s.softButton} onClick={() => removeBooking(item.id)}>
                            X
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === "notes" && (
                  <div style={s.card}>
                    <div style={s.sectionTitle}>Notizen</div>

                    <textarea
                      style={s.textarea}
                      placeholder="Notiz, Adresse, Restaurant, kleiner Reminder ..."
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                    />

                    <input
                      style={s.input}
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          fileToDataUrl(file, (result) => setNoteImage(result));
                        }
                      }}
                    />

                    {noteImage && <img src={noteImage} alt="Preview" style={s.imagePreview} />}

                    <button style={{ ...s.button, marginBottom: 16 }} onClick={addNote}>
                      Notiz speichern
                    </button>

                    {(selectedTrip.notes || []).length === 0 ? (
                      <div style={s.small}>Noch keine Notizen gespeichert.</div>
                    ) : (
                      selectedTrip.notes.map((entry) => (
                        <div key={entry.id} style={s.item}>
                          <div style={{ flex: 1 }}>
                            <div style={s.small}>{entry.createdAt}</div>
                            <div>{entry.text}</div>
                            {entry.image && <img src={entry.image} alt="Notiz" style={s.imagePreview} />}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}