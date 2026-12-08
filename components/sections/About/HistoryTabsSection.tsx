import type { HistoryTabsData } from "@/type/section";

export default function HistoryTabsSection({
  data,
}: {
  data: HistoryTabsData;
}) {
  const cover =
    data.tabs.find((tab) => tab.id === data.defaultTab) ?? data.tabs[0];

  return (
    <section className="history-section bg-bg-alt section-space">
      <div className="section-container section-shell">
        <div className="history-header mb-6 border-b border-border pb-6 text-center">
          <div className="history-subtitle section-kicker mb-3 justify-center">
            <span className="history-subtitle-icon [color:var(--color-accent)] [opacity:0.5]" />
            {data.subtitle}
          </div>
          <h2 className="history-title [font-weight:800] [max-width:900px] [margin:0_auto] [color:var(--color-text)]">
            {data.title}
          </h2>
        </div>
        <div
          className={`history-content-wrapper grid items-stretch gap-4 ${cover ? "lg:grid-cols-[1.25fr_1fr]" : ""}`}
        >
          {cover && (
            <div className="history-img-wrapper aspect-[1.6] overflow-hidden rounded-lg lg:aspect-auto lg:min-h-72">
              <img
                src={cover.image}
                alt={cover.label}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <div className="history-timeline [flex:1] [display:flex] [flex-direction:column] [gap:32px] [justify-content:center]">
            {data.timeline.map((item) => (
              <div
                key={item.date}
                className="timeline-item [display:flex] [align-items:stretch] [gap:24px] max-[768px]:[gap:12px]"
              >
                <div className="timeline-date-box [position:relative] [width:130px] [background-color:var(--color-surface)] [color:var(--color-accent)] [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [padding:16px] [font-weight:700] [font-size:0.95rem] [line-height:1.4] [text-align:center] [box-shadow:0_4px_15px_rgba(0,0,0,0.03)] max-[768px]:[width:80px] max-[768px]:[padding:12px_8px] max-[768px]:[font-size:0.8rem]">
                  {item.date.split(" ").map((word: string, index: number) => (
                    <div key={`${word}-${index}`}>{word}</div>
                  ))}
                  <div className="timeline-triangle [position:absolute] [right:-8px] [top:50%] [transform:translateY(-50%)_rotate(45deg)] [width:16px] [height:16px] [background-color:var(--color-surface)] [z-index:2]" />
                </div>
                <div className="timeline-content-wrap [flex:1] [display:flex] [align-items:stretch] [background-color:var(--color-surface)] [box-shadow:0_4px_15px_rgba(0,0,0,0.03)]">
                  <div className="timeline-img-wrap [width:140px] [flex-shrink:0] max-[768px]:[width:80px]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="timeline-img [width:100%] [height:100%] [object-fit:cover]"
                    />
                  </div>
                  <div className="timeline-text [padding:24px] [display:flex] [flex-direction:column] [justify-content:center] max-[768px]:[padding:16px]">
                    <h4 className="timeline-title [font-size:1.2rem] [font-weight:700] [margin-bottom:8px] [color:var(--color-text)] max-[768px]:[font-size:1rem]">
                      {item.title}
                    </h4>
                    <p className="timeline-desc [font-size:0.95rem] [color:var(--color-text-light)] [line-height:1.6] [margin:0] max-[768px]:[font-size:0.8rem]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
