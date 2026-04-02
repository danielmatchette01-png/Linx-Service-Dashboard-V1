import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Camera,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  PlusCircle,
  Search,
  User,
  Wrench,
  ClipboardList,
  Bell,
} from "lucide-react";

const BRAND = "   Service Dashboard";
const BRAND_TAGLINE = [
];
const BRAND_COLOR = "#123a72";
const BRAND_DARK = "#0b2344";
const BRAND_LIGHT = "#eaf2ff";
const LOGO = "/logo.png";

const demoUsers = [
  { id: "user-1", name: "Daniel Matchette", role: "Manager", email: "Dmatchette@teamlinx.com", password: "demo123" },
  { id: "user-2", name: "Nicole Miller", role: "Dispatcher", email: "Nmiller@teamlinx.com", password: "demo123" },
  { id: "user-3", name: "Ryan Patrick", role: "Technician", email: "Rpatrick@teamlinx.com", password: "demo123" },
  { id: "user-4", name: "Adam Zimmerman", role: "Technician", email: "Azimmerman@teamlinx.com", password: "demo123" },
  { id: "user-5", name: "Trenton Hyer", role: "Technician", email: "Thyer@teamlinx.com", password: "demo123" },
];

const initialCustomers = [
  { id: "cust-1", name: "Northgate Medical", billingEmail: "facilities@northgate.example", phone: "303-555-0110" },
  { id: "cust-2", name: "Peak Storage", billingEmail: "ops@peakstorage.example", phone: "303-555-0184" },
  { id: "cust-3", name: "Canyon Retail Group", billingEmail: "service@canyonretail.example", phone: "303-555-0162" },
];

const initialSites = [
  { id: "site-1", customerId: "cust-1", name: "Northgate Medical - Building A", address: "1720 Main St, Denver, CO" },
  { id: "site-2", customerId: "cust-2", name: "Peak Storage West", address: "881 Market Blvd, Aurora, CO" },
  { id: "site-3", customerId: "cust-3", name: "Canyon Retail - Warehouse", address: "4500 South Ave, Lakewood, CO" },
];

const technicians = [
  { id: "tech-1", name: "Daniel Matchette" },
  { id: "tech-2", name: "Ryan Patrick" },
  { id: "tech-3", name: "Adam Zimmerman" },
  { id: "tech-4", name: "Trenton Hyer" },
];

const initialTickets = [
  {
    id: "SVC-1042",
    customer: "Northgate Medical",
    site: "Northgate Medical - Building A",
    address: "1720 Main St, Denver, CO",
    priority: "High",
    status: "Assigned",
    sla: "4h response",
    asset: "Access Control Panel ACP-12",
    assignedTo: "Ryan Patrick",
    description: "Front entrance reader intermittently failing badge reads.",
    createdAt: "2026-04-01 07:45",
    lastUpdated: "2026-04-01 08:10",
    notes: [
      { id: 1, author: "Nicole Miller", text: "Customer reports intermittent badge failures since early morning.", time: "07:50" },
    ],
    labor: [],
    parts: [],
    photos: [],
    customerNotes: [
      { id: 1, author: "Nicole Miller", text: "We have assigned a technician and will update you when they are on site.", time: "08:00", status: "Assigned" },
    ],
    emailLog: [
      { id: 1, to: "facilities@northgate.example", subject: "SVC-1042 status update — Assigned", time: "2026-04-01 08:01", note: "We have assigned a technician and will update you when they are on site." },
    ],
    activityLog: [
      { id: 1, time: "07:45", type: "ticket", text: "Ticket created by Nicole Miller." },
      { id: 2, time: "08:00", type: "email", text: "Customer assignment email logged." },
    ],
    customerSigned: false,
    checkInTime: null,
    signature: null,
  },
  {
    id: "SVC-1043",
    customer: "Peak Storage",
    site: "Peak Storage West",
    address: "881 Market Blvd, Aurora, CO",
    priority: "Medium",
    status: "On Site",
    sla: "Same day",
    asset: "Camera CAM-44",
    assignedTo: "Adam Zimmerman",
    description: "Parking lot camera image is black during daytime.",
    createdAt: "2026-04-01 08:05",
    lastUpdated: "2026-04-01 09:20",
    notes: [
      { id: 1, author: "Adam Zimmerman", text: "Power is present. Investigating video path.", time: "09:20" },
    ],
    labor: [{ tech: "Adam Zimmerman", hours: 1.25, note: "On site diagnostics performed." }],
    parts: [{ id: 1, sku: "PSU-24V", qty: 1 }],
    photos: ["Equipment rack overview"],
    customerNotes: [],
    emailLog: [],
    activityLog: [
      { id: 1, time: "08:05", type: "ticket", text: "Ticket created by Nicole Miller." },
      { id: 2, time: "09:02", type: "status", text: "Adam Zimmerman checked in on site." },
    ],
    customerSigned: false,
    checkInTime: "09:02",
    signature: null,
  },
  {
    id: "SVC-1044",
    customer: "Canyon Retail Group",
    site: "Canyon Retail - Warehouse",
    address: "4500 South Ave, Lakewood, CO",
    priority: "Low",
    status: "Waiting on Parts",
    sla: "Next business day",
    asset: "Door Controller DC-7",
    assignedTo: "Trenton Hyer",
    description: "Door 12 losing communication after controller reboot.",
    createdAt: "2026-03-31 15:10",
    lastUpdated: "2026-04-01 07:30",
    notes: [
      { id: 1, author: "Trenton Hyer", text: "Replacement controller needed. Temporary bypass in place.", time: "07:30" },
    ],
    labor: [{ tech: "Trenton Hyer", hours: 0.75, note: "Confirmed likely board failure." }],
    parts: [{ id: 1, sku: "CTRL-DC7", qty: 1 }],
    photos: [],
    customerNotes: [],
    emailLog: [],
    activityLog: [
      { id: 1, time: "15:10", type: "ticket", text: "Ticket created by Nicole Miller." },
    ],
    customerSigned: false,
    checkInTime: null,
    signature: null,
  },
];

const statusOrder = ["Assigned", "En Route", "On Site", "Waiting on Parts", "Completed"];

const box = {
  borderRadius: 22,
  border: "1px solid #d8e3f3",
  background: "#ffffff",
  boxShadow: "0 10px 30px rgba(18,58,114,0.08)",
};

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 12,
  border: "1px solid #c6d5eb",
  outline: "none",
  boxSizing: "border-box",
};

const buttonStyle = {
  background: BRAND_COLOR,
  color: "white",
  border: 0,
  borderRadius: 12,
  padding: "10px 14px",
  fontWeight: 700,
  cursor: "pointer",
};

const subtleButton = {
  background: "white",
  color: BRAND_COLOR,
  border: "1px solid #c6d5eb",
  borderRadius: 12,
  padding: "10px 14px",
  fontWeight: 700,
  cursor: "pointer",
};

function useLocalState(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

function getStatusColor(status) {
  const map = {
    Assigned: ["#eaf2ff", BRAND_COLOR],
    "En Route": ["#e8f9ff", "#0c7cab"],
    "On Site": ["#eefcf3", "#13814f"],
    "Waiting on Parts": ["#fff4e8", "#b96508"],
    Completed: ["#e9f8ef", "#1d7f45"],
    Closed: ["#edf2f7", "#475569"],
  };
  return map[status] || ["#edf2f7", "#475569"];
}

function getPriorityColor(priority) {
  const map = {
    High: ["#ffe8ea", "#b4232d"],
    Medium: ["#eef4ff", BRAND_COLOR],
    Low: ["#f8fafc", "#475569"],
  };
  return map[priority] || ["#f8fafc", "#475569"];
}

function Badge({ children, bg, color }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "6px 10px",
        borderRadius: 999,
        background: bg,
        color,
        fontSize: 12,
        fontWeight: 800,
      }}
    >
      {children}
    </span>
  );
}

function SignaturePad({ onSave }) {
  const canvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [saved, setSaved] = useState(false);

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches?.[0];
    const clientX = touch ? touch.clientX : e.clientX;
    const clientY = touch ? touch.clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const start = (e) => {
    const ctx = canvasRef.current.getContext("2d");
    const { x, y } = getPoint(e.nativeEvent || e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    setDrawing(true);
  };

  const draw = (e) => {
    if (!drawing) return;
    const ctx = canvasRef.current.getContext("2d");
    const { x, y } = getPoint(e.nativeEvent || e);
    ctx.lineTo(x, y);
    ctx.strokeStyle = BRAND_DARK;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.stroke();
  };

  const stop = () => setDrawing(false);

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const save = () => {
    const dataUrl = canvasRef.current.toDataURL();
    onSave(dataUrl);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={320}
        height={130}
        style={{ width: "100%", borderRadius: 16, border: "1px solid #c6d5eb", background: "white", touchAction: "none" }}
        onMouseDown={start}
        onMouseMove={draw}
        onMouseUp={stop}
        onMouseLeave={stop}
        onTouchStart={(e) => { e.preventDefault(); start(e); }}
        onTouchMove={(e) => { e.preventDefault(); draw(e); }}
        onTouchEnd={stop}
      />
      {saved ? (
        <div style={{ marginTop: 8, borderRadius: 14, background: "#e9f8ef", color: "#1d7f45", padding: 12, fontWeight: 700 }}>
          Signature saved successfully.
        </div>
      ) : null}
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button style={subtleButton} onClick={clear}>Clear</button>
        <button style={buttonStyle} onClick={save}>Save Signature</button>
      </div>
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(11,35,68,0.45)", display: "grid", placeItems: "center", padding: 20, zIndex: 50 }}>
      <div style={{ ...box, width: "min(760px, 100%)", padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: BRAND_DARK }}>{title}</div>
          <button style={subtleButton} onClick={onClose}>Close</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ ...box, padding: 18 }}>
      <div style={{ fontSize: 22, fontWeight: 800, color: BRAND_DARK }}>{title}</div>
      <div style={{ marginTop: 14 }}>{children}</div>
    </div>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState(demoUsers[0].email);
  const [loginPassword, setLoginPassword] = useState(demoUsers[0].password);
  const [loginError, setLoginError] = useState("");

  const [tickets, setTickets] = useLocalState("linx-polished-tickets", initialTickets);
  const [customers, setCustomers] = useLocalState("linx-polished-customers", initialCustomers);
  const [sites, setSites] = useLocalState("linx-polished-sites", initialSites);

  const [currentUser, setCurrentUser] = useState(demoUsers[0]);
  const [selectedId, setSelectedId] = useState(initialTickets[0].id);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [newNote, setNewNote] = useState("");
  const [newCustomerNote, setNewCustomerNote] = useState("");
  const [customerEmail, setCustomerEmail] = useState("customer@example.com");
  const [laborHours, setLaborHours] = useState("");
  const [laborNote, setLaborNote] = useState("");
  const [partSku, setPartSku] = useState("");
  const [partQty, setPartQty] = useState("1");
  const [customerSigned, setCustomerSigned] = useState(false);
  const [activeTab, setActiveTab] = useState("notes");
  const [showAssignmentToast, setShowAssignmentToast] = useState(false);
  const [showCompletePrompt, setShowCompletePrompt] = useState(false);

  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerBillingEmail, setCustomerBillingEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [siteName, setSiteName] = useState("");
  const [siteAddress, setSiteAddress] = useState("");
  const [ticketCustomerId, setTicketCustomerId] = useState(initialCustomers[0].id);
  const [ticketSiteId, setTicketSiteId] = useState(initialSites[0].id);
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketDescription, setTicketDescription] = useState("");
  const [ticketPriority, setTicketPriority] = useState("Medium");
  const [ticketAssignedTech, setTicketAssignedTech] = useState(technicians[0].name);
  const [ticketAsset, setTicketAsset] = useState("");

  const isTech = currentUser.role === "Technician";
  const canManage = currentUser.role === "Manager" || currentUser.role === "Dispatcher";
  const canSendUpdates = canManage;

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesSearch = [ticket.id, ticket.customer, ticket.site, ticket.asset, ticket.address].join(" ").toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "all" ? true : ticket.status === statusFilter;
      const matchesRole = isTech ? ticket.assignedTo === currentUser.name : true;
      return matchesSearch && matchesStatus && matchesRole;
    });
  }, [tickets, search, statusFilter, isTech, currentUser]);

  const selectedTicket = tickets.find((t) => t.id === selectedId) ?? filteredTickets[0] ?? null;
  const selectedCustomerRecord = selectedTicket ? customers.find((c) => c.name === selectedTicket.customer) : null;
  const selectedSiteRecord = selectedTicket ? sites.find((s) => s.name === selectedTicket.site) : null;
  const relatedTickets = selectedTicket ? tickets.filter((t) => t.customer === selectedTicket.customer && t.id !== selectedTicket.id) : [];
  const boardTickets = useMemo(() => {
    const visible = isTech ? tickets.filter((t) => t.assignedTo === currentUser.name) : tickets;
    return statusOrder.reduce((acc, status) => {
      acc[status] = visible.filter((t) => t.status === status);
      return acc;
    }, {});
  }, [tickets, isTech, currentUser]);
  const myNewestTicket = useMemo(() => {
    if (!isTech) return null;
    return tickets.filter((t) => t.assignedTo === currentUser.name).slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0] ?? null;
  }, [tickets, isTech, currentUser]);
  const totalHours = selectedTicket?.labor.reduce((sum, item) => sum + Number(item.hours || 0), 0) ?? 0;
  const totalEmails = tickets.reduce((sum, t) => sum + (t.emailLog?.length || 0), 0);
  const totalOpen = tickets.filter((t) => t.status !== "Completed" && t.status !== "Closed").length;
  const completionProgress = selectedTicket ? [selectedTicket.checkInTime, selectedTicket.notes.length > 0, selectedTicket.labor.length > 0, selectedTicket.customerSigned || customerSigned].filter(Boolean).length * 25 : 0;

  useEffect(() => {
    if (!selectedTicket && filteredTickets[0]) setSelectedId(filteredTickets[0].id);
  }, [selectedTicket, filteredTickets]);

  useEffect(() => {
    if (selectedTicket) {
      setCustomerSigned(selectedTicket.customerSigned);
      setCustomerEmail(selectedTicket.emailLog?.[0]?.to || selectedCustomerRecord?.billingEmail || "customer@example.com");
    }
  }, [selectedTicket, selectedCustomerRecord]);

  useEffect(() => {
    if (!isTech || !myNewestTicket) return;
    setShowAssignmentToast(true);
    const timer = setTimeout(() => setShowAssignmentToast(false), 4000);
    return () => clearTimeout(timer);
  }, [isTech, myNewestTicket]);

  const updateTicket = (ticketId, updater) => {
    setTickets((prev) => prev.map((ticket) => {
      if (ticket.id !== ticketId) return ticket;
      return { ...updater(ticket), lastUpdated: new Date().toLocaleString() };
    }));
  };

  const addActivity = (ticket, type, text) => {
    return {
      ...ticket,
      activityLog: [
        { id: Date.now() + Math.random(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), type, text },
        ...(ticket.activityLog || []),
      ],
    };
  };

  const setStatus = (status) => {
    if (!selectedTicket) return;
    updateTicket(selectedTicket.id, (ticket) => addActivity({ ...ticket, status }, "status", `${currentUser.name} changed status to ${status}.`));
  };

  const addNote = () => {
    if (!selectedTicket || !newNote.trim()) return;
    updateTicket(selectedTicket.id, (ticket) => addActivity({
      ...ticket,
      notes: [
        ...ticket.notes,
        { id: Date.now(), author: currentUser.name, text: newNote.trim(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
      ],
    }, "note", `${currentUser.name} added an internal note.`));
    setNewNote("");
  };

  const addCustomerNote = () => {
    if (!selectedTicket || !newCustomerNote.trim()) return;
    updateTicket(selectedTicket.id, (ticket) => addActivity({
      ...ticket,
      customerNotes: [
        { id: Date.now(), author: currentUser.name, text: newCustomerNote.trim(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), status: ticket.status },
        ...(ticket.customerNotes || []),
      ],
      emailLog: [
        { id: Date.now() + 1, to: customerEmail, subject: `${ticket.id} status update — ${ticket.status}`, time: new Date().toLocaleString(), note: newCustomerNote.trim() },
        ...(ticket.emailLog || []),
      ],
    }, "email", `${currentUser.name} logged a customer-facing update email.`));
    setNewCustomerNote("");
  };

  const addLabor = () => {
    if (!selectedTicket || !laborHours) return;
    updateTicket(selectedTicket.id, (ticket) => addActivity({
      ...ticket,
      labor: [
        ...(ticket.labor || []),
        { tech: currentUser.name, hours: Number(laborHours), note: laborNote || "Labor entry" },
      ],
    }, "labor", `${currentUser.name} logged ${laborHours} hour(s) of labor.`));
    setLaborHours("");
    setLaborNote("");
  };

  const addPart = () => {
    if (!selectedTicket || !partSku.trim()) return;
    updateTicket(selectedTicket.id, (ticket) => addActivity({
      ...ticket,
      parts: [
        ...(ticket.parts || []),
        { id: Date.now(), sku: partSku.trim(), qty: Number(partQty || 1) },
      ],
    }, "parts", `${currentUser.name} added part ${partSku.trim()}.`));
    setPartSku("");
    setPartQty("1");
  };

  const addPhoto = () => {
    if (!selectedTicket) return;
    updateTicket(selectedTicket.id, (ticket) => addActivity({
      ...ticket,
      photos: [...(ticket.photos || []), `Photo uploaded ${ticket.photos.length + 1}`],
    }, "photo", `${currentUser.name} logged a photo upload.`));
  };

  const checkIn = () => {
    if (!selectedTicket) return;
    updateTicket(selectedTicket.id, (ticket) => addActivity({
      ...ticket,
      status: "On Site",
      checkInTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }, "status", `${currentUser.name} checked in on site.`));
  };

  const handleSignatureSaved = (dataUrl) => {
    if (!selectedTicket) return;
    setCustomerSigned(true);
    setShowCompletePrompt(true);
    updateTicket(selectedTicket.id, (ticket) => addActivity({ ...ticket, signature: dataUrl, customerSigned: true }, "signature", `${currentUser.name} captured customer signoff.`));
  };

  const completeTicket = () => {
    if (!selectedTicket) return;
    updateTicket(selectedTicket.id, (ticket) => addActivity({
      ...ticket,
      status: "Completed",
      customerSigned,
      customerNotes: customerSigned
        ? [
            { id: Date.now(), author: currentUser.name, text: "Work has been completed and customer signoff has been captured.", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), status: "Completed" },
            ...(ticket.customerNotes || []),
          ]
        : ticket.customerNotes,
      emailLog: customerSigned
        ? [
            { id: Date.now() + 1, to: customerEmail, subject: `${ticket.id} completed — customer signoff captured`, time: new Date().toLocaleString(), note: "Work has been completed and customer signoff has been captured." },
            ...(ticket.emailLog || []),
          ]
        : ticket.emailLog,
    }, "complete", `${currentUser.name} completed the ticket.`));
    setShowCompletePrompt(false);
  };

  const moveTicket = (ticketId, status) => {
    updateTicket(ticketId, (ticket) => addActivity({ ...ticket, status }, "status", `${currentUser.name} moved ticket to ${status}.`));
  };

  const createCustomerAndSite = () => {
    if (!customerName.trim() || !siteName.trim()) return;
    const customerId = crypto.randomUUID();
    const siteId = crypto.randomUUID();
    setCustomers((prev) => [...prev, { id: customerId, name: customerName.trim(), billingEmail: customerBillingEmail.trim(), phone: customerPhone.trim() }]);
    setSites((prev) => [...prev, { id: siteId, customerId, name: siteName.trim(), address: siteAddress.trim() }]);
    setTicketCustomerId(customerId);
    setTicketSiteId(siteId);
    setCustomerName("");
    setCustomerBillingEmail("");
    setCustomerPhone("");
    setSiteName("");
    setSiteAddress("");
    setShowCustomerModal(false);
  };

  const createTicket = () => {
    const customer = customers.find((item) => item.id === ticketCustomerId);
    const site = sites.find((item) => item.id === ticketSiteId);
    if (!customer || !site || !ticketSubject.trim()) return;
    const now = new Date();
    const id = `SVC-${1000 + tickets.length + 1}`;
    const newTicket = {
      id,
      customer: customer.name,
      site: site.name,
      address: site.address,
      priority: ticketPriority,
      status: "Assigned",
      sla: ticketPriority === "High" ? "4h response" : ticketPriority === "Medium" ? "Same day" : "Next business day",
      asset: ticketAsset.trim() || "General Service Request",
      assignedTo: ticketAssignedTech,
      description: ticketDescription.trim() || ticketSubject.trim(),
      createdAt: now.toLocaleString(),
      lastUpdated: now.toLocaleString(),
      notes: [{ id: 1, author: currentUser.name, text: `Ticket created manually for ${customer.name}.`, time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }],
      labor: [],
      parts: [],
      photos: [],
      customerNotes: [],
      emailLog: [],
      activityLog: [{ id: 1, time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), type: "ticket", text: `${currentUser.name} created the ticket.` }],
      customerSigned: false,
      checkInTime: null,
      signature: null,
    };
    setTickets((prev) => [newTicket, ...prev]);
    setSelectedId(id);
    setTicketSubject("");
    setTicketDescription("");
    setTicketPriority("Medium");
    setTicketAsset("");
    setShowTicketModal(false);
  };

  const handleLogin = () => {
    const matched = demoUsers.find((user) => user.email.toLowerCase() === loginEmail.trim().toLowerCase() && user.password === loginPassword);
    if (!matched) {
      setLoginError("Invalid demo credentials. Use one of the preset accounts shown below.");
      return;
    }
    setCurrentUser(matched);
    setLoginError("");
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div style={{ minHeight: "100vh", background: BRAND_DARK, color: "white", padding: 24, fontFamily: "Inter, system-ui, sans-serif" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: "1.6fr 0.7fr", gap: 32, alignItems: "center", minHeight: "88vh" }}>
          <div>
            <div style={{ display: "inline-block", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 999, padding: "10px 14px", color: "#dbeafe", fontSize: 14 }}>Manual Demo Mode</div>
            <div style={{ marginTop: 24, width: "100%", maxWidth: "900px" }}>
            <img
  src={LOGO}
  alt="Linx Security"
  style={{
    height: "160px",
    width: "auto",
    display: "block",
    marginBottom: "30px",
  }}
/>

  <h1
    style={{
      fontSize: 54,
      lineHeight: 1.02,
      margin: "0",
      fontWeight: 800,
      color: "white",
    }}
  >
    {BRAND}
  </h1>

  <p
    style={{
      marginTop: 14,
      fontSize: 20,
      color: "#dbeafe",
      maxWidth: 700,
    }}
  >
    Unified service operations for Manager's, Cooridinator's and Technician's
    with customer-facing updates, logs, and mobile workflows.
  </p>

  <div style={{ marginTop: 16 }}>
    {BRAND_TAGLINE.map((line, i) => (
      <div
        key={i}
        style={{
          color: "#dbeafe",
          fontSize: 16,
          fontWeight: 600,
          marginBottom: 6,
        }}
      >
        {line}
      </div>
    ))}
  </div>
</div>
          </div>
          <div style={{ ...box, overflow: "hidden" }}>
            <div style={{ height: 8, background: `linear-gradient(90deg, ${BRAND_COLOR}, #2a66b8, ${BRAND_DARK})` }} />
            <div style={{ padding: 30 }}>
              <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 2, color: BRAND_COLOR, fontWeight: 800 }}>Secure Sign In</div>
              <h2 style={{ fontSize: 34, margin: "8px 0 0", fontWeight: 800, color: BRAND_DARK }}>Welcome back</h2>
              <p style={{ color: "#5b6b81" }}>Use one of the demo accounts below to explore the full prototype.</p>
              <div style={{ display: "grid", gap: 14, marginTop: 18 }}>
                <input style={inputStyle} value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} placeholder="Email" />
                <input style={inputStyle} type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Password" />
                <button style={{ ...buttonStyle, height: 48 }} onClick={handleLogin}>Sign In</button>
              </div>
              {loginError ? <div style={{ marginTop: 14, borderRadius: 14, background: "#fff1f2", color: "#b4232d", padding: 12, border: "1px solid #fecdd3" }}>{loginError}</div> : null}
              <div style={{ marginTop: 22, background: "#f8fbff", border: "1px solid #d8e3f3", borderRadius: 18, padding: 14 }}>
                <div style={{ fontWeight: 800, color: BRAND_DARK }}>Demo access</div>
                <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
                  {demoUsers.map((user) => (
                    <div key={user.id} style={{ borderRadius: 14, background: "white", border: "1px solid #d8e3f3", padding: 12, color: BRAND_DARK }}>
                      <div style={{ fontWeight: 800 }}>{user.name} — {user.role}</div>
                      <div>Email: {user.email}</div>
                      <div>Password: {user.password}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ marginTop: 16, color: "#5b6b81", fontSize: 13 }}>
                The preview opens inside StackBlitz. The pop-out link sometimes fails there. For a second window, use your browser’s address bar once the app is running, or share the StackBlitz project URL.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isTech) {
    const myTickets = filteredTickets;
    return (
      <div style={{ minHeight: "100vh", background: BRAND_DARK, color: "white", fontFamily: "Inter, system-ui, sans-serif" }}>
        <div style={{ maxWidth: 430, margin: "0 auto", padding: 12 }}>
          {showAssignmentToast && myNewestTicket ? (
            <div style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 22, padding: 14, marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 2, color: "#bfdbfe" }}>New Assignment</div>
                  <div style={{ marginTop: 6, fontWeight: 800 }}>{myNewestTicket.id} · {myNewestTicket.customer}</div>
                  <div style={{ marginTop: 4, color: "#dbeafe", fontSize: 13 }}>{myNewestTicket.site}</div>
                </div>
                <button style={subtleButton} onClick={() => { setSelectedId(myNewestTicket.id); setShowAssignmentToast(false); }}>Open</button>
              </div>
            </div>
          ) : null}

          <div style={{ ...box, background: `linear-gradient(135deg, ${BRAND_DARK}, ${BRAND_COLOR})`, borderColor: "rgba(255,255,255,0.08)", color: "white", padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <img src={LOGO} alt="Linx" style={{ height: 38 }} />
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800 }}>Linx Mobile</div>
                  <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 2, color: "#dbeafe" }}>Technician View</div>
                </div>
              </div>
              <button style={subtleButton} onClick={() => { setIsLoggedIn(false); setLoginEmail(currentUser.email); setLoginPassword(currentUser.password); }}>Log Out</button>
            </div>
            <div style={{ marginTop: 16, borderRadius: 18, background: "rgba(255,255,255,0.1)", padding: 14 }}>
              <div style={{ color: "#dbeafe", fontSize: 13 }}>Signed in as</div>
              <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>{currentUser.name}</div>
              <div style={{ marginTop: 6, color: "#dbeafe" }}>{myTickets.length} assigned tickets</div>
            </div>
          </div>

          <div style={{ ...box, padding: 16, marginTop: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: BRAND_DARK }}>My Tickets</div>
              <button style={subtleButton} onClick={() => setShowAssignmentToast(true)}><Bell size={16} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />Test Alert</button>
            </div>
            <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
              {myTickets.map((ticket) => {
                const [sbg, scolor] = getStatusColor(ticket.status);
                const [pbg, pcolor] = getPriorityColor(ticket.priority);
                return (
                  <button key={ticket.id} onClick={() => setSelectedId(ticket.id)} style={{ textAlign: "left", borderRadius: 18, border: selectedId === ticket.id ? `2px solid ${BRAND_COLOR}` : "1px solid #d8e3f3", background: selectedId === ticket.id ? BRAND_LIGHT : "white", padding: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                      <div>
                        <div style={{ fontWeight: 800, color: BRAND_DARK }}>{ticket.id}</div>
                        <div style={{ color: "#5b6b81" }}>{ticket.customer}</div>
                      </div>
                      <Badge bg={sbg} color={scolor}>{ticket.status}</Badge>
                    </div>
                    <div style={{ marginTop: 8, color: BRAND_DARK }}>{ticket.asset}</div>
                    <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: 12, color: "#5b6b81" }}>{ticket.site}</div>
                      <Badge bg={pbg} color={pcolor}>{ticket.priority}</Badge>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedTicket ? (
            <>
              <Section title={selectedTicket.id}>
                <div style={{ color: BRAND_DARK, fontWeight: 700 }}>{selectedTicket.customer}</div>
                <div style={{ marginTop: 8, color: "#42536b" }}>{selectedTicket.description}</div>
                <div style={{ display: "grid", gap: 8, marginTop: 12, color: "#42536b", fontSize: 14 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}><MapPin size={16} /> {selectedTicket.site}</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}><Wrench size={16} /> {selectedTicket.asset}</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}><Clock3 size={16} /> {selectedTicket.sla}</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 14 }}>
                  <button style={buttonStyle} onClick={checkIn}>Check In</button>
                  <button style={subtleButton} onClick={addPhoto}><Camera size={16} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />Photo</button>
                </div>
                <div style={{ marginTop: 12 }}>
                  <select value={selectedTicket.status} onChange={(e) => setStatus(e.target.value)} style={inputStyle}>
                    {["Assigned", "En Route", "On Site", "Waiting on Parts", "Completed"].map((status) => <option key={status}>{status}</option>)}
                  </select>
                </div>
              </Section>

              <Section title="Field Actions">
                <textarea style={inputStyle} value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder="Add internal note" />
                <button style={{ ...buttonStyle, width: "100%", marginTop: 10 }} onClick={addNote}>Save Internal Note</button>
                <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: 10, marginTop: 12 }}>
                  <input style={inputStyle} type="number" step="0.25" value={laborHours} onChange={(e) => setLaborHours(e.target.value)} placeholder="Hours" />
                  <input style={inputStyle} value={laborNote} onChange={(e) => setLaborNote(e.target.value)} placeholder="Labor note" />
                </div>
                <button style={{ ...subtleButton, width: "100%", marginTop: 10 }} onClick={addLabor}>Add Labor</button>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 90px", gap: 10, marginTop: 12 }}>
                  <input style={inputStyle} value={partSku} onChange={(e) => setPartSku(e.target.value)} placeholder="Part SKU" />
                  <input style={inputStyle} type="number" min="1" value={partQty} onChange={(e) => setPartQty(e.target.value)} placeholder="Qty" />
                </div>
                <button style={{ ...subtleButton, width: "100%", marginTop: 10 }} onClick={addPart}>Add Part</button>
              </Section>

              <Section title="Closeout">
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ color: BRAND_DARK, fontWeight: 800 }}>Completion</div>
                  <div style={{ color: "#5b6b81", fontWeight: 700 }}>{completionProgress}%</div>
                </div>
                <div style={{ height: 10, background: "#e2e8f0", borderRadius: 999, overflow: "hidden", marginTop: 8 }}>
                  <div style={{ height: "100%", width: `${completionProgress}%`, background: BRAND_COLOR }} />
                </div>
                <div style={{ marginTop: 14, color: BRAND_DARK, fontWeight: 700 }}>Customer Signature</div>
                <div style={{ marginTop: 8 }}><SignaturePad onSave={handleSignatureSaved} /></div>
                <div style={{ display: "flex", gap: 12, alignItems: "center", border: "1px solid #d8e3f3", borderRadius: 18, padding: 14, marginTop: 14 }}>
                  <input type="checkbox" checked={customerSigned} onChange={(e) => setCustomerSigned(e.target.checked)} />
                  <div>
                    <div style={{ fontWeight: 800, color: BRAND_DARK }}>Customer signature captured</div>
                    <div style={{ color: "#5b6b81", fontSize: 14 }}>Captured via mobile signature pad.</div>
                  </div>
                </div>
                {showCompletePrompt ? <div style={{ marginTop: 12, borderRadius: 14, background: "#e9f8ef", color: "#1d7f45", padding: 12, fontWeight: 700 }}>Customer signoff captured. Ready to complete ticket and log confirmation.</div> : null}
                <button style={{ ...buttonStyle, width: "100%", marginTop: 12 }} onClick={completeTicket}><CheckCircle2 size={16} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />{showCompletePrompt ? "Complete Ticket & Send Confirmation" : "Complete Ticket"}</button>
              </Section>
            </>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f5f9ff", fontFamily: "Inter, system-ui, sans-serif", color: BRAND_DARK }}>
      <div style={{ maxWidth: 1360, margin: "0 auto", padding: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "3fr 1fr", gap: 16 }}>
          <div style={{ ...box, padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
  style={{
    background: BRAND_DARK,
    padding: "8px 12px",
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
  }}
>
  <img
    src={LOGO}
    alt="Linx Security"
    style={{
      height: "42px",
      width: "auto",
      display: "block",
    }}
  />
</div>
                  <div>
                    <div style={{ fontSize: 34, fontWeight: 800, color: BRAND_DARK }}>{BRAND}</div>
                    <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 2, color: BRAND_COLOR }}>{currentUser.name} · {currentUser.role}</div>
                  </div>
                </div>
                <div style={{ marginTop: 10, color: "#5b6b81" }}>Polished demo mode with activity logs, customer communications, and role-based workflows.</div>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <select value={currentUser.id} onChange={(e) => { const next = demoUsers.find((u) => u.id === e.target.value); if (next) setCurrentUser(next); }} style={{ ...inputStyle, width: 230 }}>
                  {demoUsers.map((user) => <option key={user.id} value={user.id}>{user.name} — {user.role}</option>)}
                </select>
                {canManage ? <button style={subtleButton} onClick={() => setShowCustomerModal(true)}><PlusCircle size={16} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />New Customer</button> : null}
                {canManage ? <button style={buttonStyle} onClick={() => setShowTicketModal(true)}><PlusCircle size={16} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />New Ticket</button> : null}
                <button style={subtleButton} onClick={() => { setIsLoggedIn(false); setLoginEmail(currentUser.email); setLoginPassword(currentUser.password); }}>Log Out</button>
              </div>
            </div>
          </div>
          <div style={{ ...box, padding: 20 }}>
            <div style={{ color: "#5b6b81" }}>Open Tickets</div>
            <div style={{ fontSize: 42, fontWeight: 800, marginTop: 8, color: BRAND_DARK }}>{totalOpen}</div>
            <div style={{ marginTop: 12, color: "#5b6b81" }}>{tickets.filter((t) => t.status === "Completed").length} completed · {totalEmails} email logs</div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginTop: 16 }}>
          <div style={{ ...box, padding: 18 }}><div style={{ color: "#5b6b81" }}>Customers</div><div style={{ marginTop: 8, fontSize: 36, fontWeight: 800 }}>{customers.length}</div><div style={{ marginTop: 8, color: "#5b6b81" }}>Manual demo records</div></div>
          <div style={{ ...box, padding: 18 }}><div style={{ color: "#5b6b81" }}>Sites</div><div style={{ marginTop: 8, fontSize: 36, fontWeight: 800 }}>{sites.length}</div><div style={{ marginTop: 8, color: "#5b6b81" }}>Across all customers</div></div>
          <div style={{ ...box, padding: 18 }}><div style={{ color: "#5b6b81" }}>Technicians</div><div style={{ marginTop: 8, fontSize: 36, fontWeight: 800 }}>{technicians.length}</div><div style={{ marginTop: 8, color: "#5b6b81" }}>Named field users</div></div>
          <div style={{ ...box, padding: 18 }}><div style={{ color: "#5b6b81" }}>Email Logs</div><div style={{ marginTop: 8, fontSize: 36, fontWeight: 800 }}>{totalEmails}</div><div style={{ marginTop: 8, color: "#5b6b81" }}>{canSendUpdates ? "Dispatcher/manager enabled" : "View only"}</div></div>
        </div>

        <div style={{ ...box, padding: 18, marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: BRAND_DARK }}>Dispatcher Board</div>
              <div style={{ color: "#5b6b81", marginTop: 4 }}>Drag ticket cards between columns to change status during the demo.</div>
            </div>
            <Badge bg={BRAND_LIGHT} color={BRAND_COLOR}>{currentUser.role} View</Badge>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 14, marginTop: 16 }}>
            {statusOrder.map((status) => (
              <div key={status} style={{ borderRadius: 18, border: "1px solid #d8e3f3", background: "#f8fbff", padding: 12 }} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const id = e.dataTransfer.getData("text/plain"); if (id) moveTicket(id, status); }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <div style={{ fontWeight: 800, color: BRAND_DARK }}>{status}</div>
                  <Badge bg={BRAND_LIGHT} color={BRAND_COLOR}>{boardTickets[status]?.length || 0}</Badge>
                </div>
                <div style={{ minHeight: 120, display: "grid", gap: 10 }}>
                  {(boardTickets[status] || []).length ? boardTickets[status].map((ticket) => {
                    const [pbg, pcolor] = getPriorityColor(ticket.priority);
                    return (
                      <button key={ticket.id} draggable onDragStart={(e) => e.dataTransfer.setData("text/plain", ticket.id)} onClick={() => setSelectedId(ticket.id)} style={{ textAlign: "left", borderRadius: 16, border: "1px solid #d8e3f3", background: "white", padding: 12 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                          <div>
                            <div style={{ fontWeight: 800, color: BRAND_DARK }}>{ticket.id}</div>
                            <div style={{ color: "#5b6b81", fontSize: 12 }}>{ticket.customer}</div>
                          </div>
                          <Badge bg={pbg} color={pcolor}>{ticket.priority}</Badge>
                        </div>
                        <div style={{ marginTop: 8, color: BRAND_DARK }}>{ticket.asset}</div>
                        <div style={{ marginTop: 8, color: "#5b6b81", fontSize: 12 }}>{ticket.assignedTo}</div>
                      </button>
                    );
                  }) : <div style={{ borderRadius: 16, border: "1px dashed #c6d5eb", background: "white", padding: 16, color: "#5b6b81", textAlign: "center", fontSize: 12 }}>No tickets here.</div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "360px 1fr", gap: 16, marginTop: 16 }}>
          <div style={{ ...box, padding: 18 }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: BRAND_DARK }}>Ticket Search</div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <div style={{ position: "relative", flex: 1 }}>
                <Search size={16} style={{ position: "absolute", left: 12, top: 14, color: "#7b8aa1" }} />
                <input style={{ ...inputStyle, paddingLeft: 36 }} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tickets" />
              </div>
              <select style={{ ...inputStyle, width: 150 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">All</option>
                <option value="Assigned">Assigned</option>
                <option value="On Site">On Site</option>
                <option value="Waiting on Parts">Waiting on Parts</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div style={{ display: "grid", gap: 10, marginTop: 16, maxHeight: 840, overflow: "auto", paddingRight: 4 }}>
              {filteredTickets.map((ticket) => {
                const [sbg, scolor] = getStatusColor(ticket.status);
                const [pbg, pcolor] = getPriorityColor(ticket.priority);
                return (
                  <button key={ticket.id} onClick={() => setSelectedId(ticket.id)} style={{ textAlign: "left", borderRadius: 18, border: selectedId === ticket.id ? `2px solid ${BRAND_COLOR}` : "1px solid #d8e3f3", background: selectedId === ticket.id ? BRAND_LIGHT : "white", padding: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                      <div>
                        <div style={{ fontWeight: 800, color: BRAND_DARK }}>{ticket.id}</div>
                        <div style={{ color: "#5b6b81", fontSize: 14 }}>{ticket.customer}</div>
                      </div>
                      <Badge bg={pbg} color={pcolor}>{ticket.priority}</Badge>
                    </div>
                    <div style={{ marginTop: 8, color: BRAND_DARK }}>{ticket.asset}</div>
                    <div style={{ marginTop: 8, display: "flex", gap: 8, color: "#5b6b81", fontSize: 12, alignItems: "center" }}><MapPin size={14} /> {ticket.address}</div>
                    <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between" }}>
                      <Badge bg={sbg} color={scolor}>{ticket.status}</Badge>
                      <span style={{ fontSize: 12, color: "#5b6b81" }}>{ticket.sla}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedTicket ? (
            <div style={{ display: "grid", gap: 16 }}>
              <div style={{ ...box, padding: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
                  <div>
                    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <div style={{ fontSize: 34, fontWeight: 800, color: BRAND_DARK }}>{selectedTicket.id}</div>
                      <Badge bg={getStatusColor(selectedTicket.status)[0]} color={getStatusColor(selectedTicket.status)[1]}>{selectedTicket.status}</Badge>
                    </div>
                    <div style={{ marginTop: 10, color: "#42536b" }}>{selectedTicket.description}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 10, marginTop: 14, color: "#42536b", fontSize: 14 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><User size={16} /> {selectedTicket.assignedTo}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Wrench size={16} /> {selectedTicket.asset}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Clock3 size={16} /> {selectedTicket.sla}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><MapPin size={16} /> {selectedTicket.site}</div>
                      <div>Created {selectedTicket.createdAt}</div>
                      <div>Updated {selectedTicket.lastUpdated}</div>
                    </div>
                  </div>
                  <div style={{ display: "grid", gap: 10 }}>
                    <select value={selectedTicket.status} onChange={(e) => setStatus(e.target.value)} style={{ ...inputStyle, width: 180 }}>
                      {["Assigned", "En Route", "On Site", "Waiting on Parts", "Completed", "Closed"].map((status) => <option key={status}>{status}</option>)}
                    </select>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button style={buttonStyle} onClick={checkIn}>Check In</button>
                      <button style={subtleButton} onClick={addPhoto}><Camera size={16} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />Photo</button>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16 }}>
                <div style={{ display: "grid", gap: 16 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 8 }}>
                    {[
                      ["notes", "Notes"],
                      ["customer", "Customer"],
                      ["labor", "Labor"],
                      ["parts", "Parts"],
                      ["summary", "Summary"],
                      ["logs", "Logs"],
                    ].map(([id, label]) => (
                      <button key={id} style={{ ...subtleButton, background: activeTab === id ? BRAND_LIGHT : "white" }} onClick={() => setActiveTab(id)}>{label}</button>
                    ))}
                  </div>

                  {activeTab === "notes" && (
                    <Section title="Internal Notes">
                      <div style={{ display: "grid", gap: 10 }}>
                        {selectedTicket.notes.map((note) => (
                          <div key={note.id} style={{ border: "1px solid #d8e3f3", borderRadius: 16, background: "white", padding: 14 }}>
                            <div style={{ display: "flex", justifyContent: "space-between" }}><strong>{note.author}</strong><span style={{ color: "#7b8aa1", fontSize: 13 }}>{note.time}</span></div>
                            <div style={{ marginTop: 8, color: "#42536b" }}>{note.text}</div>
                          </div>
                        ))}
                      </div>
                      <textarea style={{ ...inputStyle, marginTop: 12 }} value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder="Add internal note" />
                      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}><button style={buttonStyle} onClick={addNote}>Add Note</button></div>
                    </Section>
                  )}

                  {activeTab === "customer" && (
                    <Section title="Customer Updates & Email Logs">
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                        <div>
                          <div style={{ border: "1px solid #d8e3f3", borderRadius: 16, background: "white", padding: 14 }}>
                            <div style={{ fontWeight: 800, color: BRAND_DARK }}>Send update to customer</div>
                            <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
                              <input style={inputStyle} value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="Customer email" disabled={!canSendUpdates} />
                              <textarea style={inputStyle} value={newCustomerNote} onChange={(e) => setNewCustomerNote(e.target.value)} placeholder="Write a customer-facing update" disabled={!canSendUpdates} />
                              <div style={{ fontSize: 12, color: "#7b8aa1" }}>Current ticket status will be included automatically.</div>
                              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                                <button style={{ ...buttonStyle, opacity: canSendUpdates ? 1 : 0.5 }} onClick={addCustomerNote} disabled={!canSendUpdates}><Mail size={16} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />Save & Log Email</button>
                              </div>
                            </div>
                          </div>
                          <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
                            {selectedTicket.customerNotes.length ? selectedTicket.customerNotes.map((note) => (
                              <div key={note.id} style={{ border: "1px solid #d8e3f3", borderRadius: 16, background: "white", padding: 14 }}>
                                <div style={{ display: "flex", justifyContent: "space-between" }}><strong>{note.author}</strong><span style={{ color: "#7b8aa1", fontSize: 13 }}>{note.time}</span></div>
                                <div style={{ marginTop: 4, fontSize: 12, color: BRAND_COLOR }}>Status shown to customer: {note.status}</div>
                                <div style={{ marginTop: 8, color: "#42536b" }}>{note.text}</div>
                              </div>
                            )) : <div style={{ border: "1px dashed #c6d5eb", borderRadius: 16, background: "white", padding: 18, textAlign: "center", color: "#7b8aa1" }}>No customer-facing notes yet.</div>}
                          </div>
                        </div>
                        <div style={{ border: "1px solid #d8e3f3", borderRadius: 16, background: "#f8fbff", padding: 14 }}>
                          <div style={{ fontWeight: 800, color: BRAND_DARK }}>Email Log</div>
                          <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
                            {selectedTicket.emailLog.length ? selectedTicket.emailLog.map((email) => (
                              <div key={email.id} style={{ border: "1px solid #d8e3f3", borderRadius: 16, background: "white", padding: 14 }}>
                                <div style={{ fontWeight: 800, color: BRAND_DARK }}>{email.subject}</div>
                                <div style={{ marginTop: 6, fontSize: 13, color: "#7b8aa1" }}>To: {email.to}</div>
                                <div style={{ fontSize: 13, color: "#7b8aa1" }}>Sent: {email.time}</div>
                                <div style={{ marginTop: 8, color: "#42536b" }}>{email.note}</div>
                              </div>
                            )) : <div style={{ color: "#7b8aa1" }}>No email logs yet.</div>}
                          </div>
                        </div>
                      </div>
                    </Section>
                  )}

                  {activeTab === "labor" && (
                    <Section title="Labor Tracking">
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
                        <div style={{ ...box, padding: 14 }}><div style={{ color: "#7b8aa1" }}>Active User</div><div style={{ marginTop: 8, fontSize: 20, fontWeight: 800 }}>{currentUser.name}</div><div style={{ color: "#7b8aa1" }}>{currentUser.role}</div></div>
                        <div style={{ ...box, padding: 14 }}><div style={{ color: "#7b8aa1" }}>Total Hours</div><div style={{ marginTop: 8, fontSize: 20, fontWeight: 800 }}>{totalHours.toFixed(2)}</div></div>
                        <div style={{ ...box, padding: 14 }}><div style={{ color: "#7b8aa1" }}>Check-In</div><div style={{ marginTop: 8, fontSize: 20, fontWeight: 800 }}>{selectedTicket.checkInTime || "--:--"}</div></div>
                        <div style={{ ...box, padding: 14 }}><div style={{ color: "#7b8aa1" }}>Entries</div><div style={{ marginTop: 8, fontSize: 20, fontWeight: 800 }}>{selectedTicket.labor.length}</div></div>
                      </div>
                      <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
                        {selectedTicket.labor.map((entry, idx) => (
                          <div key={idx} style={{ border: "1px solid #d8e3f3", borderRadius: 16, background: "white", padding: 14 }}>
                            <div style={{ fontWeight: 800, color: BRAND_DARK }}>{entry.tech} — {Number(entry.hours).toFixed(2)} hrs</div>
                            <div style={{ marginTop: 6, color: "#42536b" }}>{entry.note}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "140px 1fr auto", gap: 10, marginTop: 12 }}>
                        <input style={inputStyle} type="number" step="0.25" value={laborHours} onChange={(e) => setLaborHours(e.target.value)} placeholder="Hours" />
                        <input style={inputStyle} value={laborNote} onChange={(e) => setLaborNote(e.target.value)} placeholder="Labor note" />
                        <button style={buttonStyle} onClick={addLabor}>Add Labor</button>
                      </div>
                    </Section>
                  )}

                  {activeTab === "parts" && (
                    <Section title="Parts & Materials">
                      <div style={{ display: "grid", gap: 10 }}>
                        {selectedTicket.parts.length ? selectedTicket.parts.map((part) => (
                          <div key={part.id} style={{ border: "1px solid #d8e3f3", borderRadius: 16, background: "white", padding: 14, display: "flex", justifyContent: "space-between" }}>
                            <div>
                              <div style={{ fontWeight: 800, color: BRAND_DARK }}>{part.sku}</div>
                              <div style={{ marginTop: 6, color: "#42536b" }}>Qty {part.qty}</div>
                            </div>
                          </div>
                        )) : <div style={{ border: "1px dashed #c6d5eb", borderRadius: 16, background: "white", padding: 18, textAlign: "center", color: "#7b8aa1" }}>No parts added yet.</div>}
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 120px auto", gap: 10, marginTop: 12 }}>
                        <input style={inputStyle} value={partSku} onChange={(e) => setPartSku(e.target.value)} placeholder="Part SKU / item" />
                        <input style={inputStyle} type="number" min="1" value={partQty} onChange={(e) => setPartQty(e.target.value)} placeholder="Qty" />
                        <button style={buttonStyle} onClick={addPart}>Add Part</button>
                      </div>
                    </Section>
                  )}

                  {activeTab === "summary" && (
                    <Section title="Summary & Closeout">
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
                        <div style={{ ...box, padding: 14 }}><div style={{ color: "#7b8aa1" }}>Customer</div><div style={{ marginTop: 8, fontSize: 18, fontWeight: 800 }}>{selectedTicket.customer}</div></div>
                        <div style={{ ...box, padding: 14 }}><div style={{ color: "#7b8aa1" }}>Location</div><div style={{ marginTop: 8, fontSize: 18, fontWeight: 800 }}>{selectedTicket.site}</div></div>
                        <div style={{ ...box, padding: 14 }}><div style={{ color: "#7b8aa1" }}>Photos</div><div style={{ marginTop: 8, fontSize: 18, fontWeight: 800 }}>{selectedTicket.photos.length}</div></div>
                        <div style={{ ...box, padding: 14 }}><div style={{ color: "#7b8aa1" }}>Customer Updates</div><div style={{ marginTop: 8, fontSize: 18, fontWeight: 800 }}>{selectedTicket.customerNotes.length}</div></div>
                      </div>
                      <div style={{ marginTop: 12, borderRadius: 16, background: "#f8fbff", border: "1px solid #d8e3f3", padding: 14 }}>
                        <div style={{ fontWeight: 800, color: BRAND_DARK }}>Latest Technician Summary</div>
                        <div style={{ marginTop: 8, color: "#42536b" }}>{selectedTicket.notes[selectedTicket.notes.length - 1]?.text || "No notes yet."}</div>
                      </div>
                      <div style={{ marginTop: 12, color: BRAND_DARK, fontWeight: 800 }}>Customer Signature</div>
                      <div style={{ marginTop: 8 }}><SignaturePad onSave={handleSignatureSaved} /></div>
                      <div style={{ display: "flex", gap: 12, alignItems: "center", border: "1px solid #d8e3f3", borderRadius: 16, padding: 14, marginTop: 12 }}>
                        <input type="checkbox" checked={customerSigned} onChange={(e) => setCustomerSigned(e.target.checked)} />
                        <div>
                          <div style={{ fontWeight: 800, color: BRAND_DARK }}>Customer signature captured</div>
                          <div style={{ color: "#7b8aa1", fontSize: 14 }}>Demo toggle for closeout confirmation.</div>
                        </div>
                      </div>
                      {showCompletePrompt ? <div style={{ marginTop: 12, borderRadius: 14, background: "#e9f8ef", color: "#1d7f45", padding: 12, fontWeight: 700 }}>Customer signoff captured. Ready to complete ticket and log confirmation.</div> : null}
                      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                        <button style={buttonStyle} onClick={completeTicket}><CheckCircle2 size={16} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />{showCompletePrompt ? "Complete Ticket & Send Confirmation" : "Complete Ticket"}</button>
                        <button style={subtleButton} onClick={() => setStatus("Waiting on Parts")}>Waiting on Parts</button>
                      </div>
                    </Section>
                  )}

                  {activeTab === "logs" && (
                    <Section title="Activity Logs">
                      <div style={{ display: "grid", gap: 10 }}>
                        {(selectedTicket.activityLog || []).length ? selectedTicket.activityLog.map((log) => (
                          <div key={log.id} style={{ border: "1px solid #d8e3f3", borderRadius: 16, background: "white", padding: 14 }}>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                              <div style={{ fontWeight: 800, color: BRAND_DARK, textTransform: "capitalize" }}>{log.type}</div>
                              <div style={{ color: "#7b8aa1", fontSize: 13 }}>{log.time}</div>
                            </div>
                            <div style={{ marginTop: 8, color: "#42536b" }}>{log.text}</div>
                          </div>
                        )) : <div style={{ color: "#7b8aa1" }}>No activity logs yet.</div>}
                      </div>
                    </Section>
                  )}
                </div>

                <div style={{ display: "grid", gap: 16, alignSelf: "start" }}>
                  <Section title="Customer & Site History">
                    <div style={{ borderRadius: 16, background: "#f8fbff", border: "1px solid #d8e3f3", padding: 14 }}>
                      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 2, color: "#7b8aa1" }}>Customer</div>
                      <div style={{ marginTop: 8, fontSize: 22, fontWeight: 800, color: BRAND_DARK }}>{selectedTicket.customer}</div>
                      <div style={{ marginTop: 8, color: "#42536b" }}>{selectedCustomerRecord?.billingEmail || customerEmail}</div>
                      <div style={{ color: "#42536b" }}>{selectedCustomerRecord?.phone || "No phone on file"}</div>
                    </div>
                    <div style={{ borderRadius: 16, background: "#f8fbff", border: "1px solid #d8e3f3", padding: 14, marginTop: 12 }}>
                      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 2, color: "#7b8aa1" }}>Site</div>
                      <div style={{ marginTop: 8, fontSize: 18, fontWeight: 800, color: BRAND_DARK }}>{selectedTicket.site}</div>
                      <div style={{ marginTop: 8, color: "#42536b" }}>{selectedSiteRecord?.address || selectedTicket.address}</div>
                      <div style={{ marginTop: 8, color: "#42536b" }}>Primary asset: {selectedTicket.asset}</div>
                    </div>
                    <div style={{ borderRadius: 16, background: "#f8fbff", border: "1px solid #d8e3f3", padding: 14, marginTop: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 2, color: "#7b8aa1" }}>Related Ticket History</div>
                        <Badge bg={BRAND_LIGHT} color={BRAND_COLOR}>{relatedTickets.length}</Badge>
                      </div>
                      <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
                        {relatedTickets.length ? relatedTickets.map((ticket) => (
                          <button key={ticket.id} onClick={() => setSelectedId(ticket.id)} style={{ textAlign: "left", borderRadius: 14, border: "1px solid #d8e3f3", background: "white", padding: 12 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                              <div>
                                <div style={{ fontWeight: 800, color: BRAND_DARK }}>{ticket.id}</div>
                                <div style={{ color: "#7b8aa1", fontSize: 12 }}>{ticket.status}</div>
                              </div>
                              <Badge bg={getPriorityColor(ticket.priority)[0]} color={getPriorityColor(ticket.priority)[1]}>{ticket.priority}</Badge>
                            </div>
                            <div style={{ marginTop: 8, color: "#42536b" }}>{ticket.description}</div>
                          </button>
                        )) : <div style={{ borderRadius: 14, border: "1px dashed #c6d5eb", background: "white", padding: 14, color: "#7b8aa1", textAlign: "center" }}>No related history yet.</div>}
                      </div>
                    </div>
                  </Section>
                </div>
              </div>
            </div>
          ) : <div style={{ ...box, padding: 40, textAlign: "center", color: "#7b8aa1" }}>No ticket selected.</div>}
        </div>

        {showCustomerModal ? (
          <Modal title="Create Customer and Site" onClose={() => setShowCustomerModal(false)}>
            <div style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr" }}>
              <input style={inputStyle} value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Customer name" />
              <input style={inputStyle} value={customerBillingEmail} onChange={(e) => setCustomerBillingEmail(e.target.value)} placeholder="Customer email" />
              <input style={inputStyle} value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="Customer phone" />
              <input style={inputStyle} value={siteName} onChange={(e) => setSiteName(e.target.value)} placeholder="Site name" />
              <div style={{ gridColumn: "1 / -1" }}><input style={inputStyle} value={siteAddress} onChange={(e) => setSiteAddress(e.target.value)} placeholder="Site address" /></div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}><button style={buttonStyle} onClick={createCustomerAndSite}>Save Customer</button></div>
          </Modal>
        ) : null}

        {showTicketModal ? (
          <Modal title="Create Ticket" onClose={() => setShowTicketModal(false)}>
            <div style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr" }}>
              <div>
                <div style={{ marginBottom: 6, fontWeight: 700, color: BRAND_DARK }}>Customer</div>
                <select style={inputStyle} value={ticketCustomerId} onChange={(e) => setTicketCustomerId(e.target.value)}>
                  {customers.map((customer) => <option key={customer.id} value={customer.id}>{customer.name}</option>)}
                </select>
              </div>
              <div>
                <div style={{ marginBottom: 6, fontWeight: 700, color: BRAND_DARK }}>Site</div>
                <select style={inputStyle} value={ticketSiteId} onChange={(e) => setTicketSiteId(e.target.value)}>
                  {sites.filter((site) => site.customerId === ticketCustomerId).map((site) => <option key={site.id} value={site.id}>{site.name}</option>)}
                </select>
              </div>
              <input style={inputStyle} value={ticketSubject} onChange={(e) => setTicketSubject(e.target.value)} placeholder="Ticket subject" />
              <input style={inputStyle} value={ticketAsset} onChange={(e) => setTicketAsset(e.target.value)} placeholder="Asset or system" />
              <div>
                <div style={{ marginBottom: 6, fontWeight: 700, color: BRAND_DARK }}>Priority</div>
                <select style={inputStyle} value={ticketPriority} onChange={(e) => setTicketPriority(e.target.value)}>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div>
                <div style={{ marginBottom: 6, fontWeight: 700, color: BRAND_DARK }}>Assign technician</div>
                <select style={inputStyle} value={ticketAssignedTech} onChange={(e) => setTicketAssignedTech(e.target.value)}>
                  {technicians.map((tech) => <option key={tech.id}>{tech.name}</option>)}
                </select>
              </div>
              <div style={{ gridColumn: "1 / -1" }}><textarea style={inputStyle} value={ticketDescription} onChange={(e) => setTicketDescription(e.target.value)} placeholder="Problem description or intake notes" /></div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 14 }}><button style={buttonStyle} onClick={createTicket}>Create Ticket</button></div>
          </Modal>
        ) : null}
      </div>
    </div>
  );
}

