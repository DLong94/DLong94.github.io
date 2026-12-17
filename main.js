{
  // Official media only: YouTube trailers from the publishers, and store screenshots
  // and gameplay clips from each game's Google Play and Steam listings.
  const play = id => `https://play-lh.googleusercontent.com/${id}`;
  const shot = (id, w = 1280, h = 720) => `${play(id)}=w${w}-h${h}`;

  const projects = [
    {
      id: 'bluey',
      title: "Bluey's Quest for the Gold Pen",
      role: 'Lead Programmer',
      year: '2025 – 2026',
      accent: '#5fb4ff',
      tagline: 'A story-driven adventure written by Bluey creator Joe Brumm, built in Unity for mobile, Mac and console.',
      clip: 'https://play-games.googleusercontent.com/vp/mp4/1280x720/4Xd9XmqscZw.mp4',
      platforms: ['iOS', 'Android', 'macOS', 'PC (Steam)', 'PlayStation', 'Xbox', 'Nintendo Switch'],
      tools: ['Unity', 'C#'],
      summary: "I led programming from the first prototype through to launch, while the team grew from about six developers to about thirty. The game shipped on the App Store and Mac in December 2025, Google Play in January 2026, and PC and consoles on 28 May 2026.",
      did: [
        'Set the technical foundations and coding standards, and designed an architecture that could grow with the game',
        'Built the world map, the vehicle systems (gliding, flying and skating) and the player save system',
        'Worked with designers and artists to turn gameplay ideas into working systems',
        'Cut memory use and tightened asset usage for mobile and macOS',
        'Mentored programmers, ran code reviews and kept code quality high as the team scaled'
      ],
      videos: [
        { id: 'oKU8x4jIFO8', label: 'Official launch trailer' },
        { id: 'GDHtCJj9PLw', label: 'Announcement trailer' },
        { id: 'u55MVAig8WI', label: 'Console and PC release date trailer' }
      ],
      shots: [
        'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4127530/35f7180880f2d99401b7d9530b6e594667d2bbb0/ss_35f7180880f2d99401b7d9530b6e594667d2bbb0.1920x1080.jpg',
        shot('vICo-6vtDZhEQ7vG6qQVHXa-wdrPVeRbYs5kj-TxsJCtmZ5NxvFYEdSAenTICHygGabDqaTSpDeLu3F4r1tPxQ'),
        shot('aNq8uS5C9qY4kmRrjDot1rGyYsVRFs9OX7aUVuW1MWDgZ_Wtn8ppdg92hMYlBC7wX-_xTvsQEN80odoh66kSJQ'),
        shot('3y_koeIhvG87xb0NQcm0oFY5WwJXQAntaejbmpmaGpeLl44EgsCtMD28fCvMulEiuGhcvZ3Se43k2z1nY4baDg'),
        shot('NQVEv44WwypdhH_nmA9xNNFCMaQeI2t3JHAQWWHJ2pWyjwZX0-yMYc0mvZ--S1XTRkwuBd2of_DhNpPKYBnTrg'),
        shot('dB-IpH0f1oZJv5fJmkZd4tf6a__bFtxexllk4t6ELvHHHC6Xv5Ii3kKiBwnwRWQ3KKHsw9_2cQoARbNoOVNk6Q'),
        shot('9unrqQZ3i9PfNp_HgVtvMAnAzZFwqykES-7ZUK3r0AagrM2bW30kMhnxRQX-1AgW13MIQo4AUeAFd8xkVPKMKSU')
      ],
      links: [
        { label: 'Steam', href: 'https://store.steampowered.com/app/4127530/Blueys_Quest_For_The_Gold_Pen/' },
        { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.halfbrick.bluey' }
      ]
    },
    {
      id: 'fruit-ninja-classic',
      title: 'Fruit Ninja Classic and Classic+',
      role: 'Programmer',
      year: 'Ongoing updates',
      accent: '#ffcf3f',
      tagline: 'The original fruit-slicing game, kept fresh on Google Play, the App Store and Apple Arcade.',
      clip: 'https://play-games.googleusercontent.com/vp/mp4/1280x720/Soid8Uh-qFk.mp4',
      platforms: ['Apple Arcade', 'iOS', 'Android'],
      tools: ['Unity', 'C#', 'PlayFab'],
      summary: 'I worked on ongoing development and platform updates for the classic game, including its Apple Arcade edition, Classic+.',
      did: [
        'Integrated PlayFab cloud saves so player progress carries across devices',
        'Helped migrate legacy player data and upgrade older systems',
        'Shipped updates for Apple Arcade and the App Store, including live events',
        'Mentored junior programmers and reviewed code'
      ],
      videos: [
        { id: 'i56jtNZZzoQ', label: 'Fruit Ninja Classic+ trailer' },
        { id: 'DJAGV2wcCdM', label: 'Fruit Ninja Classic+ × Bluey event trailer' }
      ],
      shots: [
        shot('i2U0L5MWUlLMNQNHvj4pJFUAfQQMtXJXyLD6aGEABaZCOTS2hGswJewuCwgbaMQI4WxJ5V7WEV5CdBz-yCqNy0Q'),
        shot('QhhUbhLmfR5_W2R2f8gh-WqyNoTzX7QlOddDmXDM-sX9GM2Ed0SLAYVRQwZpBREZGerYtHpKK7dtMPqk1Y_S'),
        shot('RqYQJtFEv3Ms5liSFgwebGpfpC2V76v2L80wZVgX2H2Be36Qo2z5f5XLQ-Cp9pIlGwiDgoyyeRewh7Xcj1ZRJA'),
        shot('QmHBW0xfzNOjAPEH_Py-igfnW_ao_k7mqXGyRiDxlnm7ZcpSdVKfNaeYlJz2G8s1r4JgtmNhkhHfo9hspL6G'),
        shot('AM_pXudwqR4WWVUkeoBO2jibXHfzCn5PuIuUZoElTsY4pepJiAPA2Fc3CN-7ErejKJIEi74012PWzEMLjweF'),
        shot('zOFjrqf3kTQfziL_h-NC3POXcDI_duOq5EvctJ8kWwtSsuQfFuffO9r1XMBEgjXsdHB5A3fvvuzb1xbbG4Xi')
      ],
      links: [
        { label: 'Apple Arcade', href: 'https://apps.apple.com/app/id1552127102' },
        { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.halfbrick.fruitninja' }
      ]
    },
    {
      id: 'fruit-ninja-2',
      title: 'Fruit Ninja 2',
      role: 'Graduate Programmer',
      year: 'Launch and live ops',
      accent: '#ff5d5d',
      tagline: 'The real-time PvP sequel, with blades, leagues and seasons, with more than 10 million downloads on Google Play.',
      clip: 'https://play-games.googleusercontent.com/vp/mp4/1280x720/zAu4T-_Bmgs.mp4',
      platforms: ['iOS', 'Android'],
      tools: ['Unity', 'C#', 'PlayFab', 'Firebase'],
      summary: "I joined late in development to help land launch features, then stayed on after release to run live operations when much of the team moved to new projects.",
      did: [
        'Maintained the season pass and released new blades',
        'Tuned the in-game economy',
        'Built a configuration system so content and balance changes could ship without a full app update',
        'Set up PlayFab backend systems for leaderboards, player data and inventory',
        'Built analytics pipelines and ran A/B tests through the configuration system to guide engagement decisions'
      ],
      videos: [
        { id: 'vh-wMz6BuiI', label: 'Launch trailer' }
      ],
      shots: [
        shot('0ynx-4d50zK6xizK6--L0Ncx_zRrrCGIZZUcLOfG--GmvwMtL1K_xPXPhB1ZU1LkN2LqeWb7jhz7vPfqZG5jNA'),
        shot('cuddfRaqheLDQwltpXufFM18ULcP0Cqh1SzYKjdFQ_ElLhJV6oIinuri7zibVf456iLMOopApjTzZJvosN3XuTc'),
        shot('I1etl6pazECfh19NDUD0d7Bc5XZ45rarZ4syLQtC6Gr9svH30AF54gYwXtwfXY11FW9NmlSEMFDm_lPHCTwmvw'),
        shot('kVj1sGpEaLZOFIkjLNGctmSBfLMejWl0s1uxKaqAwFR1MeoZa6SdFqTBp1vgrLRK73PtZn1RjOgeU_n4hUZtJkA'),
        shot('hyCC5fENRMoe_t31cKAVydlc34umqRNMSB7ToofFHsxC0z1qF2IamitR_yHwuomfJhPZ2gAfhRGp4wzrOwknMg'),
        shot('QOdk24FAYjOdI3hslgu-kY1EXoT5o2oy5Fl-IA4CRA5XZTVWtxEDzFHYu4iz7BspZTVQ32DVjcDyrEpUUcHGvg')
      ],
      links: [
        { label: 'App Store', href: 'https://apps.apple.com/app/id1330898775' },
        { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.halfbrick.fruitninjax' }
      ]
    }
  ];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Cards
  const cards = document.getElementById('cards');
  cards.innerHTML = projects.map(p => `
    <article class="card" style="--acc:${p.accent}">
      <a href="#${p.id}" class="card-link" aria-label="Open ${esc(p.title)}">
        <div class="media">
          <video muted loop playsinline preload="none" poster="${p.shots[p.id === 'bluey' ? 1 : 0]}" data-src="${p.clip}" aria-hidden="true"></video>
          <span class="badge">${esc(p.role)}</span>
        </div>
        <div class="card-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.tagline)}</p>
          <ul class="tags">${p.platforms.slice(0, 4).map(t => `<li>${esc(t)}</li>`).join('')}${p.platforms.length > 4 ? `<li>+${p.platforms.length - 4} more</li>` : ''}</ul>
          <span class="more">View project →</span>
        </div>
      </a>
    </article>`).join('');

  // Play muted clips only while they are on screen, like a GIF. Skip for reduced motion.
  const vids = [...document.querySelectorAll('video[data-src]')];
  const load = v => { if (!v.src) v.src = v.dataset.src; };
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        const v = e.target;
        if (e.isIntersecting) { load(v); v.play().catch(() => {}); }
        else v.pause();
      }
    }, { threshold: 0.35 });
    vids.forEach(v => io.observe(v));
  }

  // Project dialog, routed on the hash so each project has its own link
  const dlg = document.getElementById('project');
  const body = document.getElementById('pBody');

  const ytFacade = v => `
    <button class="yt" type="button" data-yt="${v.id}" aria-label="Play ${esc(v.label)}">
      <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy">
      <span class="play" aria-hidden="true"></span>
      <span class="yt-label">${esc(v.label)}</span>
    </button>`;

  const render = p => {
    body.style.setProperty('--acc', p.accent);
    body.innerHTML = `
      <p class="kicker">${esc(p.role)} · ${esc(p.year)}</p>
      <h2 id="pTitle">${esc(p.title)}</h2>
      <p class="lede">${esc(p.summary)}</p>
      <div class="player">${ytFacade(p.videos[0])}</div>
      ${p.videos.length > 1 ? `<div class="more-vids">${p.videos.slice(1).map(ytFacade).join('')}</div>` : ''}
      <div class="detail">
        <div>
          <h3>What I worked on</h3>
          <ul class="did">${p.did.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
        </div>
        <div>
          <h3>Platforms</h3>
          <ul class="tags">${p.platforms.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
          <h3>Tools</h3>
          <ul class="tags">${p.tools.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
          <h3>Play it</h3>
          <div class="store">${p.links.map(l => `<a class="btn" href="${l.href}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}</div>
        </div>
      </div>
      <h3>Screenshots</h3>
      <div class="gallery" tabindex="0" aria-label="Screenshots">${p.shots.map((s, i) => `<a href="${s}" target="_blank" rel="noopener"><img src="${s}" alt="${esc(p.title)} screenshot ${i + 1}" loading="lazy"></a>`).join('')}</div>
      <p class="note">Official footage and store screenshots © their owners.</p>`;
  };

  const route = () => {
    const p = projects.find(x => x.id === location.hash.slice(1));
    if (p) {
      render(p);
      if (!dlg.open) dlg.showModal();
      dlg.scrollTop = 0;
      document.body.classList.add('locked');
    } else if (dlg.open) {
      dlg.close();
    }
  };

  dlg.addEventListener('close', () => {
    document.body.classList.remove('locked');
    body.innerHTML = '';
    if (projects.some(x => '#' + x.id === location.hash)) history.pushState(null, '', '#work');
  });
  dlg.querySelector('.close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

  // Swap a YouTube thumbnail for the player only when clicked
  body.addEventListener('click', e => {
    const b = e.target.closest('[data-yt]');
    if (!b) return;
    const id = b.dataset.yt;
    const player = body.querySelector('.player');
    player.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${esc(b.getAttribute('aria-label'))}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    player.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
  });

  addEventListener('hashchange', route);
  route();

  document.getElementById('year').textContent = new Date().getFullYear();
}
