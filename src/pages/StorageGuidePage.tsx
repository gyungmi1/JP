const assetPath = `${import.meta.env.BASE_URL}assets/`;

const guideSections = [
  {
    number: "1",
    title: "세척 방법",
    subtitle: "먹기 직전에, 흐르는 물에 가볍게",
    tips: [
      "블루베리는 먹기 직전에 씻어 주세요.",
      "흐르는 물에 가볍게 헹구고 오래 담가두지 않아요.",
      "체에 받쳐 물기를 빼고 부드럽게 닦아 주세요.",
      "세척 후에는 물기가 남지 않도록 해 주세요.",
    ],
    steps: [
      { image: "910d6.png", title: "가볍게 헹구기", description: "흐르는 물에 10~20초 정도 씻어요" },
      { image: "4ce1a.png", title: "체에 받치기", description: "알이 상하지 않도록 살살 물기를 빼요" },
      { image: "a6e2a.png", title: "물기 닦기", description: "키친타월로 톡톡 눌러 닦아요" },
    ],
  },
  {
    number: "2",
    title: "냉동 보관",
    subtitle: "무른 알은 빼고, 물기는 완전히, 한 알씩",
    tips: [
      "무르거나 상처 난 열매는 골라내 주세요.",
      "씻지 않은 상태로 보관해야 서로 달라붙지 않아요.",
      "쟁반에 한 알씩 펼쳐 얼린 다음 소분해 주세요.",
      "밀폐 용기에 담아 냉동실에 보관해 주세요.",
    ],
    steps: [
      { image: "3be31.png", title: "무른 알 골라내기", description: "무른 과실은 먼저 골라내요" },
      { image: "1b7e5.png", title: "한 알씩 급속 냉동", description: "겹치지 않게 펼쳐 얼려 주세요" },
      { image: "7717a.png", title: "소분 후 밀봉", description: "먹을 만큼 나눠 밀폐 보관해요" },
    ],
  },
  {
    number: "3",
    title: "먹는 방법",
    subtitle: "그대로도, 곁들여도, 갈아서도 맛있어요",
    tips: [
      "그대로 먹으면 블루베리 본연의 맛을 즐길 수 있어요.",
      "요거트나 시리얼에 곁들여 간편하게 즐겨 보세요.",
      "우유나 요거트와 함께 갈면 산뜻한 스무디가 돼요.",
      "냉동 블루베리는 살짝 녹여 드시면 좋아요.",
    ],
    steps: [
      { image: "a6e3a.png", title: "그대로 한 줌", description: "신선한 맛 그대로 간식으로" },
      { image: "79270.png", title: "요거트 토핑", description: "요거트와 함께 곁들여요" },
      { image: "115db.png", title: "블루베리 스무디", description: "냉동 블루베리를 갈아 마셔요" },
    ],
  },
];

export default function StorageGuidePage() {
  return (
    <div className="storage-tips-page">
      <header className="storage-tips-heading content">
        <h1>보관·섭취 팁</h1>
        <p>신선한 블루베리를 끝까지 맛있게 즐기는 방법</p>
        <span aria-hidden="true" />
      </header>

      {guideSections.map((section, index) => (
        <section
          className={`storage-tips-section ${index % 2 === 0 ? "is-muted" : ""}`}
          key={section.number}
          aria-labelledby={`storage-tips-title-${section.number}`}
        >
          <div className="storage-tips-inner content">
            <div className="storage-tips-copy">
              <h2 id={`storage-tips-title-${section.number}`}>
                <span>{section.number}</span>
                {section.title}
              </h2>
              <h3>{section.subtitle}</h3>
              <ul>
                {section.tips.map((tip) => <li key={tip}>{tip}</li>)}
              </ul>
            </div>
            <div className="storage-step-grid">
              {section.steps.map((step, stepIndex) => (
                <article className="storage-step-card" key={step.title}>
                  <div className="storage-step-image">
                    <img src={`${assetPath}${step.image}`} alt={step.title} />
                  </div>
                  <p className="storage-step-label">STEP {stepIndex + 1}</p>
                  <h3>{step.title}</h3>
                  <p className="storage-step-description">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
