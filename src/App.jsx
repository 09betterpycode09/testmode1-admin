import axios from "axios";
import { useCallback, useEffect, useState } from "react";

const DB =
  "https://my-pro-ef35d-default-rtdb.asia-southeast1.firebasedatabase.app";

export default function App() {
  const [people, setPeople] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("waiting");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await axios.get(`${DB}/queue.json`);

      const list = Object.entries(data || {})
        .map(([id, person]) => ({ id, ...person }))
        .sort((a, b) => a.createdAt - b.createdAt)
        .map((person, index) => ({
          ...person,
          number: index + 1,
        }));

      setPeople(list);
    } catch {
      setError("Не удалось загрузить очередь.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const toggleDone = async (person) => {
    try {
      await axios.patch(`${DB}/queue/${person.id}.json`, {
        done: !person.done,
      });

      await load();
    } catch {
      setError("Не удалось изменить статус.");
    }
  };

  const remove = async (person) => {
    const name = `${person.firstName} ${person.lastName}`;

    if (!window.confirm(`Удалить запись: ${name}?`)) return;

    try {
      await axios.delete(`${DB}/queue/${person.id}.json`);
      await load();
    } catch {
      setError("Не удалось удалить запись.");
    }
  };

  const waiting = people.filter((p) => !p.done).length;

  const query = search.trim().toLowerCase();

  const visible = people.filter((p) => {
    if (filter === "waiting" && p.done) return false;
    if (filter === "done" && !p.done) return false;

    const name = `${p.firstName} ${p.lastName}`.toLowerCase();

    return name.includes(query);
  });

  const inputStyle =
    "w-full rounded-xl border border-white/10 bg-white/10 p-4 text-white outline-none placeholder:text-white/50 focus:border-amber-400";

  return (
    <main className="min-h-screen bg-emerald-950 px-5 py-8 text-white">
      <div className="mx-auto max-w-3xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold">Очередь: админка</h1>

          <button
            onClick={load}
            disabled={loading}
            className="rounded-xl bg-white/10 px-4 py-2 hover:bg-white/20 disabled:opacity-50"
          >
            {loading ? "Загрузка..." : "Обновить"}
          </button>
        </header>

        <p className="text-white/60">
          Всего: {people.length}. Ждут: {waiting}. Приняты:{" "}
          {people.length - waiting}.
        </p>

        <input
          type="text"
          placeholder="Поиск по имени или фамилии"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={inputStyle}
        />

        <div className="flex gap-2">
          {[
            ["waiting", "Ждут"],
            ["done", "Приняты"],
            ["all", "Все"],
          ].map(([value, label]) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={`rounded-full px-4 py-2 ${
                filter === value
                  ? "bg-amber-400 text-emerald-950"
                  : "bg-white/10"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {error && <p className="text-amber-200">{error}</p>}

        {!loading && visible.length === 0 && (
          <p className="text-white/50">Записей нет.</p>
        )}

        <ul className="space-y-3">
          {visible.map((person) => (
            <li
              key={person.id}
              className="rounded-2xl border border-white/10 bg-white/10 p-5"
            >
              <p className="font-bold text-amber-200">
                {person.number}. {person.firstName} {person.lastName}
              </p>

              {person.wish && (
                <p className="mt-2 break-words text-sm">{person.wish}</p>
              )}

              <p className="mt-2 text-xs text-white/40">
                {new Date(person.createdAt).toLocaleString("ru-RU")}
              </p>

              <div className="mt-3 flex gap-2 text-sm">
                <button
                  onClick={() => toggleDone(person)}
                  className="rounded-lg bg-emerald-600 px-4 py-2 hover:bg-emerald-500"
                >
                  {person.done ? "Вернуть в очередь" : "Принят"}
                </button>

                <button
                  onClick={() => remove(person)}
                  className="rounded-lg bg-red-600 px-4 py-2 hover:bg-red-500"
                >
                  Удалить
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
