---
layout: default
title: Home
description: Build a society, fight historical battles, or explore persistent worlds - free in your web browser, inside Discord, or on desktop.
image:
  path: /public/img/banner.png
  width: 450
  height: 232
  alt: Civilization 13 game banner
---

<section class="home-hero" aria-labelledby="home-title">
  <div class="hero-copy">
    <p class="home-kicker">Multiplayer society-building · Browser, Discord &amp; Desktop</p>
    <h1 id="home-title" class="home-title">Civ13</h1>
    <p class="hero-intro">Start with a knife. Build a society. Make history.</p>
    <p class="hero-text">Gather resources, craft from the Stone Age to the modern era, settle a persistent town, sail between lands, or fight historical scenarios - directly in your browser, inside Discord, or on desktop.</p>
    <div class="home-actions">
      <a class="home-button" id="hero-play-browser" href="{{ site.play_web_url }}">Play in browser</a>
      <a class="home-button home-button-secondary" id="hero-play-discord" href="{{ '/play/' | relative_url }}#discord">Play in Discord</a>
      <a class="home-button home-button-secondary" id="hero-play-desktop" href="{{ '/play/' | relative_url }}#desktop">Desktop &amp; BYOND</a>
    </div>
    <ul class="hero-facts" aria-label="At a glance">
      <li>No download for browser or Discord</li>
      <li>Desktop &amp; mobile ready</li>
      <li>Free to play</li>
    </ul>
  </div>
  <figure class="hero-scene">
    <div class="hero-stage">
      <img id="hero-scene-img" src="{{ '/public/img/nomads.png' | relative_url }}" alt="A scene from Civilization 13 Nomads mode">
    </div>
    <figcaption id="hero-scene-caption" class="hero-scene-caption">Nomads · Build, research, cooperate, and compete.</figcaption>
    <div class="hero-scene-tabs" role="group" aria-label="Preview game scenes" hidden>
      <button type="button" class="hero-scene-tab" id="scene-tab-nomads" aria-pressed="true" data-scene-src="{{ '/public/img/nomads.png' | relative_url }}" data-scene-alt="A scene from Civilization 13 Nomads mode" data-scene-caption="Nomads · Build, research, cooperate, and compete.">Nomads</button>
      <button type="button" class="hero-scene-tab" id="scene-tab-persistence" aria-pressed="false" data-scene-src="{{ '/public/img/persistence-world.jpg' | relative_url }}" data-scene-alt="Map of the Persistence world showing every continent" data-scene-caption="Persistence · Saved settlements across linked lands.">Persistence</button>
      <button type="button" class="hero-scene-tab" id="scene-tab-tdm" aria-pressed="false" data-scene-src="{{ '/public/img/tdm.png' | relative_url }}" data-scene-alt="Team deathmatch gameplay scene" data-scene-caption="Team deathmatch · Historical battles and objectives.">TDM</button>
      <button type="button" class="hero-scene-tab" id="scene-tab-aotd" aria-pressed="false" data-scene-src="{{ '/public/img/aotd.png' | relative_url }}" data-scene-alt="A corporation headquarters in The Art of the Deal" data-scene-caption="Art of the Deal · Rival corporations and negotiation.">AOTD</button>
    </div>
  </figure>
</section>

<nav class="home-jump" aria-label="On this page">
  <a href="#ways-to-play">Ways to play</a>
  <a href="#web-play">Browser &amp; Discord</a>
  <a href="#modes">Game modes</a>
  <a href="#gallery">Screenshots</a>
  <a href="#join">Servers &amp; setup</a>
  <a href="#community">Community</a>
</nav>

<section class="home-section" id="ways-to-play" aria-labelledby="ways-title">
  <p class="home-kicker">Pick how you join</p>
  <h2 id="ways-title">Three ways into the same world</h2>
  <p>Jump straight in from a web browser or Discord on desktop and mobile, or install the desktop client for full controls and every game mode. <a href="{{ '/play/' | relative_url }}#compare">Compare every feature side by side</a>.</p>
  <div class="play-paths">
    <article class="play-card play-card-featured">
      <p class="home-kicker">Fastest start</p>
      <h3>Web browser</h3>
      <p>Sign in with Discord and play Persistence directly in your browser with nothing to install. Sessions stay signed in for seven days on desktop and phones.</p>
      <dl class="play-meta">
        <dt>Install</dt><dd>None</dd>
        <dt>Devices</dt><dd>Desktop, phone &amp; tablet</dd>
        <dt>Progress</dt><dd>Optional BYOND verification</dd>
      </dl>
      <div class="play-card-actions">
        <a class="home-button" href="{{ site.play_web_url }}">Open web client</a>
        <a href="{{ '/play/' | relative_url }}#browser">Sign-in guide</a>
      </div>
    </article>
    <article class="play-card">
      <p class="home-kicker">Inside Discord</p>
      <h3>Discord Activity</h3>
      <p>Launch Civ13 right inside Discord without leaving your server or voice channel. Your Discord account signs you in automatically with the same live view, mobile controls, and planners.</p>
      <dl class="play-meta">
        <dt>Install</dt><dd>None (uses Discord)</dd>
        <dt>Devices</dt><dd>Desktop &amp; mobile Discord</dd>
        <dt>Slots</dt><dd>Shared character slots</dd>
      </dl>
      <div class="play-card-actions">
        <a class="home-button home-button-secondary" href="{{ '/play/' | relative_url }}#discord">Launch steps</a>
        <a href="{{ site.play_discord_url }}">Join Discord</a>
      </div>
    </article>
    <article class="play-card">
      <p class="home-kicker">Full client</p>
      <h3>Desktop (Launcher / BYOND)</h3>
      <p>Use the Windows launcher or BYOND client for Team Deathmatch, Persistence, cross-land edge travel, vision cones, aiming cross, and two-client handoffs.</p>
      <dl class="play-meta">
        <dt>Install</dt><dd>Windows launcher or BYOND</dd>
        <dt>Modes</dt><dd>TDM, Persistence &amp; all modes</dd>
        <dt>Updates</dt><dd>Managed by the launcher</dd>
      </dl>
      <div class="play-card-actions">
        <a class="home-button home-button-secondary" href="{{ '/play/' | relative_url }}#desktop">Setup &amp; servers</a>
        <a href="{{ site.play_launcher_url }}">Windows launcher</a>
      </div>
    </article>
  </div>
</section>

<section class="home-section" id="web-play" aria-labelledby="web-play-title">
  <p class="home-kicker">Browser &amp; Discord client</p>
  <h2 id="web-play-title">Built for browser and phone</h2>
  <p>The web and Discord Activity client streams your character's live world directly from the server with controls tailored for both keyboards and touchscreens.</p>
  <div class="capability-grid">
    <div class="capability-item">
      <h3>Touch &amp; keyboard controls</h3>
      <p>Use on-screen buttons, pinch/reset zoom, and column-laid choice menus with number keys on desktop or mobile.</p>
    </div>
    <div class="capability-item">
      <h3>Moving limbs &amp; tilted view</h3>
      <p>Animated walking, waving, and working limbs, with an optional tilted view that raises walls and stands characters upright.</p>
    </div>
    <div class="capability-item">
      <h3>Sound &amp; in-game windows</h3>
      <p>Hear distance-panned sound effects and ambience with a volume slider, and open the game's own windows right inside the browser.</p>
    </div>
    <div class="capability-item">
      <h3>In-browser planners</h3>
      <p>Draft building and ship layouts using the game's designer pages. Designs stay in your browser and export as codes any in-game design sheet can import.</p>
    </div>
    <div class="capability-item">
      <h3>Keep your progress</h3>
      <p>Verify your BYOND account from the menu with a one-time profile code so your browser, Discord, and desktop sessions stay linked to your character.</p>
    </div>
    <div class="capability-item">
      <h3>Clear desktop boundaries</h3>
      <p>Cross-land edge walking, vision cones, aiming crosses, and two-client Give stay on desktop BYOND. <a href="{{ '/play/' | relative_url }}#compare">See the full comparison</a>.</p>
    </div>
  </div>
</section>

<section class="home-section" id="modes" aria-labelledby="modes-title">
  <p class="home-kicker">Find your kind of adventure</p>
  <h2 id="modes-title">Choose your next story</h2>
  <p>Build, battle, negotiate or sail. Explore Civ13's hosted modes, voted scenarios, the Pocket Stronghold fortress game and the extraction-survival mode in development. <a href="{{ '/game-modes/' | relative_url }}">Browse all modes and event guidance</a> or open the <a href="https://civ13.github.io/Civ13/wiki/gamemodes/Game_Modes.html">wiki mode overview</a>.</p>
  <div class="mode-finder" hidden><label for="mode-search">Find a mode</label><input id="mode-search" type="search" placeholder="Try nomads, outbreak, or combat"><label for="mode-style">Play style</label><select id="mode-style"><option value="all">All styles</option><option value="society">Society &amp; roleplay</option><option value="combat">Team combat</option><option value="competition">Competition &amp; sport</option><option value="fantasy">Magic &amp; adventure</option><option value="crew">Crew &amp; navigation</option><option value="survival">Survival &amp; exploration</option></select><p id="mode-count" role="status" aria-live="polite"></p></div>
  <div class="home-grid" id="mode-cards">
    <article class="home-card mode-card" data-style="society" data-search="nomads civilization society building research crafting exploration alliances roleplay factions stone age modern"><img src="{{ '/public/img/nomads.png' | relative_url }}" alt="Nomads gameplay scene" loading="lazy"><div class="card-body"><p class="home-kicker">Society &amp; roleplay</p><h3>Nomads</h3><p>Begin without a predetermined faction, with a knife and basic clothing. Stay a nomad, create a faction, or join one. Explore, build, research, and form alliances as your society develops.</p><p class="mode-detail">For players who enjoy building and interacting with others.</p><a href="https://civ13.github.io/Civ13/wiki/gamemodes/Civilizations_and_Nomads.html">Read the Nomads guide &rarr;</a></div></article>
    <article class="home-card mode-card" data-style="society" data-search="persistence persistent world saved save bed home land travel trails lands nomads long term settlement browser discord"><img src="{{ '/public/img/persistence-world.jpg' | relative_url }}" alt="Map of the Persistence world showing every continent" loading="lazy"><div class="card-body"><p class="home-kicker">Persistent world</p><h3>Persistence</h3><p>A Nomads world that is saved and carries on between sessions. Claim a bed to keep your character, your buildings and your belongings, settle in for the long term, and travel by trail to other linked lands when you are ready to move on.</p><p class="mode-detail">Playable in your browser, inside Discord, or on desktop.</p><a href="https://civ13.github.io/Civ13/wiki/guides/Guide_to_Travel.html">Read about lands and travel &rarr;</a></div></article>
    <article class="home-card mode-card" data-style="society" data-search="pocket stronghold ps13 fortress dwarf dwarves dwarf fortress digging mining caves party embark saved browser discord"><img class="mode-card-icon" src="{{ '/public/img/pocket-stronghold.png' | relative_url }}" alt="The Pocket Stronghold 13 pickaxe" loading="lazy"><div class="card-body"><p class="home-kicker">Fortress building</p><h3>Pocket Stronghold 13</h3><p>Form a party, embark on a generated world and dig a dwarf fortress together, after Dwarf Fortress. Each party gets its own fortress, saved between visits, playable in your browser, inside Discord, or on desktop.</p><p class="mode-detail">Play Fortress Mode in your browser, inside Discord, or on desktop BYOND.</p><p class="card-links"><a href="https://valgorithms.github.io/Pocket-Stronghold-13/wiki/">Pocket Stronghold wiki &rarr;</a> &middot; <a href="{{ '/pocket-stronghold/' | relative_url }}">Overview</a></p></div></article>
    <article class="home-card mode-card" data-style="combat" data-search="tdm team deathmatch barracks combat battle historical maps objectives factions teams history"><img src="{{ '/public/img/tdm.png' | relative_url }}" alt="Team deathmatch gameplay scene" loading="lazy"><div class="card-body"><p class="home-kicker">Team combat</p><h3>Team deathmatch</h3><p>Pick a side and fight across maps from different eras of history. Learn the scenario, work with your team, and play toward the map's objectives.</p><p class="mode-detail">For players who enjoy historical scenarios and teamwork.</p><p class="card-links"><a href="https://civ13.github.io/Civ13/wiki/gamemodes/Team_Combat.html">Team Combat guide</a> &middot; <a href="https://civ13.github.io/Civ13/wiki/gamemodes/TDM_Barracks.html">TDM Barracks</a> &middot; <a href="https://civ13.github.io/Civ13/wiki/maps_overview.html">Maps</a></p></div></article>
    <article class="home-card mode-card" data-style="competition" data-search="aotd taotd the art of the deal modern corporations negotiation competition trading money disks cars"><img src="{{ '/public/img/aotd.png' | relative_url }}" alt="A corporation headquarters in The Art of the Deal" loading="lazy"><div class="card-body"><p class="home-kicker">Modern competition</p><h3>The Art of the Deal (AOTD)</h3><p>Join one of four rival corporations. Plan with your team, negotiate deals and fight for valuable disks while protecting your company's money. Diplomacy, trade and a well-timed betrayal can change the balance.</p><p class="mode-detail">For players who enjoy modern urban conflict and negotiation.</p><a href="https://civ13.github.io/Civ13/wiki/gamemodes/The_Art_of_the_Deal.html">Read the AOTD guide &rarr;</a></div></article>
    <article class="home-card mode-card" data-style="fantasy" data-search="wizard boy magic fantasy adventure academy school wands potions spells duels houses"><img src="{{ '/public/img/wizard-boy.png' | relative_url }}" alt="Wizard Boy gameplay at the magical academy" loading="lazy"><div class="card-body"><p class="home-kicker">Magic &amp; adventure</p><h3>Wizard Boy</h3><p>Enter the Llanboarwart Academy of Magical Education. Assemble your own wand, learn spells, brew potions and duel other students as you rise through the academy's ranks.</p><p class="mode-detail">For players who enjoy magical mischief and character progression.</p><a href="https://civ13.github.io/Civ13/wiki/gamemodes/wizard_boy_quickstart.html">Read the Wizard Boy quickstart &rarr;</a></div></article>
    <article class="home-card mode-card" data-style="survival" data-search="outbreak zombie zombies dead survival persistent county house fortify survivor traits modern browser discord"><div class="card-body"><p class="home-kicker">Persistent survival</p><h3>Outbreak</h3><p>Survive together in a modern county overrun by the dead. Pick who you were before, search towns and farms for food and tools, fortify a house, and return to the same persistent world between sessions.</p><p class="mode-detail">Playable in your browser, inside Discord, or on desktop BYOND.</p><a href="https://civ13.github.io/Civ13/wiki/gamemodes/Outbreak.html">Read the Outbreak guide &rarr;</a></div></article>
    <article class="home-card mode-card" data-style="crew" data-search="station crew extended space station ss13 department shuttle reactor security medical engineering science supply pve browser discord"><div class="card-body"><p class="home-kicker">Space station crew</p><h3>Station Crew</h3><p>Join a department aboard a space station, take a post from your head, and keep power, life support, and security running until the escape shuttle leaves.</p><p class="mode-detail">Available in the PvE map vote and the browser/Discord mode hub.</p><a href="https://civ13.github.io/Civ13/wiki/gamemodes/Station_Crew.html">Read the Station Crew guide &rarr;</a></div></article>
    <article class="home-card mode-card" data-style="crew" data-search="sol zero mars space colony lander kettle loom habitat rover beacon orbit survival pve"><div class="card-body"><p class="home-kicker">Mars colony survival</p><h3>Sol Zero</h3><p>Land a Kettle on Mars together, print a sealed habitat with the Loom, survive dust storms and cold snaps, and either power a Colony Beacon or lift off to orbit.</p><a href="https://civ13.github.io/Civ13/wiki/gamemodes/Sol_Zero.html">Read the Sol Zero guide &rarr;</a></div></article>
    <article class="home-card mode-card" data-style="survival" data-search="extraction survival eft tarkov scavenging loot factory customs woods reserve labs interchange mall raid safe house stash gear pmc scav trader flea market shared warzone black market water power browser discord"><div class="card-body"><p class="home-kicker">Extraction &amp; survival</p><h3>Extraction Survival</h3><p>Prepare in a persistent private safehouse, slip through stealth interiors and sewer exits in contested warzone sectors, trade salvage on a shared Black Market, refill Water and Power reserves, and extract alive alongside Titanfall Frontier.</p><p class="mode-detail">Playable in your browser, inside Discord, or on desktop BYOND.</p><p class="card-links"><a href="{{ site.play_web_url }}?mode=extraction">Play in browser</a> &middot; <a href="{{ '/extraction/' | relative_url }}">Overview</a></p></div></article>
    <article class="home-card mode-card" data-style="combat" data-search="titanfall frontier pilot jumpkit wallrun grapple titan stryder atlas ogre orbital drop dagger shuttle dropship evac xcom commando warzone black market water power browser discord"><div class="card-body"><p class="home-kicker">High-mobility combat</p><h3>Titanfall Frontier</h3><p>Launch from a four-deck Dagger shuttle with Pilot Jumpkits, a Commando fireteam, NPC faction skirmishes, orbital Titanfalls, a shared warzone Black Market, Water and Power reserves, and timed dropship evacuations.</p><p class="mode-detail">Playable in your browser, inside Discord, or on desktop BYOND.</p><p class="card-links"><a href="{{ site.play_web_url }}?mode=titanfall">Play in browser</a> &middot; <a href="{{ '/titanfall/' | relative_url }}">Overview</a></p></div></article>
    <article class="home-card mode-card" data-style="survival" data-search="battle royale battleroyale hunger games survival competition arena"><div class="card-body"><p class="home-kicker">Survival competition</p><h3>Battle Royale &amp; Hunger Games</h3><p>Survive an individual competition and stay ahead of announced area closures. Read the scenario's starting restrictions before making your move.</p><a href="https://civ13.github.io/Civ13/wiki/gamemodes/Battle_Royale.html">Read the survival competition guide &rarr;</a></div></article>
    <article class="home-card mode-card" data-style="competition" data-search="gladiators gladiatorial combat arena fights bouts events roman"><div class="card-body"><p class="home-kicker">Arena combat</p><h3>Gladiators</h3><p>Prepare for organised arena bouts, follow your assigned role and wait for the announced fight.</p><a href="https://civ13.github.io/Civ13/wiki/gamemodes/Gladiators.html">Read the Gladiators guide &rarr;</a></div></article>
    <article class="home-card mode-card" data-style="society" data-search="colony building jungle settlement colonists natives roleplay prison simulation gulag abashiri bagne river kwai"><div class="card-body"><p class="home-kicker">Scenario roleplay</p><h3>Colonies &amp; prison roleplay</h3><p>Build a settlement through shared work, or take a prisoner or guard role in a prison scenario. Each map sets its own relationships and responsibilities.</p><p class="card-links"><a href="https://civ13.github.io/Civ13/wiki/gamemodes/Colony_Building.html">Colony Building guide</a> &middot; <a href="https://civ13.github.io/Civ13/wiki/gamemodes/Prison_Roleplay.html">Prison Roleplay guide</a></p></div></article>
    <article class="home-card mode-card" data-style="survival" data-search="survival rp hunt stranded island nuclear frozen zombie wasteland shelter food water"><div class="card-body"><p class="home-kicker">Survival &amp; exploration</p><h3>Islands &amp; wastelands</h3><p>Secure food, water and shelter in a hostile environment. Read the briefing: a survival setting does not automatically make other factions your enemies.</p><a href="https://civ13.github.io/Civ13/wiki/gamemodes/Survival_Scenarios.html">Read the survival scenarios guide &rarr;</a></div></article>
    <article class="home-card mode-card" data-style="survival" data-search="backrooms escape maze horror co-op pve creature pool hall car park birthday party 1990"><div class="card-body"><p class="home-kicker">Co-op escape</p><h3>Backrooms</h3><p>Work together or navigate alone to escape a 1990s maze of rooms in 15 minutes while a creature hunts the corridors. Available in the PvE map vote.</p><a href="https://civ13.github.io/Civ13/wiki/maps/Backrooms.html">Read the Backrooms guide &rarr;</a></div></article>
    <article class="home-card mode-card" data-style="crew" data-search="voyage pirate ship sailing navigation crew supplies cannons adventure deep crew subcom subcom13 submarine commander sonar naval"><div class="card-body"><p class="home-kicker">Crew adventure</p><h3>Voyage &amp; Deep Crew (Subcom13)</h3><p>Crew a pirate ship or a submarine. Coordinate navigation, supplies, weapons and repairs with the other people aboard.</p><p class="card-links"><a href="https://civ13.github.io/Civ13/wiki/gamemodes/Voyage.html">Voyage guide</a> &middot; <a href="https://civ13.github.io/Civ13/wiki/gamemodes/Deep_Crew.html">Deep Crew guide</a></p></div></article>
    <article class="home-card mode-card" data-style="competition" data-search="football soccer sport team ball pass goalkeeper match"><div class="card-body"><p class="home-kicker">Team sport</p><h3>Football</h3><p>Find your position, pass to teammates and defend your goal. Learn ball controls before kickoff.</p><a href="https://civ13.github.io/Civ13/wiki/gamemodes/Football.html">Read the Football guide &rarr;</a></div></article>
  </div>
  <p id="mode-empty" hidden>No modes match. Try "nomads", "survival" or "combat", or choose all styles.</p>
</section>

<section class="home-section" id="gallery" aria-labelledby="gallery-title">
  <p class="home-kicker">Inside the game</p>
  <h2 id="gallery-title">Small sprites. Shared worlds.</h2>
  <p>Select any existing game scene to inspect it at full size.</p>
  <div class="screenshot-grid">
    <figure><a class="gallery-link" href="{{ '/public/img/nomads.png' | relative_url }}" data-caption="Nomads - society-building and roleplay"><img src="{{ '/public/img/nomads.png' | relative_url }}" alt="View the Nomads gameplay scene at full size" loading="lazy"></a><figcaption>Nomads · Society-building &amp; roleplay</figcaption></figure>
    <figure><a class="gallery-link" href="{{ '/public/img/tdm.png' | relative_url }}" data-caption="Team deathmatch - historical combat"><img src="{{ '/public/img/tdm.png' | relative_url }}" alt="View the team deathmatch gameplay scene at full size" loading="lazy"></a><figcaption>Team deathmatch · Historical combat</figcaption></figure>
    <figure><a class="gallery-link" href="{{ '/public/img/persistence-world.jpg' | relative_url }}" data-caption="Persistence - continents and linked lands"><img src="{{ '/public/img/persistence-world.jpg' | relative_url }}" alt="View the Persistence world map at full size" loading="lazy"></a><figcaption>Persistence · Linked continents &amp; trails</figcaption></figure>
    <figure><a class="gallery-link" href="{{ '/public/img/aotd.png' | relative_url }}" data-caption="The Art of the Deal - rival corporations"><img src="{{ '/public/img/aotd.png' | relative_url }}" alt="View The Art of the Deal scene at full size" loading="lazy"></a><figcaption>The Art of the Deal · Corporate competition</figcaption></figure>
  </div>
  <dialog id="screenshot-viewer" aria-labelledby="screenshot-caption"><button type="button" id="gallery-close" class="home-button">Close image</button><img id="screenshot-full" alt=""><p id="screenshot-caption"></p><p class="home-note">Press Escape to close.</p></dialog>
</section>

<section class="home-section join-section" id="join" aria-labelledby="join-title">
  <p class="home-kicker">Your first round</p>
  <h2 id="join-title">Play now or set up desktop</h2>
  <div class="dual-quickstart">
    <div class="quickstart-col">
      <h3>Browser &amp; Discord (no download)</h3>
      <ol>
        <li>Open <a href="{{ site.play_web_url }}">Civ13 in your browser</a> or launch the Activity inside <a href="{{ site.play_discord_url }}">Discord</a>.</li>
        <li>Sign in with Discord. In a browser, your session stays signed in for seven days.</li>
        <li>Pick your character and click Play. Optionally verify your BYOND account later to keep progress across clients.</li>
      </ol>
    </div>
    <div class="quickstart-col">
      <h3>Desktop (Launcher or BYOND)</h3>
      <ol>
        <li>Grab the <a href="{{ site.play_launcher_url }}">Windows launcher</a> (recommended) or <a href="{{ site.byond_download_url }}">download BYOND</a> and create a free account.</li>
        <li>Check <a href="{{ '/player-help/' | relative_url }}">Player help</a>, the <a href="https://civ13.github.io/Civ13/wiki/New_Player_Guide.html">new player guide</a>, and the <a href="https://civ13.github.io/Civ13/wiki/rules/Rules.html">server rules</a>.</li>
        <li>Use a join link or copy the published server address below into your client.</li>
      </ol>
    </div>
  </div>
  <div class="home-grid server-grid">
    <div class="home-card">
      <h3>Windows launcher</h3>
      <a class="home-button" href="{{ site.play_launcher_url }}">Download launcher</a>
      <p class="server-address">Installs the right BYOND build &amp; joins Persistence</p>
    </div>
    <div class="home-card">
      <h3>Team deathmatch</h3>
      <a class="home-button home-button-secondary" href="byond://civ13.com:1714">Open TDM in BYOND</a>
      <div class="address-copy-row">
        <p class="server-address">byond://civ13.com:1714</p>
        <button type="button" class="copy-button" id="copy-tdm" data-copy="byond://civ13.com:1714">Copy</button>
        <span class="copy-status" role="status" aria-live="polite"></span>
      </div>
    </div>
    <div class="home-card">
      <h3>Persistence</h3>
      <a class="home-button home-button-secondary" href="byond://play.valzargaming.com:1714">Open Persistence in BYOND</a>
      <div class="address-copy-row">
        <p class="server-address">byond://play.valzargaming.com:1714</p>
        <button type="button" class="copy-button" id="copy-persistence" data-copy="byond://play.valzargaming.com:1714">Copy</button>
        <span class="copy-status" role="status" aria-live="polite"></span>
      </div>
      <p class="home-note"><a href="{{ '/persistence/' | relative_url }}">Direct join shortcut</a></p>
    </div>
  </div>
  <p class="home-note">These are published game addresses, not live availability indicators. Check Discord announcements for active rounds.</p>
  <details><summary>Can I switch between browser, Discord, and desktop with the same character?</summary><p>Yes. Open <strong>Verify</strong> inside the browser or Discord client and add the one-time code to your BYOND profile description so your sessions share progress. See <a href="{{ '/play/' | relative_url }}#verify">the verification walkthrough</a>.</p></details>
  <details><summary>New to Space Station 13 controls?</summary><p>Keep the <a href="https://civ13.github.io/Civ13/wiki/New_Player_Guide.html">new player guide</a> nearby while you learn. Start with movement and interacting with objects, and ask other players or the Discord community when you get stuck.</p></details>
  <details><summary>Looking for crafting, maps, or rules?</summary><p>The <a href="https://civ13.github.io/Civ13/wiki/">Civ13 wiki</a> and <a href="https://civ13.github.io/Civ13/crafting/">Crafting Atlas</a> cover game systems, recipes, and maps. Rules apply across browser, Discord, and desktop play.</p></details>
</section>

<section class="home-section" id="events" aria-labelledby="events-title">
  <p class="home-kicker">Join an organised round</p>
  <h2 id="events-title">Modes become events, too</h2>
  <p>We sometimes run events around Civ13 modes and scenarios. Check the <a href="{{ '/community-events/' | relative_url }}">community calendar</a>, read the <a href="https://civ13.github.io/Civ13/wiki/gamemodes/Events.html">Events guide</a>, and follow <a href="{{ site.play_discord_url }}">Discord announcements</a> for the server, map, time, roles, and rules.</p>
  <p><a class="home-button home-button-secondary" href="{{ '/game-modes/' | relative_url }}#events">Explore modes and event guidance</a></p>
</section>

<section class="home-section" id="community" aria-labelledby="community-title">
  <p class="home-kicker">Better with other people</p>
  <h2 id="community-title">Find your community</h2>
  <div class="home-grid">
    <article class="home-card">
      <h3>Talk with players</h3>
      <p>Ask questions, follow announcements, launch the Discord Activity, and meet the people behind your next round.</p>
      <a class="home-button" href="{{ site.play_discord_url }}">Join the Civ13 Discord</a>
    </article>
    <article class="home-card">
      <h3>Help build Civ13</h3>
      <p>The game and its documentation are open to contributions. Report a problem or help the next new player.</p>
      <p><a href="https://github.com/Civ13/Civ13/issues">Game issues</a> &middot; <a href="https://github.com/Civ13/Civ13/blob/master/wiki/src/Contributing_to_the_Wiki.md">Contribute to the wiki</a></p>
    </article>
    <article class="home-card">
      <h3>Follow the roadmap</h3>
      <p>Track reviewed milestones across persistence, world systems, and tools from saved repository evidence.</p>
      <a href="{{ '/roadmap.html' | relative_url }}">Open the roadmap &rarr;</a>
    </article>
  </div>
</section>
<script src="{{ '/public/js/showcase.js' | relative_url }}" defer></script>
