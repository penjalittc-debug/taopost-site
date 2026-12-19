'use client';
// Оглавление статьи A7 («В статье»): кнопки прокручивают к подзаголовку, как в макете.
export default function StoryToc({ items }: { items: string[] }) {
  return (
    <div id="storySections">
      {items.map((t, i) => (
        <button key={i} type="button" onClick={() => document.getElementById(`topic-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>{t}</button>
      ))}
    </div>
  );
}
