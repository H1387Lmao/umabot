(function() {
  // ----- helper classes -----
  class Skill {
    constructor(name, description, duration, statBonuses, maxStack, conditionFn, type, icon) {
      this.name = name || 'Unnamed skill';
      this.description = description || '';
      this.duration = duration || 0;
      this.statBonuses = statBonuses || [];
      this.maxStack = maxStack || 1;
      this.conditionFn = conditionFn;
      this.type = type || 'Normal';
      this.icon = icon || '';
    }
  }

  class UmaData {
    constructor(name, rarity, stats, skill = null) {
      this.name = name;
      this.rarity = rarity;
      this.stats = stats;
      this.skill = skill;
    }
  }

  // ----- data -----
  const DEF_STATS = [75, 75, 75, 75, 75];
  const PEERLESS_HEROINE = new Skill(
    'Peerless Heroine',
    'Almond Eye’s ultimate: surpass limits in the final stretch',
    0,
    [{ self: { spd: 120, stm: 200 } }],
    1,
    null,
    'Ult',
    'yellow_ult'
  );
  const MC_ULT = new Skill(
    'Silent Prayer · Cafe',
    'Manhattan Cafe restores stamina and boosts speed when boxed in',
    0,
    [{ self: { stm: 300, spd: 80 } }],
    1,
    null,
    'Ult',
    'yellow_ult'
  );

  const UMA_DB = [
    new UmaData("Haru Urara", "r", [75,47,62,115,52]),
    new UmaData("Matikane Tannhauser", "r", [79,91,82,88,85]),
    new UmaData("Agnes Tachyon", "r", [93,132,83,79,134]),
    new UmaData("Sakura Bakushin O", "r", DEF_STATS),
    new UmaData("King Halo", "r", [93,63,89,77,94]),
    new UmaData("Daiwa Scarlet", "sr", [84,77,79,95,90]),
    new UmaData("Gold Ship", "sr", [82,96,100,77,70]),
    new UmaData("Vodka", "sr", [96,61,105,75,88]),
    new UmaData("Silence Suzuka", "ssr", [101,84,77,100,88]),
    new UmaData("Kitasan Black", "ssr", [97,100,79,86,88]),
    new UmaData("Special Week", "ssr", [83,88,98,90,91]),
    new UmaData("Curren Chan", "ssr", [97,58,109,91,97]),
    new UmaData("Taiki Shuttle", "ssr", [93, 82, 102, 123, 98]),
    new UmaData("Daitaku Helios", "ssr", [100,89,97,87,77]),
    new UmaData("Still In Love", "ssr", [91,89,97,90,83]),
    new UmaData("Oguri Cap", "ssr", [101,66,106,84,93]),
    new UmaData("Tokai Teio", "ssr", [90,89,83,92,96]),
    new UmaData("Tm Opera O", "ssr", DEF_STATS),
    new UmaData("Air Groove", "ssr", DEF_STATS),
    new UmaData("Mejiro Mcqueen", "ssr", [71,111,71,103,94]),
    new UmaData("Loves Only You", "ssr", [88,82,103,80,97],
      new Skill("Our Love Language", "Loves Only You gains increased stats at the start", 0, [{ self: { spd:150, stm:350, gut:145 } }], 1, null, "Ult", "yellow_ult")
    ),
    new UmaData("Tamamo Cross", "ssr", [83,95,105,83,84],
      new Skill("Fast as Lightning!", "Tamamo Cross gains velocity at the start", 0, [{ self: { vel:20 } }], 1, null, "Ult", "yellow_ult")
    ),
    new UmaData("Sweep Tosho", "ssr", [101,85,110,65,89],
      new Skill("Victory belongs to me — Strelitzia! ☆", "If positioned toward the back until the start of the final corner, when there are 300m remaining, cast a magic spell to increase velocity continuously.", 0, [{ self: { vel:20 } }], 1, null, "Ult", "yellow_ult")
    ),
    new UmaData("Almond Eye", "ssr", [104,83,83,91,89], PEERLESS_HEROINE),
    new UmaData("Manhattan Cafe", "ssr", [83,98,94,86,89], MC_ULT),
    new UmaData("Aston Machan", "ssr", [99,73,97,98,83],
      new Skill("Silent Letter", "With less than 400 meters remaining, if you're in the front and someone is about to overtake you, your speed and acceleration will increase", 0, [{ self: { vel:50, accel:250 } }], 1, null, "Ult", "yellow_ult")
    )
  ];

  // ----- SITE DATA -----
  const SITE_DATA = {
    ticker: ["Uma Musume Derby Careers","Raise Your Uma","Race to Victory","Train Hard, Run Fast","Twinkle Series Champion","Fan Bot Project","Aim for the Top","Derby Season is Here"],
    hero: {
      eyebrow: "Umamusume Fan Project",
      title1: "Welcome To Uma Musume",
      title2: "Derby Careers!",
      subtitle: "Step into the starting gate. Train your Umamusume, fight in races, and step your way to the top of the world of Umamusume - all within Discord.",
      buttons: [
        { text: "✦ Invite to Server", href: "https://discord.com/oauth2/authorize?client_id=1456303797696594061&permissions=2251802434595953&integration_type=0&scope=bot+applications.commands", primary: true },
        { text: "Learn More", href: "#credits", primary: false }
      ]
    },
    features: {
      sectionLabel: "Core Gameplay",
      sectionTitle: "Features",
      sectionDesc: "Everything you need to become a legendary trainer.",
      items: [
        { icon: "🏇", title: "Careers", desc: "Train, Race, and Collect Skills, Fans For Your Uma, to be completed and race against other people", tag: "Progress" },
        { icon: "🎲", title: "Rolling", desc: "Collect umas to be played in Careers and Daily Races", tag: "Gacha" },
        { icon: "🎉", title: "Events", desc: "Participate in events to win goodies like Carats, Exp, Fans, and Badges", tag: "Limited" },
        { icon: "🏅", title: "Badges", desc: "Collect badges from Events and Awards", tag: "Achievement" },
        { icon: "🏛️", title: "Clubs", desc: "Create or Join clubs to participate in Club Races and Leaderboards", tag: "Social" },
        { icon: "🎵", title: "Music", desc: "Play the umamusume OST and songs all within discord!", tag: "Music"},
        { icon: "🪑", title: "Leaderboards", desc: "Gain fans and rank in the leardboards", tag: "Rank"}
      ]
    },
    characters: {
      sectionLabel: "Meet the Roster",
      sectionTitle: "The Umamusume",
      sectionDesc: "Each Umamusume has a unique story, stats, and ultimate skill. Who will you train?",
      items: UMA_DB.map(uma => {
        let emoji = "🐴";
        if (uma.rarity === "r") emoji = "🔥";
        else if (uma.rarity === "sr") emoji = "✨";
        else if (uma.rarity === "ssr") emoji = "🌟";
        let color = "rgba(67,67,67,0.15)";
        if (uma.rarity === "sr") color = "rgba(255,215,0,0.2)";
        if (uma.rarity === "ssr") color = "rgba(75,75,255,0.15)";
        const statLabels = ["SPD","STM","PWR","GUT","WIT"];
        const statsFormatted = uma.stats.map((val, idx) => `${statLabels[idx]} ${val}`);
        return {
          name: uma.name,
          title: uma.rarity.toUpperCase(),
          emoji: emoji,
          color: color,
          stats: statsFormatted,
          skill: uma.skill,
          highlight: uma.rarity === "ssr"
        };
      })
    },
    commands: {
      sectionLabel: "Bot Commands",
      sectionTitle: "Ready to Race",
      sectionDesc: "To use these commands, use the uma prefix",
      items: [
        { name: "uma start", desc: "To start your journey in becoming the world's greatest trainer!", badge: "info", badgeText: "Setup" },
        { name: "uma club", desc: "To find friends and other trainers to compete for the best Club / Member. Participate in Club races and more", badge: "social", badgeText: "Social" },
        { name: "uma comic", desc: "Send a randomly picked comic straight from uma musume", badge: "race", badgeText: "Fun" },
        { name: "uma code", desc: "Use codes to get certain rewards!", badge: "roll", badgeText: "Codes" }
      ]
    },
    news: {
      sectionLabel: "Latest Updates",
      sectionTitle: "Go this way!",
      items: [
        { emoji: "🎉", color: "linear-gradient(135deg, rgba(255,95,160,0.2), rgba(156,33,176,0.2))", date: "March 1, 2026", title: "Version 3.0 Now In Production!", excerpt: "Major update featuring New Umamusumes and Support Cards." },
        { emoji: "🌸", color: "linear-gradient(135deg, rgba(255,182,193,0.2), rgba(255,105,180,0.15))", date: "February 3, 2026", title: "UI V2 Released!", excerpt: "Transfering from Alpha Stage to the all new Beta Stage" },
        { emoji: "🏆", color: "linear-gradient(135deg, rgba(255,215,0,0.15), rgba(184,134,11,0.2))", date: "January 1, 2026", title: "Birth", excerpt: "Its the start of the year, and the start of the bot's incredible journey" }
      ]
    },
    about: {
      icon: "🐴",
      title: "Starting Gate",
      p1: "Umamusume Derby Careers is a fan-made Discord bot lovingly crafted for fans of Umamusume: Pretty Derby. It brings the thrill of training, racing, and competing to your Discord server.",
      p2: "Not affiliated with Cygames. This is a passion project built by 2 people, for the people. All character names and themes are inspired by the official franchise.",
      stats: [
        { num: Math.floor(UMA_DB.length/5)*5 + "+", label: "Umamusume" },
        { num: "Since", label:"January 1, 2026" },
        { num: "Love From", label: "Daiotaku Helios & Transcend"}
      ],
      ctaText: "✦ Add Now!"
    },
    credits: {
      sectionLabel: "Credits",
      sectionTitle: "Our team",
      items: [
        {name: "Daiotaku Helios", description: "Lead Developer"},
        {name: "Transcend", description: "Lead Designer"},
      ]
    },
    footer: {
      logo: "Uma<span>Bot</span>",
      tagline: "Fan Discord Bot · Not affiliated with Cygames",
      links: [
        { text: "Discord Server", href: "https://discord.gg/c5ZP6sgFZX" },
        { text: "Home", href: "#" }
      ],
      disclaimer: "Umamusume Derby Careers is an unofficial fan project and is not affiliated with, endorsed by, or connected to Cygames, Inc. or the Umamusume: Pretty Derby franchise. All trademarks belong to their respective owners."
    }
  };

  // ----- RENDER FUNCTIONS -----
  function renderTicker() {
    document.getElementById('ticker').innerHTML = [...SITE_DATA.ticker, ...SITE_DATA.ticker].map(t => `<span class="ticker-item">${t}</span>`).join('');
  }

  function renderSparkles() {
    const sparkles = document.getElementById('sparkles');
    for (let i = 0; i < 30; i++) {
      let s = document.createElement('div');
      s.className = 'sparkle';
      s.style.cssText = `left:${Math.random()*100}%; width:${Math.random()*4+3}px; height:${Math.random()*4+3}px; background:${['#FFD700','#FF9EC4','#B3E5FC','#FFD6E7','#ffffff'][Math.floor(Math.random()*5)]}; animation-duration:${Math.random()*12+8}s; animation-delay:${Math.random()*-12}s; border-radius:${Math.random()>0.5?'50%':'2px'};`;
      sparkles.appendChild(s);
    }
  }

  function renderShootingStars() {
    for (let i = 0; i < 5; i++) {
      let star = document.createElement('div');
      star.className = 'shooting-star';
      star.style.cssText = `top:${Math.random()*50}%; animation-duration:${Math.random()*4+3}s; animation-delay:${Math.random()*-8}s;`;
      document.querySelector('.hero').appendChild(star);
    }
  }

  function renderTrackLines() {
    const track = document.getElementById('trackLines');
    for (let i = 0; i < 12; i++) {
      let line = document.createElement('div');
      line.className = 'track-line';
      line.style.cssText = `left:${i*(100/12)}%; animation-delay:${i*0.25}s;`;
      track.appendChild(line);
    }
  }

  function renderHero() {
    document.getElementById('hero-eyebrow').textContent = SITE_DATA.hero.eyebrow;
    document.getElementById('hero-title1').textContent = SITE_DATA.hero.title1;
    document.getElementById('hero-title2').textContent = SITE_DATA.hero.title2;
    document.getElementById('hero-sub').textContent = SITE_DATA.hero.subtitle;
    document.getElementById('hero-buttons').innerHTML = SITE_DATA.hero.buttons.map(b => `<a href="${b.href}" class="${b.primary ? 'btn-primary' : 'btn-secondary'}">${b.text}</a>`).join('');
  }

  function renderFeatures() {
    document.getElementById('feat-label').textContent = SITE_DATA.features.sectionLabel;
    document.getElementById('feat-title').textContent = SITE_DATA.features.sectionTitle;
    document.getElementById('feat-desc').textContent = SITE_DATA.features.sectionDesc;
    document.getElementById('features-grid').innerHTML = SITE_DATA.features.items.map((item,i) => `<div class="feature-card reveal reveal-delay-${(i%4)+1}"><span class="feature-icon">${item.icon}</span><h3>${item.title}</h3><p>${item.desc}</p><span class="feature-tag">${item.tag}</span></div>`).join('');
  }
  const FALLBACK_IMAGE = "https://www.thoroughbreddailynews.com/wp-content/uploads/2022/12/orfevre_PRINT_Kelsey_Riley.jpg";
  
  function renderCharacters() {
    document.getElementById('char-label').textContent = SITE_DATA.characters.sectionLabel;
    document.getElementById('char-title').textContent = SITE_DATA.characters.sectionTitle;
    document.getElementById('char-desc').textContent = SITE_DATA.characters.sectionDesc;

    function toSlug(name) { return name.toLowerCase().replace(/[^a-z0-9]/g, ''); }

    const charsGrid = document.getElementById('characters-grid');
    let charsHtml = '';
    SITE_DATA.characters.items.forEach((char, i) => {
      const slug = toSlug(char.name);
      const imageUrl = `https://en-portal.g.kuroco-img.app/v=1749211819/files/user/character/${slug}/${slug}_list.png`
      const skillName = (char.skill && char.skill.name) ? char.skill.name : 'Ultimate Pass';
      const skillDesc = (char.skill && char.skill.description) ? char.skill.description : 'Gain insane velocity at the second half of the race, when in second place';
      const skillHtml = `<div class="char-skill" title="${skillDesc || ''}">⚡ ${skillName}</div>`;
      const umaRaw = UMA_DB.find(u => u.name === char.name);
      const rawStats = umaRaw ? umaRaw.stats : [75,75,75,75,75];
      const statLabels = ["SPD","STM","PWR","GUT","WIT"];
      let statsBars = '';
      statLabels.forEach((label, idx) => {
        const val = rawStats[idx];
        const percent = (val / 200) * 100;
        statsBars += `<div class="stat-row"><span class="stat-label">${label}</span><div class="stat-bar-bg"><div class="stat-bar-fill" style="width: ${percent}%;"></div></div><span class="stat-value">${val}</span></div>`;
      });
      const expandHtml = `<div class="char-expand hidden" data-character="${char.name}"><div class="expand-stats">${statsBars}</div><div class="expand-skill"><div class="skill-name">✨ ${skillName}</div><div class="skill-desc">${skillDesc}</div></div></div>`;
      charsHtml += `<div class="char-item" data-name="${char.name}"><div class="char-card reveal reveal-delay-${(i%4)+1}"><div data-img="${imageUrl}" class="char-img-bg" style="background-image: url('${imageUrl}'); background-size: cover; background-position: center;"></div><div class="char-color-overlay" style="background:${char.color}"></div><div class="char-info"><div class="char-name">${char.name}</div><div class="char-title">${char.title}</div><div class="char-stats">${char.stats.map(s => `<span class="stat-badge ${char.highlight?'gold':''}">${s}</span>`).join('')}</div>${skillHtml}</div></div>${expandHtml}</div>`;
    });
    charsGrid.innerHTML = charsHtml;
    charsGrid.querySelectorAll(".char-img-bg").forEach(div => {
      const img = new Image();
      img.onerror = () => div.style.backgroundImage = `url('${FALLBACK}')`;
      img.src = div.dataset.img;
    });

    // expand/collapse logic
    const charItems = document.querySelectorAll('.char-item');
    charItems.forEach(item => {
      const card = item.querySelector('.char-card');
      const expand = item.querySelector('.char-expand');
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        charItems.forEach(other => {
          if (other !== item) {
            other.querySelector('.char-expand')?.classList.add('hidden');
          }
        });
        expand.classList.toggle('hidden');
      });
    });
  }

  function renderCommands() {
    document.getElementById('cmd-label').textContent = SITE_DATA.commands.sectionLabel;
    document.getElementById('cmd-title').textContent = SITE_DATA.commands.sectionTitle;
    document.getElementById('cmd-desc').textContent = SITE_DATA.commands.sectionDesc;
    document.getElementById('commands-list').innerHTML = SITE_DATA.commands.items.map(item => `<div class="cmd-row"><span class="cmd-name">${item.name}</span><span class="cmd-desc">${item.desc}</span><span class="cmd-badge badge-${item.badge}">${item.badgeText}</span></div>`).join('');
  }

  function renderNews() {
    document.getElementById('news-label').textContent = SITE_DATA.news.sectionLabel;
    document.getElementById('news-title').textContent = SITE_DATA.news.sectionTitle;
    document.getElementById('news-grid').innerHTML = SITE_DATA.news.items.map((item,i) => `<div class="news-card reveal reveal-delay-${i+1}"><div class="news-card-top" style="background:${item.color}">${item.emoji}</div><div class="news-card-body"><div class="news-date">${item.date}</div><div class="news-title">${item.title}</div><div class="news-excerpt">${item.excerpt}</div></div></div>`).join('');
  }

  function renderAbout() {
    document.getElementById('about-title').textContent = SITE_DATA.about.title;
    document.getElementById('about-p1').textContent = SITE_DATA.about.p1;
    document.getElementById('about-p2').textContent = SITE_DATA.about.p2;
    document.getElementById('about-stats').innerHTML = SITE_DATA.about.stats.map(s => `<div><div class="about-stat-num">${s.num}</div><div class="about-stat-label">${s.label}</div></div>`).join('');
    document.getElementById('about-cta').textContent = SITE_DATA.about.ctaText;
  }
  
  function renderCredits(){
    document.getElementById('credits-label').textContent = SITE_DATA.credits.sectionLabel;
    document.getElementById('credits-title').textContent = SITE_DATA.credits.sectionTitle;
    document.getElementById('credits-list').innerHTML = SITE_DATA.credits.items.map(item => `<div class="cmd-row"><span class="cmd-name">${item.name}</span><span class="cmd-desc">${item.description}</span></div>`).join('');
  }

  function renderFooter() {
    document.getElementById('footer-logo').innerHTML = SITE_DATA.footer.logo;
    document.getElementById('footer-tagline').textContent = SITE_DATA.footer.tagline;
    document.getElementById('footer-disclaimer').textContent = SITE_DATA.footer.disclaimer;
    document.getElementById('footer-links').innerHTML = SITE_DATA.footer.links.map(l => `<a href="${l.href}">${l.text}</a>`).join('');
  }

  function initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  // ----- Hamburger menu -----
  function initHamburger() {
    const hamburger = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    if (hamburger) {
      hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('show');
      });
      // close when clicking a link (optional)
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('show');
        });
      });
    }
  }

  // ----- Run all renders -----
  renderTicker();
  renderSparkles();
  renderShootingStars();
  renderTrackLines();
  renderHero();
  renderFeatures();
  renderCharacters();
  renderCommands();
  renderNews();
  renderAbout();
  renderFooter();
  renderCredits();
  initReveal();
  initHamburger();
  
})();
