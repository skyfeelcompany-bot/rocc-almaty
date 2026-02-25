import { useState, useEffect } from "react";
import { Trash2, Plus, LogOut } from "lucide-react";

export default function Admin() {
  const [token, setToken] = useState<string | null>(localStorage.getItem("adminToken"));
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const [activeTab, setActiveTab] = useState<"contacts" | "announcements" | "sermons">("contacts");
  
  const [contacts, setContacts] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [sermons, setSermons] = useState<any[]>([]);

  // Forms
  const [newAnnouncement, setNewAnnouncement] = useState({ title: "", content: "" });
  const [newSermon, setNewSermon] = useState({ title: "", youtubeId: "", speaker: "" });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.success) {
        setToken(data.token);
        localStorage.setItem("adminToken", data.token);
      } else {
        setError("Неверный пароль");
      }
    } catch (err) {
      setError("Ошибка сервера");
    }
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem("adminToken");
  };

  const fetchData = async () => {
    if (!token) return;
    try {
      const headers = { Authorization: `Bearer ${token}` };
      
      if (activeTab === "contacts") {
        const res = await fetch("/api/admin/contacts", { headers });
        if (res.ok) setContacts(await res.json());
      } else if (activeTab === "announcements") {
        const res = await fetch("/api/announcements");
        if (res.ok) setAnnouncements(await res.json());
      } else if (activeTab === "sermons") {
        const res = await fetch("/api/sermons");
        if (res.ok) setSermons(await res.json());
      }
    } catch (err) {
      console.error("Failed to fetch data", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token, activeTab]);

  const createAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(newAnnouncement),
      });
      if (res.ok) {
        setNewAnnouncement({ title: "", content: "" });
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteAnnouncement = async (id: string) => {
    if (!confirm("Удалить объявление?")) return;
    try {
      const res = await fetch(`/api/admin/announcements/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const createSermon = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/sermons", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(newSermon),
      });
      if (res.ok) {
        setNewSermon({ title: "", youtubeId: "", speaker: "" });
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteSermon = async (id: string) => {
    if (!confirm("Удалить проповедь?")) return;
    try {
      const res = await fetch(`/api/admin/sermons/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (!token) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 w-full max-w-md">
          <h1 className="text-2xl font-bold text-slate-900 mb-6 text-center">Вход в Админ-панель</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Пароль</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="Введите пароль"
              />
            </div>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              Войти
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Админ-панель</h1>
        <button
          onClick={handleLogout}
          className="flex items-center text-slate-500 hover:text-slate-900 transition-colors"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Выйти
        </button>
      </div>

      <div className="flex space-x-4 mb-8 border-b border-slate-200">
        <button
          onClick={() => setActiveTab("contacts")}
          className={`pb-4 px-2 font-medium transition-colors ${
            activeTab === "contacts" ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-500 hover:text-slate-900"
          }`}
        >
          Заявки
        </button>
        <button
          onClick={() => setActiveTab("announcements")}
          className={`pb-4 px-2 font-medium transition-colors ${
            activeTab === "announcements" ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-500 hover:text-slate-900"
          }`}
        >
          Объявления
        </button>
        <button
          onClick={() => setActiveTab("sermons")}
          className={`pb-4 px-2 font-medium transition-colors ${
            activeTab === "sermons" ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-500 hover:text-slate-900"
          }`}
        >
          Проповеди (YouTube)
        </button>
      </div>

      {/* Contacts Tab */}
      {activeTab === "contacts" && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="p-4 font-semibold text-slate-700">Дата</th>
                <th className="p-4 font-semibold text-slate-700">Имя</th>
                <th className="p-4 font-semibold text-slate-700">Контакты</th>
                <th className="p-4 font-semibold text-slate-700">Тема</th>
                <th className="p-4 font-semibold text-slate-700">Сообщение</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="p-4 text-sm text-slate-500">
                    {new Date(contact.createdAt).toLocaleDateString("ru-RU")}
                  </td>
                  <td className="p-4 font-medium text-slate-900">{contact.name}</td>
                  <td className="p-4 text-slate-600">{contact.contactInfo}</td>
                  <td className="p-4 text-slate-600">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {contact.topic}
                    </span>
                  </td>
                  <td className="p-4 text-slate-600 text-sm max-w-xs truncate" title={contact.message}>
                    {contact.message}
                  </td>
                </tr>
              ))}
              {contacts.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Нет новых заявок
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Announcements Tab */}
      {activeTab === "announcements" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Добавить объявление</h3>
              <form onSubmit={createAnnouncement} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Заголовок</label>
                  <input
                    type="text"
                    required
                    value={newAnnouncement.title}
                    onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Текст</label>
                  <textarea
                    required
                    rows={4}
                    value={newAnnouncement.content}
                    onChange={(e) => setNewAnnouncement({ ...newAnnouncement, content: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center bg-blue-600 text-white py-2 rounded-xl font-medium hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Добавить
                </button>
              </form>
            </div>
          </div>
          <div className="lg:col-span-2 space-y-4">
            {announcements.map((ann) => (
              <div key={ann.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-slate-900">{ann.title}</h4>
                  <p className="text-sm text-slate-500 mb-2">{new Date(ann.date).toLocaleDateString("ru-RU")}</p>
                  <p className="text-slate-600 whitespace-pre-wrap">{ann.content}</p>
                </div>
                <button
                  onClick={() => deleteAnnouncement(ann.id)}
                  className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
            {announcements.length === 0 && (
              <div className="text-center text-slate-500 py-8">Нет объявлений</div>
            )}
          </div>
        </div>
      )}

      {/* Sermons Tab */}
      {activeTab === "sermons" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Добавить проповедь</h3>
              <form onSubmit={createSermon} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Название</label>
                  <input
                    type="text"
                    required
                    value={newSermon.title}
                    onChange={(e) => setNewSermon({ ...newSermon, title: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">ID видео (YouTube)</label>
                  <input
                    type="text"
                    required
                    placeholder="Например: ija6C4l-078"
                    value={newSermon.youtubeId}
                    onChange={(e) => setNewSermon({ ...newSermon, youtubeId: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    ID — это символы после "v=" в ссылке на видео.
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Проповедник (необязательно)</label>
                  <input
                    type="text"
                    value={newSermon.speaker}
                    onChange={(e) => setNewSermon({ ...newSermon, speaker: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center bg-blue-600 text-white py-2 rounded-xl font-medium hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Добавить
                </button>
              </form>
            </div>
          </div>
          <div className="lg:col-span-2 space-y-4">
            {sermons.map((sermon) => (
              <div key={sermon.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="w-32 h-20 bg-slate-200 rounded-lg overflow-hidden shrink-0">
                    <img 
                      src={`https://img.youtube.com/vi/${sermon.youtubeId}/mqdefault.jpg`} 
                      alt={sermon.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{sermon.title}</h4>
                    <p className="text-sm text-slate-500 mb-1">
                      {new Date(sermon.date).toLocaleDateString("ru-RU")}
                      {sermon.speaker && ` • ${sermon.speaker}`}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => deleteSermon(sermon.id)}
                  className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
            {sermons.length === 0 && (
              <div className="text-center text-slate-500 py-8">Нет добавленных проповедей</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
