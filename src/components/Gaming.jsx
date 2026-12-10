import { Award, Crown, Crosshair, Flame, Gamepad2, Heart, Shield, Star, Swords, Trophy } from 'lucide-react'

const mlbbStats = [
  { icon: Swords, label: 'Matches Played', value: '10,778' },
  { icon: Award, label: 'Exp Lane MVP IV', value: '×75' },
  { icon: Flame, label: 'Exp Lane Ace IV', value: '×236' },
  { icon: Star, label: 'Decisive Control IV', value: '×155' },
  { icon: Shield, label: 'Mythic Medals', value: '10 Seasons' },
  { icon: Trophy, label: 'Collector & Squad', value: 'Expert Collector III · Titan Lv.7' },
]

const mlbbBadges = [
  'Bangladesh No.91 Suyou',
  'Exp Lane Specialist',
  'Account Level 71',
  '86,145 Popularity',
  '6,185 Likes',
]

const otherGames = [
  {
    icon: Crosshair,
    tag: 'Tactical FPS · Multiplayer & BR',
    title: 'Call of Duty: Mobile (CODM)',
    description:
      'Regularly drop into fast-paced Multiplayer and Battle Royale matches—focused on sharp aim, map awareness, and clutch squad rotations.',
  },
  {
    icon: Shield,
    tag: 'Strategy · Base Building & Clan Wars',
    title: 'Clash of Clans (COC)',
    description:
      'Long-time strategy player managing base layouts, resource progression, and coordinated Clan War attacks.',
  },
]

function Gaming() {
  return (
    <section className="section-shell section" id="gaming">
      <div className="section-heading reveal">
        <p className="eyebrow">07 / GAMING</p>
        <h2>Gaming &amp; Competitive Play</h2>
        <p className="section-intro">
          When I’m away from code and datasets, I unwind with competitive mobile strategy, tactical shooters, and base-building games.
        </p>
      </div>

      <article className="gaming-feature-card reveal">
        <div className="gaming-header-row">
          <div className="gaming-title-group">
            <span className="flagship-status-badge anapharm-badge">
              <Gamepad2 size={14} aria-hidden="true" />
              Main Game · MOBA
            </span>
            <h3>Mobile Legends: Bang Bang</h3>
            <p className="gaming-ign">
              IGN: <strong>WHOEVER !¡</strong> · ID: <code>1691483338 (18169)</code>
            </p>
          </div>
          <span className="gaming-rank-pill">Bangladesh No.91 Suyou</span>
        </div>

        <div className="gaming-showcase-grid">
          <div className="gaming-player-card">
            <div className="gaming-player-top">
              <div className="gaming-avatar-badge" aria-hidden="true">
                <Crown size={22} />
              </div>
              <div className="gaming-player-meta">
                <span className="gaming-player-tag">Exp Lane · Suyou Main</span>
                <h4>WHOEVER !¡</h4>
                <p>Level 71 · ID 1691483338 (18169)</p>
              </div>
            </div>

            <div className="gaming-ranks-row">
              <div className="gaming-rank-box">
                <span>Current Rank</span>
                <strong>
                  <Star size={15} className="gaming-star-icon" aria-hidden="true" />
                  Mythic ★ 82
                </strong>
              </div>
              <div className="gaming-rank-box is-peak">
                <span>Highest Rank</span>
                <strong>
                  <Trophy size={15} className="gaming-trophy-icon" aria-hidden="true" />
                  Immortal ★ 147
                </strong>
              </div>
            </div>

            <div className="gaming-player-footer">
              <span>
                <Swords size={14} aria-hidden="true" /> 10,778 Matches
              </span>
              <span>
                <Heart size={14} aria-hidden="true" /> 6,185 Likes
              </span>
              <span>
                <Flame size={14} aria-hidden="true" /> 86,145 Pop.
              </span>
            </div>
          </div>

          <div className="gaming-stats-grid">
            {mlbbStats.map(({ icon: Icon, label, value }) => (
              <div className="gaming-stat-item" key={label}>
                <div className="gaming-stat-head">
                  <Icon size={15} className="anapharm-pulse-icon" aria-hidden="true" />
                  <span>{label}</span>
                </div>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="gaming-badges-row" aria-label="Mobile Legends achievements">
          {mlbbBadges.map((badge) => (
            <span className="gaming-badge-chip" key={badge}>{badge}</span>
          ))}
        </div>
      </article>

      <div className="gaming-secondary-grid">
        {otherGames.map(({ icon: Icon, tag, title, description }) => (
          <article className="gaming-secondary-card reveal" key={title}>
            <div className="gaming-secondary-head">
              <div className="icon-box">
                <Icon size={18} aria-hidden="true" />
              </div>
              <span className="gaming-secondary-tag">{tag}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Gaming
