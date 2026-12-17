import axios from "axios";
import { useEffect, useState } from "react";

const DB =
  "https://my-pro-ef35d-default-rtdb.asia-southeast1.firebasedatabase.app";

export default function App() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    wish: "",
  });
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const load = async () => {
    try {
      const res = await axios.get(`${DB}/tickets.json`);
      setCount(res.data ? Object.keys(res.data).length : 0);
    } catch {
      console.log("Ошибка загрузки!");
    }
  };
  useEffect(() => {
    load();
  }, []);
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim()) {
      setMessage("Заполните имя и фамилию!");
      return;
    }
    setLoading(true);
    setMessage("");

    try {
      const id =
        Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

      await axios.patch(`${DB}/.json`, {
        [`queue/${id}`]: {
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          wish: form.wish.trim(),
          createdAt: Date.now(),
        },
        [`tickets/${id}`]: true,
      });

      await load();

      setMessage(`${form.firstName}, вы записаны!`);
      setForm({ firstName: "", lastName: "", wish: "" });
    } catch {
      setMessage("Ошибка записи! Попробуйте ещё раз!");
    } finally {
      setLoading(false);
    }
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-emerald-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-emerald-950/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <h1 className="text-3xl h-10"></h1>

          <div className="flex gap-2 text-sm sm:gap-5">
            <button
              onClick={() => scrollTo("home")}
              className="hover:text-amber-300"
            >
              Главная
            </button>
            <button
              onClick={() => scrollTo("info")}
              className="hover:text-amber-300"
            >
              Информация
            </button>
            <button
              onClick={() => scrollTo("join")}
              className="hover:text-amber-300"
            >
              Запись
            </button>
            <button
              onClick={() => scrollTo("faq")}
              className="hover:text-amber-300"
            >
              FAQ
            </button>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl space-y-28 px-5 py-20">
        <section id="home" className="flex flex-col items-center text-center">
          <div className="mb-6 text-8xl"></div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.4em] text-amber-300">
            Christmas Magic
          </p>

          <h1 className="max-w-3xl bg-gradient-to-r from-red-300 via-amber-200 to-yellow-500 bg-clip-text text-5xl font-black leading-tight text-transparent sm:text-7xl">
            Очередь к Санта Клаусу
          </h1>

          <p className="mt-6 max-w-xl text-lg text-white/60">
            Загадайте желание, получите свой номер и станьте частью новогоднего
            чуда!
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-xl">
              <p className="text-4xl font-bold text-amber-300">
                {Math.ceil(
                  (new Date(new Date().getFullYear() + 1, 0, 1) - new Date()) /
                    86400000
                )}
              </p>
              <p className="mt-2 text-sm text-white/60">Дней до Нового года</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-xl">
              <p className="text-4xl font-bold text-amber-300">{count}</p>
              <p className="mt-2 text-sm text-white/60">В очереди</p>
            </div>
          </div>

          <button
            onClick={() => scrollTo("join")}
            className="mt-10 rounded-full bg-red-600 px-9 py-4 font-bold shadow-xl shadow-red-950/40 transition hover:scale-105 hover:bg-red-500"
          >
            Записаться сейчас ✨
          </button>
        </section>

        <section id="info">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">
              Everything you need
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Всё о встрече 🎄
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
              <div className="mb-4 text-4xl">🕙</div>
              <h3 className="mb-2 text-xl font-bold text-amber-200">Время</h3>
              <p className="text-sm leading-6 text-white/60">
                Каждый день с 10:00 до 18:00.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
              <div className="mb-4 text-4xl">📍</div>
              <h3 className="mb-2 text-xl font-bold text-amber-200">Место</h3>
              <p className="text-sm leading-6 text-white/60">
                В тёплом зале у главной ёлки.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
              <div className="mb-4 text-4xl">🎁</div>
              <h3 className="mb-2 text-xl font-bold text-amber-200">С собой</h3>
              <p className="text-sm leading-6 text-white/60">
                Возьмите хорошее настроение и свою новогоднюю мечту!
              </p>
            </div>
          </div>
        </section>

        <section id="join" className="mx-auto max-w-lg">
          <div className="rounded-3xl border border-amber-300/20 bg-white/10 p-7 shadow-2xl sm:p-10">
            <div className="mb-8 text-center">
              <div className="text-5xl"></div>
              <h2 className="mt-4 text-3xl font-bold">Запись в очередь</h2>
              <p className="mt-2 text-sm text-white/50">
                Начните своё новогоднее приключение
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="Ваше имя"
                maxLength={30}
                required
                className="w-full rounded-xl border border-white/10 bg-white/10 p-4 text-white outline-none placeholder:text-white/50 focus:border-amber-400"
              />

              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Ваша фамилия"
                maxLength={30}
                required
                className="w-full rounded-xl border border-white/10 bg-white/10 p-4 text-white outline-none placeholder:text-white/50 focus:border-amber-400"
              />

              <textarea
                name="wish"
                value={form.wish}
                onChange={handleChange}
                placeholder="Ваша новогодняя мечта..."
                maxLength={120}
                rows={3}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/10 p-4 text-white outline-none placeholder:text-white/50 focus:border-amber-400"
              />

              <button
                disabled={loading}
                type="submit"
                className="w-full rounded-xl bg-red-600 py-4 font-bold shadow-lg shadow-red-950/30 transition hover:bg-red-500 disabled:opacity-50"
              >
                {loading ? "Отправка..." : "Зарегистрироваться "}
              </button>
            </form>

            {message && (
              <p className="mt-5 rounded-xl border border-amber-300/20 bg-amber-300/10 p-4 text-center text-sm text-amber-200">
                {message}
              </p>
            )}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-2xl">
          <h2 className="mb-8 text-center text-3xl font-bold">
            Частые вопросы
          </h2>

          <div className="space-y-3">
            <details className="rounded-2xl border border-white/10 bg-white/10 p-5">
              <summary className="cursor-pointer font-semibold text-amber-200">
                🎄 Нужно ли приходить заранее?
              </summary>
              <p className="mt-4 text-sm text-white/60">
                Да, лучше прийти немного раньше.
              </p>
            </details>

            <details className="rounded-2xl border border-white/10 bg-white/10 p-5">
              <summary className="cursor-pointer font-semibold text-amber-200">
                🎄 Можно записать нескольких детей?
              </summary>
              <p className="mt-4 text-sm text-white/60">
                Да, заполните форму отдельно для каждого.
              </p>
            </details>

            <details className="rounded-2xl border border-white/10 bg-white/10 p-5">
              <summary className="cursor-pointer font-semibold text-amber-200">
                🎄 Что если не успею прийти?
              </summary>
              <p className="mt-4 text-sm text-white/60">
                Можно записаться повторно.
              </p>
            </details>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/20 py-10 text-center">
        <div className="mb-3 text-3xl">🎄 ✨ 🎁</div>
        <p className="font-semibold text-amber-200">С Новым годом!</p>
        <p className="mt-2 text-sm text-white/40">
          Пусть ваши мечты сбудутся 
        </p>
      </footer>
    </div>
  );
}