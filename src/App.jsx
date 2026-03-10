import { useState } from "react";

const exercises = [
  { id: 1, category: "tonic", emoji: "💪", name: "Клекове", sets: "3 × 15", desc: "Крака на ширината на раменете, гърбът прав, коленете не минават пред пръстите.", muscle: "Крака • Задник", color: "#FF6B35" },
  { id: 2, category: "tonic", emoji: "🤸", name: "Лицеви опори", sets: "3 × 12", desc: "Тялото като дъска – не провисвай в кръста. Гърди, рамене, трицепс.", muscle: "Гърди • Рамене • Трицепс", color: "#FF6B35" },
  { id: 3, category: "tonic", emoji: "🏋️", name: "Планк", sets: "3 × 45 сек", desc: "Цялото тяло като дъска. Не провисвай в таза, стегни корема.", muscle: "Корем • Стабилизатори", color: "#FF6B35" },
  { id: 4, category: "tonic", emoji: "🦵", name: "Напади", sets: "3 × 10", desc: "Напади напред и назад за крака и баланс. Коляното не минава пред пръста.", muscle: "Крака • Баланс", color: "#FF6B35" },
  { id: 5, category: "tonic", emoji: "🔥", name: "Бърпита", sets: "3 × 10", desc: "Кардио + сила. Вдига пулса, ускорява кръвообращението навсякъде.", muscle: "Цяло тяло", color: "#FF6B35" },
  { id: 6, category: "circulation", emoji: "⭕", name: "Кегел", sets: "3 × 15", desc: "Стегни мускулите на тазовото дъно, задръж 5 сек., отпусни. Директно подобрява кръвоснабдяването.", muscle: "Тазово дъно", color: "#E63946" },
  { id: 7, category: "circulation", emoji: "🌉", name: "Мостче", sets: "3 × 20", desc: "Легни по гръб, колена нагоре, вдигни таза, стегни задника. Отлично за тазов кръвоток.", muscle: "Таз • Задник", color: "#E63946" },
  { id: 8, category: "circulation", emoji: "🌀", name: "Тазови кръгове", sets: "20 × 2 посоки", desc: "Прав, ръце на кръста, прави бавни кръгове с таза в двете посоки.", muscle: "Тазобедрена зона", color: "#E63946" },
  { id: 9, category: "circulation", emoji: "🦋", name: "Поза Пеперуда", sets: "30–60 сек задържане", desc: "Седни, съедини ходилата, коленете към земята. Отваря тазобедрените стави.", muscle: "Тазобедрени стави", color: "#E63946" },
  { id: 10, category: "circulation", emoji: "🏋️", name: "Дълбоки клекове", sets: "30 сек задържане", desc: "Слез колкото е възможно по-ниско и задръж. Активира тазовото кръвообращение интензивно.", muscle: "Таз • Крака", color: "#E63946" },
];

const schedule = [
  { day: "Пон", label: "Пълна програма", color: "#FF6B35" },
  { day: "Вт", label: "Кегел + разтягане", color: "#4ECDC4" },
  { day: "Сря", label: "Пълна програма", color: "#FF6B35" },
  { day: "Чет", label: "Кегел + разтягане", color: "#4ECDC4" },
  { day: "Пет", label: "Пълна програма", color: "#FF6B35" },
  { day: "Съб", label: "Разходка / кардио", color: "#FFE66D" },
  { day: "Нед", label: "Почивка", color: "#2d2d2d" },
];

const tips = [
  { icon: "💧", text: "Пий достатъчно вода" },
  { icon: "🪑", text: "Ставай на всеки час от бюрото" },
  { icon: "🐟", text: "Повече риба, ядки, зеленчуци (омега-3)" },
];

export default function App() {
  const [filter, setFilter] = useState("all");
  const [done, setDone] = useState({});
  const [flipped, setFlipped] = useState({});

  const filtered = filter === "all" ? exercises : exercises.filter((e) => e.category === filter);
  const toggleDone = (id) => setDone((p) => ({ ...p, [id]: !p[id] }));
  const toggleFlip = (id) => setFlipped((p) => ({ ...p, [id]: !p[id] }));
  const doneCount = Object.values(done).filter(Boolean).length;
  const progress = Math.round((doneCount / exercises.length) * 100);

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f", fontFamily: "'Georgia', serif", padding: "0 0 60px 0", color: "#f0f0f0" }}>
      {/* HEADER */}
      <div style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)", borderBottom: "1px solid #2a2a2a", padding: "40px 24px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, #FF6B3520, transparent 70%)" }} />
        <div style={{ fontSize: 13, letterSpacing: 4, color: "#FF6B35", textTransform: "uppercase", marginBottom: 10 }}>Персонален треньор</div>
        <h1 style={{ fontSize: 32, fontWeight: "bold", margin: "0 0 8px", color: "#fff" }}>Домашен Тренинг</h1>
        <p style={{ color: "#888", fontSize: 15, margin: "0 0 28px" }}>Тонус · Кръвообращение · Без оборудване</p>
        <div style={{ maxWidth: 320, margin: "0 auto", background: "#1e1e1e", borderRadius: 20, height: 8, overflow: "hidden" }}>
          <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #FF6B35, #E63946)", borderRadius: 20, transition: "width 0.4s ease" }} />
        </div>
        <div style={{ color: "#666", fontSize: 13, marginTop: 8 }}>{doneCount} / {exercises.length} изпълнени — {progress}%</div>
      </div>

      <div style={{ maxWidth: 640, margin: "0 auto", padding: "0 16px" }}>
        {/* FILTER TABS */}
        <div style={{ display: "flex", gap: 8, margin: "28px 0 24px", background: "#1a1a1a", borderRadius: 12, padding: 4 }}>
          {[{ key: "all", label: "Всички" }, { key: "tonic", label: "💪 Тонус" }, { key: "circulation", label: "❤️ Кръвообращение" }].map((f) => (
            <button key={f.key} onClick={() => setFilter(f.key)} style={{ flex: 1, padding: "10px 8px", borderRadius: 9, border: "none", background: filter === f.key ? "#FF6B35" : "transparent", color: filter === f.key ? "#fff" : "#666", fontSize: 13, fontWeight: filter === f.key ? "bold" : "normal", cursor: "pointer", transition: "all 0.2s", fontFamily: "inherit" }}>
              {f.label}
            </button>
          ))}
        </div>

        {/* EXERCISE CARDS */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filtered.map((ex) => (
            <div key={ex.id} onClick={() => toggleFlip(ex.id)} style={{ background: done[ex.id] ? "#1a2a1a" : "#1a1a1a", border: `1px solid ${done[ex.id] ? "#2a4a2a" : "#2a2a2a"}`, borderLeft: `4px solid ${ex.color}`, borderRadius: 14, padding: "18px 20px", cursor: "pointer", transition: "all 0.2s", opacity: done[ex.id] ? 0.75 : 1 }}>
              {!flipped[ex.id] ? (
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ fontSize: 32 }}>{ex.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontWeight: "bold", fontSize: 17, color: done[ex.id] ? "#4CAF50" : "#fff", textDecoration: done[ex.id] ? "line-through" : "none" }}>{ex.name}</div>
                        <div style={{ fontSize: 12, color: "#666", marginTop: 3, letterSpacing: 0.5 }}>{ex.muscle}</div>
                      </div>
                      <div style={{ background: `${ex.color}22`, border: `1px solid ${ex.color}44`, borderRadius: 8, padding: "4px 10px", fontSize: 13, color: ex.color, fontWeight: "bold", whiteSpace: "nowrap" }}>{ex.sets}</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{ color: "#ccc", fontSize: 14, lineHeight: 1.6 }}>{ex.desc}</div>
                  <div style={{ color: "#555", fontSize: 12, marginTop: 10 }}>← Натисни за назад</div>
                </div>
              )}
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12 }}>
                <button onClick={(e) => { e.stopPropagation(); toggleDone(ex.id); }} style={{ background: done[ex.id] ? "#4CAF50" : "transparent", border: `1px solid ${done[ex.id] ? "#4CAF50" : "#444"}`, borderRadius: 8, padding: "6px 16px", color: done[ex.id] ? "#fff" : "#666", fontSize: 12, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" }}>
                  {done[ex.id] ? "✓ Изпълнено" : "Маркирай"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* SCHEDULE */}
        <div style={{ marginTop: 36 }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#555", textTransform: "uppercase", marginBottom: 16 }}>Седмичен план</div>
          <div style={{ display: "flex", gap: 6 }}>
            {schedule.map((s) => (
              <div key={s.day} style={{ flex: 1, background: "#1a1a1a", border: "1px solid #2a2a2a", borderTop: `3px solid ${s.color}`, borderRadius: 10, padding: "10px 4px", textAlign: "center" }}>
                <div style={{ fontWeight: "bold", fontSize: 13, color: "#fff", marginBottom: 6 }}>{s.day}</div>
                <div style={{ fontSize: 10, color: "#666", lineHeight: 1.4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* TIPS */}
        <div style={{ marginTop: 32 }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#555", textTransform: "uppercase", marginBottom: 14 }}>Съвети</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {tips.map((t, i) => (
              <div key={i} style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 10, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 20 }}>{t.icon}</span>
                <span style={{ color: "#aaa", fontSize: 14 }}>{t.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
