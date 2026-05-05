const { useEffect, useMemo, useRef, useState } = React;

const asset = (name) => `assets/${name}`;
const isUsableImageSource = (src) => typeof src === "string" && src.trim().length > 0;
const twemoji = (code) => `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${code}.svg`;

const stickerIconMap = {
  grant: twemoji("1f393"),
  bus: twemoji("1f68c"),
  gpa: twemoji("1f4c9"),
  camera: twemoji("1f4f7"),
  flash: twemoji("26a1"),
  oops: twemoji("1f4a5"),
  "10k": twemoji("1f4c8"),
  smm: twemoji("1f4f1"),
  like: twemoji("1f44d"),
  retake: twemoji("1f501"),
  tilt: twemoji("1f635-200d-1f4ab"),
  tomorrow: twemoji("23f0"),
  vibe: twemoji("1f31f"),
  chetam: twemoji("1f4ac"),
  "low cortisol": twemoji("1f33f"),
  salary: twemoji("1f4b8"),
  office: twemoji("1f3e2"),
  "one week": twemoji("1f4c5"),
  sleep: twemoji("1f634"),
  slsc: twemoji("1f4da"),
  wanted: twemoji("1f3af"),
  code: twemoji("1f4bb"),
  finals: twemoji("1f4dd"),
  survival: twemoji("1f6e1"),
  shay: twemoji("1fad6"),
  founder: twemoji("1f451"),
  "акша": twemoji("1fa99"),
  oyu: twemoji("1f3aa"),
  volunteers: twemoji("1f91d"),
  yurt: twemoji("26fa")
};

const profile = {
  name: "Сатжон Мақсат Демарқұмұлы",
  location: "Almighty, Aurastan",
  email: "satzhonich.hahahahahahaah.@chetam.kz",
  phone: "+7 700 996 5464",
  objective:
    "челодой моловек с рвением сходить в кино, выполняя еще один сайд квест перед окончаниями файнлов, чтобы сохранять лоу кортизол энергию."
};

const education = [
  {
    title: "Bachelor of Science in Sh*wer Science (BSSS), МИМЭП",
    subtitle: "Август 2025 - present",
    bullets: [
      "Градуейчусь в 2029 (приходи на граду пж)",
      "Грант: 100%, степуха жок, акша жок, недормовский, локалб алматинец(гей)",
      "ГПА: скоро упадет"
    ],
    image: asset("bus-cap.jpg"),
    stickers: ["grant", "bus", "gpa"]
  }
];

const achievements = [
  {
    title: "(Не)фотограф KIMEP Voice",
    bullets: [
      "Снимал множество мероприятий мимэпа, включая Маргулана Сейсембая, AI Conference и другие кампусные легендарные ивенты.",
      "Нет своей камеры",
      "Чуть не сломал камеру Талгата"
    ],
    image: asset("stage.jpg"),
    stickers: ["camera", "flash", "oops"]
  },
  {
    title: "Лучший SMM Computer Science меня короче недооценили понда",
    bullets: [
      "Создавал контент для Computer Science, который набирал 10K лайков и 100K просмотров",
      "Доказал, что engagement может быть сильнее бюрократии.",
      "Работал в режиме: по настроению"
    ],
    image: asset("peace-selfie.jpg"),
    stickers: ["10k", "smm", "like"]
  },
  {
    title: "Academic Comeback",
    bullets: [
      "Принял стратегическое решение дропнуть физику",
      "Жоски тильт надо пересдавать",
      "Главный навык: завтра сделаю",
      "Ретейк короче"
    ],
    image: asset("facepaint.jpg"),
    stickers: ["retake", "tilt", "tomorrow"]
  },
  {
    title: "Просто вайбовый чел",
    bullets: [
      "Поддерживает стабильный вайба, без ответного -вайба",
      "Любимая фраза сет четам",
      "Эээ короче хз юноу"
    ],
    image: asset("shrek-duo.jpg"),
    stickers: ["vibe", "chetam", "low cortisol"]
  }
];

const workExperience = [
  {
    title: "SMM на заказ",
    subtitle: "1 неделя на госслужбе",
    bullets: [
      "Временно заменял Азата Маратулы.",
      "Отработал неделю и получил зарплату фул почти не работая"
    ],
    image: asset("polaroid.jpg"),
    stickers: ["salary", "office", "one week"]
  },
  {
    title: "Потенциальный тьютор SLSC",
    subtitle: "maybe someday",
    bullets: [
      "Планировал начать карьеру тьютора, но проспал собеседование в SLSC.",
      "Продемонстрировал высокий уровень хихихаха и низкий уровень ответственности от координатора Салтанат Раховы.",
      "Салтанат все равно меня хочет взять"
    ],
    image: asset("metro.jpg"),
    stickers: ["sleep", "slsc", "wanted"]
  },
  {
    title: "Айтищник в плену кыргызов",
    subtitle: "Current position / Survival mode",
    bullets: [
      "Сейчас работаю вместе с Исламом Кыргызом",
      "Почти вышел из проекта, потому что финалки хавают.",
      "Ээ лан я не уволился"
    ],
    image: asset("night.jpg"),
    stickers: ["code", "finals", "survival"]
  },
  {
    title: "Shay kz",
    subtitle: "Current side quest",
    bullets: [
      "По приколу залетел",
      "Основатель крутой на вайбе юноу",
      "Акша скоро будет"
    ],
    image: asset("mirror.jpg"),
    stickers: ["shay", "founder", "акша"]
  }
];

const volunteering = [
  {
    title: "Координатор волонтеров, Оюшка фест у Ажар которая дизайнерка купола юрты или там кто",
    bullets: [
      "Координировал волонтеров на OYU Fest",
      "бляяя, сори, забыл тебе скинуть параграфы с историями"
    ],
    image: asset("oyu-night.jpg"),
    stickers: ["oyu", "volunteers", "yurt"]
  }
];

const skills = [
  "Русский — бонжур mode",
  "қазақша — қазақ mode",
  "English — advanced academic yapper mode",
  "Остальное лень писать"
];

const movieReasons = [
  "Фильм все хвалят",
  "Майкл Джексон мой кумир и наверное твой тоже",
  "Он черный",
  "Хочу джай с тобой",
  "здесь надо вставить мемы че угодно короче"
];

const michaelVisuals = [
  "https://upload.wikimedia.org/wikipedia/commons/3/31/Michael_Jackson1_1988.jpg"
];

const whyMe = [
  {
    title: "Мы оба немного niche люди.",
    text:
      "Поэтому с тобой я могу говорить не просто awkward small talk, а реально о чем-то интересном. Вайб фильма, жизнь или просто моменты уровня: \"хз, но это было красиво\" — всё это будет нормально и естественно."
  },
  {
    title: "Я не буду с romantic.",
    text:
      "Сорян, мы уже говорили об этом, поэтому я не буду снова и снова поднимать эту тему. Просто знай: мои чувства к тебе pure. Без pressure, без странных ожиданий, без awkward romantic attack. Я просто хочу, чтобы тебе со мной было спокойно, тепло и comfortable."
  },
  {
    title: "Я реально постараюсь быть хорошим gentleman.",
    text:
      "Я не буду звать тебя в кино и создавать какой-то странный юноу ауру. Открыть дверь, выбрать нормальные места, взять покушац, смотреть на твое настроение и всё будет норм. Я не буду \"too much\", но care точно будет."
  }
];

const finalText = [
  "И еще… ты же скоро градуейтнешься.",
  "И я lowkey не хочу потом сидеть и думать: \"блин, надо было хотя бы попробовать провести с ней больше времени.\" Поэтому я просто хочу, пока есть возможность, сходить с тобой в кино, нормально провести вечер, maybe чаще гулять, разговаривать, смеяться с каких-то тупых штук и оставить какие-то хорошие моменты.",
  "Без pressure, без awkward drama, без ожидания, что ты должна как-то \"правильно\" реагировать.",
  "Просто because I really enjoy being with you, и мне реально хочется провести с тобой чуть больше времени, пока ты еще рядом — даже если это сложно при нынешних обстоятельствах. :("
];

const internetLegends = [
  {
    name: "Michael Jackson",
    flag: "🇺🇸",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Michael_Jackson_1984.jpg",
    phrase: "Satzhan got that smooth low-cortisol moonwalk energy. Certified good-vibe cinema companion.",
    note: "King of Pop approved / main character walk"
  },
  {
    name: "Darkhan Juzz",
    flag: "🇬🇧",
    image: "https://adyrna.kz/content/uploads/2023/02/photo_422829.jpeg",
    phrase: "Сатжанның вайбы жылы, жүрегі таза, әңгімесі шекер сияқты. Қасында отырсаң, қала да жұмсақ естіледі.",
    note: "indie Алматы режимі / жылы вайб"
  },
  {
    name: "Aisultan Seitov",
    flag: "🎬",
    image: "https://res.cloudinary.com/nakamatv/video/upload/AILSULTAN_QASH.jpg",
    phrase: "Кадр вижу так: Сатжан заходит спокойно, и вся сцена сразу становится дороже.",
    note: "режиссерский взгляд"
  },
  {
    name: "Абылай хан",
    flag: "🇬🇧",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/2000_Stamp_of_Kazakhstan_-_Abylai_Khan.jpg/500px-2000_Stamp_of_Kazakhstan_-_Abylai_Khan.jpg",
    phrase: "Бұл жігіттің рухы биік, сөзі жұмсақ, ниеті ақ. Quest қабылдауға лайық.",
    note: "ханский seal of approval"
  },
  {
    name: "Маргулан Сейсембай",
    flag: "🇬🇧",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Margulan%20seisembayev.jpg",
    phrase: "Сатжан деген актив: юморы бар, вайбы бар, downside төмен, upside киноға дейін өседі.",
    note: "KIMEP Voice cameo unlocked"
  }
];

const skillBadges = ["🇬🇧", "🇬🇧", "🇺🇸", "🏳️"];

function VisualPlaceholder({ label }) {
  return (
    <div className="visual-placeholder" aria-label={`${label} visual`} role="img">
      <span>{label}</span>
    </div>
  );
}

function SafeImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  const canRender = isUsableImageSource(src) && !failed;

  if (!canRender) {
    return <VisualPlaceholder label="image unavailable" />;
  }

  return <img src={src} alt={alt || ""} onError={() => setFailed(true)} />;
}

function BulletList({ bullets }) {
  return (
    <ul className="space-y-2.5 text-sm leading-relaxed text-white/83 md:text-base">
      {bullets.map((bullet) => (
        <li key={bullet} className="flex gap-3">
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#ffe14f] shadow-[0_0_18px_rgba(255,225,79,0.85)]" />
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  );
}

function StickerPile({ stickers = [] }) {
  if (!stickers.length) return null;

  return (
    <div className="sticker-pile" aria-hidden="true">
      {stickers.slice(0, 3).map((sticker, index) => (
        <span key={`${sticker}-${index}`} className={`object-sticker sticker-${index + 1}`}>
          {stickerIconMap[sticker] && <img src={stickerIconMap[sticker]} alt="" />}
          {sticker}
        </span>
      ))}
    </div>
  );
}

function TopBar({ active, total, goTo }) {
  const progress = Math.round((active / (total - 1)) * 100);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#120a20]/78 px-4 py-3 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-6xl items-center gap-3">
        <button
          type="button"
          onClick={() => goTo(0)}
          className="font-display text-xs font-black uppercase tracking-[0.2em] text-[#ffe14f] md:text-sm"
        >
          CV Quest
        </button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/12">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#ffe14f] via-[#ff4aa2] to-[#1788ff] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="w-12 text-right text-xs font-black text-white/80">{progress}%</span>
      </div>
    </header>
  );
}

function SlideShell({ eyebrow, title, children }) {
  return (
    <div className="slide-inner">
      {(eyebrow || title) && (
        <div className="mb-4 md:mb-6">
          {eyebrow && <p className="mb-2 text-xs font-black uppercase tracking-[0.22em] text-[#ff4aa2]">{eyebrow}</p>}
          {title && <h2 className="font-display card-title max-w-5xl text-3xl font-black leading-tight text-white md:text-5xl">{title}</h2>}
        </div>
      )}
      {children}
    </div>
  );
}

function CardDeck({ items, label }) {
  const [active, setActive] = useState(0);
  const item = items[active];

  return (
    <div className="glass grid gap-4 rounded-[2rem] p-4 md:grid-cols-[0.9fr_1.1fr] md:p-6">
      <div className="photo-box h-64 rounded-[1.5rem] md:h-[24rem]">
        <SafeImage src={item.image} alt={item.title} />
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#ffe14f] px-3 py-1 text-xs font-black text-[#120a20]">
          {label} / {active + 1}
        </span>
        <StickerPile stickers={item.stickers} />
      </div>
      <div className="flex min-w-0 flex-col justify-between gap-5">
        <div>
          {item.subtitle && <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-[#ff4aa2]">{item.subtitle}</p>}
          <h3 className="card-title mb-4 font-display text-2xl font-black leading-tight text-white md:text-4xl">{item.title}</h3>
          <BulletList bullets={item.bullets} />
        </div>
        <div className="flex items-center justify-between gap-3">
          <button className="rounded-full border border-white/18 px-4 py-2 text-sm font-black text-white" type="button" onClick={() => setActive((active - 1 + items.length) % items.length)}>
            prev
          </button>
          <div className="flex gap-1.5">
            {items.map((entry, index) => (
              <button
                key={entry.title}
                type="button"
                aria-label={`Open ${entry.title}`}
                onClick={() => setActive(index)}
                className={`h-2 rounded-full transition-all ${active === index ? "w-8 bg-[#ffe14f]" : "w-2 bg-white/25"}`}
              />
            ))}
          </div>
          <button className="rounded-full border border-white/18 px-4 py-2 text-sm font-black text-white" type="button" onClick={() => setActive((active + 1) % items.length)}>
            next
          </button>
        </div>
      </div>
    </div>
  );
}

function StartSlide({ goNext }) {
  return (
    <SlideShell>
      <div className="start-layout grid gap-5 md:grid-cols-[1.05fr_0.95fr] md:items-center">
        <div className="glass start-card rounded-[2.4rem] p-5 md:p-8">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-[#ff4aa2]">cinema companion application</p>
          <h1 className="hero-title font-display card-title font-black leading-[0.96] text-white">
            {profile.name}
          </h1>
          <p className="mt-5 text-lg font-black leading-relaxed md:text-xl">
            applied for cinema side quest.
          </p>
          <div className="mt-5 grid gap-2 text-sm font-bold text-white/68">
            <span>{profile.location}</span>
            <span>{profile.email}</span>
            <span>{profile.phone}</span>
          </div>
          <button
            type="button"
            onClick={goNext}
            className="start-button mt-7 rounded-full bg-[#ffe14f] px-6 py-3 text-sm font-black uppercase tracking-[0.12em] text-[#120a20] shadow-[0_12px_40px_rgba(255,225,79,0.28)]"
          >
            Open CV Quest
          </button>
        </div>
        <div className="hero-photo h-[28rem] rounded-[2.4rem] md:h-[34rem]">
          <SafeImage src={asset("rose-napkin.jpg")} alt="Сатжон с розочкой" />
          <StickerPile stickers={["vibe", "low cortisol", "chetam"]} />
        </div>
      </div>
    </SlideShell>
  );
}

function ObjectiveSlide() {
  return (
    <SlideShell eyebrow="quest begins" title="Objective">
      <div className="glass rounded-[2.2rem] p-5 md:p-8">
        <p className="max-w-5xl text-2xl font-black leading-tight text-white md:text-5xl">
          {profile.objective}
        </p>
      </div>
    </SlideShell>
  );
}

function EducationSlide() {
  const item = education[0];
  return (
    <SlideShell eyebrow="application file / education" title="Education">
      <div className="grid gap-5 md:grid-cols-[0.96fr_1.04fr]">
        <div className="glass rounded-[2rem] p-5 md:p-7">
          <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-[#ff4aa2]">{item.subtitle}</p>
          <h3 className="card-title mb-5 font-display text-2xl font-black text-white md:text-4xl">{item.title}</h3>
          <BulletList bullets={item.bullets} />
        </div>
        <div className="photo-box h-72 rounded-[2rem] md:h-[24rem]">
          <SafeImage src={item.image} alt="Education visual" />
        </div>
      </div>
    </SlideShell>
  );
}

function SkillsSlide() {
  return (
    <SlideShell eyebrow="skill flags" title="Skills">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((skill, index) => (
          <div key={skill} className="glass skill-card min-h-44 rounded-[1.6rem] p-5">
            <span className="skill-flag">{skillBadges[index]}</span>
            <span className="mb-8 block text-xs font-black text-[#ff4aa2]">0{index + 1}</span>
            <p className="card-title text-xl font-black leading-tight text-white">{skill}</p>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

function MovieSlide() {
  return (
    <SlideShell eyebrow="movie section / Michael mode" title="Michael Jackson Cinema Case">
      <div className="movie-stage">
        <div className="mj-hero">
          <div className="mj-main-photo">
            <SafeImage src={michaelVisuals[0]} alt="Michael Jackson performing" />
            <span className="mj-spark spark-one">hee</span>
            <span className="mj-spark spark-two">moonwalk</span>
          </div>
          <div className="mj-copy">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#ff4aa2]">cinema argument / pop king evidence</p>
            <h3 className="mt-2 font-display text-3xl font-black leading-none text-[#17202a] md:text-5xl">Michael says: go cinema</h3>
            <p className="mt-2 text-xs font-black uppercase tracking-[0.14em] text-[#17202a]/62">Почему фильм про Майкла Джексона/ Махамбет Жақсылықұлы</p>
            <div className="mt-5">
              <BulletList bullets={movieReasons} />
            </div>
          </div>
        </div>
        <div className="legend-strip">
          {internetLegends.map((legend) => (
            <article key={legend.name + legend.flag} className="legend-card min-w-[13.5rem] overflow-hidden rounded-[1.7rem]">
              <div className="photo-box h-24">
                <SafeImage src={legend.image} alt={legend.name} />
              </div>
              <div className="p-2.5">
                <span className="legend-flag">{legend.flag}</span>
                <h3 className="mt-1 font-display text-base font-black text-white">{legend.name}</h3>
                <p className="legend-phrase mt-1.5 text-xs font-bold leading-relaxed text-white/82">{legend.phrase}</p>
                <p className="mt-1.5 text-[0.58rem] font-black uppercase tracking-[0.1em] text-[#ff4aa2]">{legend.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

function WhyMeSlide() {
  return (
    <SlideShell eyebrow="Неге мен" title="Неге мен?">
      <div className="grid gap-4 lg:grid-cols-3">
        {whyMe.map((item, index) => (
          <article key={item.title} className="glass rounded-[2rem] p-5 md:p-6">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-[#ffe14f]">card {index + 1}</span>
            <h3 className="card-title mt-4 font-display text-xl font-black text-white md:text-2xl">{item.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/74 md:text-base">{item.text}</p>
          </article>
        ))}
      </div>
    </SlideShell>
  );
}

function FinalSlide() {
  const [password, setPassword] = useState("");
  const [clickedHeart, setClickedHeart] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const unlocked = password.trim().toLowerCase() === "каматай";
  const moveNoButton = () => {
    setNoPosition({
      x: Math.round((Math.random() * 150 - 75) * 10) / 10,
      y: Math.round((Math.random() * 110 - 55) * 10) / 10
    });
  };

  return (
    <SlideShell eyebrow="КОНЕЦ / locked reward" title="Final Heart Unlock">
      <div className="final-grid">
        <div className={`final-photo-frame transition duration-500 ${unlocked ? "opacity-100 blur-0" : "opacity-50 blur-md"}`}>
          {unlocked ? <SafeImage src={asset("her.jpg")} alt="Final soft photo" /> : <VisualPlaceholder label="locked" />}
          {unlocked && (
            <>
              <span className="kiss-mark" role="img" aria-label="kiss">💋</span>
              <span className="photo-tape tape-one" />
              <span className="photo-tape tape-two" />
            </>
          )}
        </div>
        <div className="glass final-lock-panel relative flex min-h-[28rem] flex-col items-center justify-center rounded-[2rem] p-6 text-center">
          {!unlocked && (
            <div className={`cat-hint ${clickedHeart ? "cat-hint-visible" : ""}`}>
              <div className="cat-body">
                <div className="cat-ear cat-ear-left" />
                <div className="cat-ear cat-ear-right" />
                <div className="cat-face">
                  <span className="cat-eye" />
                  <span className="cat-eye" />
                  <span className="cat-nose" />
                  <span className="cat-whisker cat-whisker-left" />
                  <span className="cat-whisker cat-whisker-right" />
                </div>
                <span className="cat-paw" />
              </div>
              <div className="cat-bubble">мяу. пароль: каматай</div>
            </div>
          )}
          <p className="text-sm font-black uppercase tracking-[0.2em] text-white/58">Final reward locked</p>
          <button className="heart-button my-7 transition hover:scale-105" onClick={() => setClickedHeart(true)} type="button">
            <span className={`chain chain-one ${unlocked ? "chain-broken" : ""}`} aria-hidden="true" />
            <span className={`chain chain-two ${unlocked ? "chain-broken" : ""}`} aria-hidden="true" />
            <span className={`heart-shape block ${unlocked ? "heart-open" : ""}`} aria-hidden="true" />
            {!unlocked && <span className="lock-badge">locked</span>}
          </button>
          {(clickedHeart || unlocked) && (
            <input
              className="w-full max-w-xs rounded-full border border-white/18 bg-white/10 px-4 py-3 text-center text-sm font-black text-white outline-none placeholder:text-white/35 focus:border-[#ffe14f]"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="enter password"
              type="text"
              autoFocus
            />
          )}
          <p className="mt-4 font-display text-2xl font-black text-white">Progress: {unlocked ? "100%" : "99%"}</p>
          <p className="mt-1 text-sm text-white/60">{unlocked ? "Unlocked" : "click heart for password hint"}</p>
          {unlocked && letterOpen && (
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                className="rounded-full bg-[#ffe14f] px-5 py-3 text-sm font-black text-[#120a20]"
                href="mailto:satzhan.sagat@kimep.kz?subject=Quest%20accepted&body=%D0%AF%20%D1%81%D0%BE%D0%B3%D0%BB%D0%B0%D1%81%D0%BD%D0%B0%2C%20go%20cinema%20quest"
              >
                Accept Quest
              </a>
              <button
                className="rounded-full border border-white/20 px-5 py-3 text-sm font-black text-white transition-transform"
                style={{ transform: `translate(${noPosition.x}px, ${noPosition.y}px)` }}
                onMouseEnter={moveNoButton}
                onFocus={moveNoButton}
                onClick={moveNoButton}
                type="button"
              >
                No / не го
              </button>
            </div>
          )}
        </div>
        <div className={`letter-shell transition duration-500 ${unlocked ? "letter-unlocked" : "letter-locked"} ${letterOpen ? "letter-opened" : ""}`}>
          {unlocked ? (
            letterOpen ? (
              <div className="paper-letter">
                <h3 className="font-display text-3xl font-black text-[#17202a]">КОНЕЦ:</h3>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#17202a]/82 md:text-base">
                  {finalText.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </div>
            ) : (
              <button className="envelope envelope-ready" type="button" onClick={() => setLetterOpen(true)}>
                <span className="envelope-flap" />
                <span className="envelope-body" />
                <span className="envelope-label">open letter</span>
              </button>
            )
          ) : (
            <div className="secret-seal">
              <span className="seal-ring" />
              <p className="font-display text-2xl font-black text-white">secret message</p>
              <p className="mt-2 text-sm font-bold text-white/58">unlock with password</p>
            </div>
          )}
        </div>
      </div>
    </SlideShell>
  );
}

function App() {
  const [active, setActive] = useState(0);
  const lockRef = useRef(false);
  const touchStart = useRef(null);

  const screens = useMemo(() => [
    { key: "start", label: "Start", render: (goTo) => <StartSlide goNext={() => goTo(1)} /> },
    { key: "objective", label: "Obj", render: () => <ObjectiveSlide /> },
    { key: "education", label: "Edu", render: () => <EducationSlide /> },
    { key: "achievements", label: "Ach", render: () => <SlideShell eyebrow="swipe inside / achievements" title="Achievements"><CardDeck items={achievements} label="achievement" /></SlideShell> },
    { key: "work", label: "Work", render: () => <SlideShell eyebrow="timeline-ish / work experience" title="Work Experience"><CardDeck items={workExperience} label="work" /></SlideShell> },
    { key: "volunteering", label: "Event", render: () => <SlideShell eyebrow="one card / no new stories" title="Event Organisation and Volunteering"><CardDeck items={volunteering} label="event" /></SlideShell> },
    { key: "skills", label: "Skills", render: () => <SkillsSlide /> },
    { key: "movie", label: "Movie", render: () => <MovieSlide /> },
    { key: "why", label: "Why", render: () => <WhyMeSlide /> },
    { key: "final", label: "Heart", render: () => <FinalSlide /> }
  ], []);

  const goTo = (index) => {
    setActive(Math.max(0, Math.min(screens.length - 1, index)));
  };

  const step = (direction) => {
    if (lockRef.current) return;
    lockRef.current = true;
    goTo(active + direction);
    window.setTimeout(() => {
      lockRef.current = false;
    }, 780);
  };

  useEffect(() => {
    const onWheel = (event) => {
      if (Math.abs(event.deltaY) < 18) return;
      const scrollBox = event.target.closest(".slide-inner");
      if (scrollBox && scrollBox.scrollHeight > scrollBox.clientHeight) {
        const movingDown = event.deltaY > 0;
        const canScrollDown = scrollBox.scrollTop + scrollBox.clientHeight < scrollBox.scrollHeight - 2;
        const canScrollUp = scrollBox.scrollTop > 2;
        if ((movingDown && canScrollDown) || (!movingDown && canScrollUp)) return;
      }
      event.preventDefault();
      step(event.deltaY > 0 ? 1 : -1);
    };

    const onKey = (event) => {
      if (["ArrowDown", "ArrowRight", "PageDown"].includes(event.key)) step(1);
      if (["ArrowUp", "ArrowLeft", "PageUp"].includes(event.key)) step(-1);
    };

    const onTouchStart = (event) => {
      touchStart.current = event.touches[0].clientY;
    };

    const onTouchEnd = (event) => {
      if (touchStart.current == null) return;
      const diff = touchStart.current - event.changedTouches[0].clientY;
      if (Math.abs(diff) > 42) step(diff > 0 ? 1 : -1);
      touchStart.current = null;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [active, screens.length]);

  return (
    <div className="wrapped-app">
      <div className="grain" />
      <div className="scan-grid" />
      <div className="yurt-scene" aria-hidden="true">
        <span className="yurt-dome" />
        <span className="yurt-door" />
        <span className="yurt-line line-one" />
        <span className="yurt-line line-two" />
        <span className="yurt-line line-three" />
      </div>
      <div className="oyu-field" aria-hidden="true">
        <span className="oyu oyu-one" />
        <span className="oyu oyu-two" />
        <span className="oyu oyu-three" />
        <span className="oyu oyu-four" />
      </div>
      <TopBar active={active} total={screens.length} goTo={goTo} />
      <main className="wrapped-stage">
        {screens.map((screen, index) => {
          const delta = index - active;
          const visible = Math.abs(delta) <= 1;
          const transform = `translate3d(${delta * 104}%, ${Math.abs(delta) ? 2 : 0}rem, 0) rotate(${delta * -4}deg) scale(${delta === 0 ? 1 : 0.9})`;
          return (
            <section
              key={screen.key}
              className="wrapped-slide"
              style={{
                transform,
                opacity: visible ? (delta === 0 ? 1 : 0.28) : 0,
                filter: delta === 0 ? "blur(0)" : "blur(8px)",
                pointerEvents: delta === 0 ? "auto" : "none"
              }}
            >
              {screen.render(goTo)}
            </section>
          );
        })}
      </main>
      <div className="deck-dots fixed bottom-3 left-1/2 z-50 flex max-w-[94vw] -translate-x-1/2 gap-2 overflow-x-auto rounded-full border border-white/12 bg-[#120a20]/78 p-2 backdrop-blur-2xl">
        {screens.map((screen, index) => (
          <button
            key={screen.key}
            type="button"
            onClick={() => goTo(index)}
            className={`rounded-full px-3 py-2 text-[0.68rem] font-black uppercase transition ${
              active === index ? "bg-[#ffe14f] text-[#120a20]" : "bg-white/8 text-white/70"
            }`}
          >
            {screen.label}
          </button>
        ))}
      </div>
      <div className="pointer-events-none fixed right-4 top-20 z-30 hidden text-right text-xs font-black uppercase tracking-[0.18em] text-white/40 md:block">
        wheel / arrows / swipe
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
