export const navLinks = [
  { label: 'Dashboard', href: '/', active: true },
  { label: 'My Library', href: '/library' },
  { label: 'Currently Watching', href: '/watching' },
  { label: 'Statistics', href: '/statistics' },
  { label: 'Watch Diary', href: '/diary' },
];

export const statChips = [
  { label: 'Watching', count: 3, dotColor: 'bg-primary', countClass: 'text-primary bg-primary-fixed-dim/40' },
  { label: 'Completed', count: 18, dotColor: 'bg-tertiary', countClass: 'text-tertiary bg-tertiary-fixed/60' },
  { label: 'Plan', count: 5, dotColor: 'bg-secondary', countClass: 'text-secondary bg-secondary-fixed' },
  { label: 'On Hold', count: 2, dotColor: 'bg-outline-variant', countClass: 'text-on-surface-variant bg-surface-container-high' },
];

export const shows = [
  {
    id: 'gilmore-girls',
    title: 'Gilmore Girls',
    tapeLabel: 'TAPE_04 // STARS_HOLLOW_S04E12.VOB',
    badge: 'Autumn Nostalgia',
    badgeClass: 'bg-primary-fixed text-on-primary-fixed',
    icon: 'favorite',
    iconColor: 'text-primary',
    poster:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQGAQQaQmOTJ15VpotImWsSyWDAkX40pxsFMZ1YwcoSDxK9tesbvOPctCPDXUta2yZTlTvk9697dS40My8aiQ7xmMRwKOsloUSeN3VLt3wJU3ZxDNw8sPqtrLGyQ7SKwmPYcZ67wWe0YHhdPJ2UqhJ-c_ZEWA4ZP-G9Wr_5hmHeDfzM3n7XSI_QgEsDotzweGL8mrTZNCv6HP72AfLoZPew55jjisNQJhP2Tf8crnm',
    posterAlt:
      'Nostalgic 2000s TV drama promo still featuring cozy coffee shop interior in fall.',
    posterMeta: { left: 'The WB • 2003', right: '1.33:1 CRT' },
    seasonTag: 'S04 E12',
    episodeTitle: '"A Family Matter"',
    remaining: '44m remaining',
    rating: '8.9/10 IMDB',
    description:
      'Luke helps his sister Liz navigate another personal crisis while Rory balances Yale daily gazette deadlines and Lorelai preps the Dragonfly Inn.',
    progressLabel: 'SEASON 4 DISK LOG: 12 / 22 EPISODES',
    progressPercent: 55,
    progressStyle: 'segmented',
    upNext: "S04E13 'Nag Hammadi Is Where They Found the Gnostic Gospels'",
    accent: 'primary',
    actions: [
      { label: 'Resume S04E12', icon: 'play_arrow', variant: 'primary' },
      { label: '+1 Ep', icon: 'add', variant: 'ghost' },
      { label: 'Log Thoughts', icon: 'edit_note', variant: 'tertiary' },
    ],
  },
  {
    id: 'buffy',
    title: 'Buffy the Vampire Slayer',
    tapeLabel: 'CASSETTE_03 // SUNNYDALE_ARCHIVE.MKV',
    badge: 'Supernatural Noir',
    badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    icon: 'bolt',
    iconColor: 'text-tertiary',
    poster:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBCmGW6APMyxJW2V0dtb-3K4jrpLWz2AIV05VVtDmRaVp1DhU3w-mMlILALMZ9fj8zhUCn9YyV3R_Gl7p-tn0K01NHMojaBIqafc-dQIHeR6-ZZy2Uoq5Eo_yYX4SRtzM1gLwV6h3x5dX2s08t9XdroioVmpkNwgJqOEJ9aVikwk8SwcA7LLlB-6dOYPHI8w1elGKVmUW36tDaK0F5CsmqvxcRx6ryko8TsEo_SPTeY',
    posterAlt: 'Late 90s vintage supernatural TV show still.',
    posterMeta: { left: 'Season 3' },
    seasonTag: 'S03 E16',
    episodeTitle: '"Doppelgangland"',
    remaining: '45m',
    rating: '9.3/10 RATED',
    description:
      'A spell gone wrong brings Vampire Willow from an alternate reality into Sunnydale, causing chaos at the Bronze.',
    progressLabel: 'EPISODE 16 OF 22 COMPLETED',
    progressPercent: 73,
    progressStyle: 'bar',
    footerNote: 'Rewatch #2 • Tape intact',
    accent: 'tertiary',
    actions: [
      { label: 'Watch Ep 16', icon: 'play_circle', variant: 'tertiary' },
      { label: 'Mark Done', icon: 'check_circle', variant: 'ghost-tertiary' },
    ],
  },
  {
    id: 'the-oc',
    title: 'The O.C.',
    tapeLabel: 'DISC_01 // NEWPORT_BEACH_S01.ISO',
    badge: 'Summer Sun & Angst',
    badgeClass: 'bg-secondary-fixed text-on-secondary-fixed',
    icon: 'wb_sunny',
    iconColor: 'text-secondary',
    poster:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCSHONAFgMdhGVASHS2KpRC2aaUnV4rOqtrbbCvBaETltUD-alr8CeGUa8tYo7FZgac75640Cjyds5L4-ZuoHiZilIcYpdvAhmvb5FrHekDyNxLxXIIASqr4oGg7E31LdRGFBkoUvO520X3pl1oWepbihrjBvsYP1Mq41EK9Eou-aaq4K1UtNNAgN1nD16IVOF9q54c5d_K463441K6dvUlz6STKIORqaZ71mCbHIXp',
    posterAlt: 'Sun-drenched coastal California 2000s teen drama still.',
    posterMeta: { left: 'Season 1' },
    seasonTag: 'S01 E21',
    episodeTitle: '"The Goodbye Girl"',
    remaining: '42m',
    rating: '8.5/10 RATED',
    description:
      'Anna announces she is moving back to Pittsburgh, while Seth struggles to figure out what he wants before the goodbye party.',
    progressLabel: 'EPISODE 21 OF 27 COMPLETED',
    progressPercent: 78,
    progressStyle: 'bar',
    footerNote: 'Soundtrack: Phantom Planet on repeat',
    accent: 'secondary',
    actions: [
      { label: 'Watch Ep 21', icon: 'play_circle', variant: 'secondary' },
      { label: 'Mark Done', icon: 'check_circle', variant: 'ghost-secondary' },
    ],
  },
];

export const upNextShows = [
  { title: 'Veronica Mars', episode: 'S01 E01 • Pilot', when: 'Fri 9PM', status: 'UP NEXT', statusColor: 'text-primary', poster: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwlR5Lscb48AluhE0AshiAak7_nApcup4UuEhlfdC1PDzMtziZZfzxhDd_IiCDZ52aMOiDKVtIsVAvc8xN-XFt43S5Mno3cyyXBVSR8OENfxvpktcku9wZq3KWFM6lMiFIftQ2l_BKwmI-umcwDo9XqRUxe2YAsHbruTOzS1PMmPDV0_iS_nGHS2OuSNJIVcKBMakVnYFNCIHYrwovYLEZtmFQWydMI6E7cmXF9dhc' },
  { title: 'Felicity', episode: 'S02 E04 • The Slump', when: 'Sat 10AM', status: 'TAPED', statusColor: 'text-tertiary', poster: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJObE8nzszJKIEML8c4DtlUb-Ik3fGV1-iiAkgc9HPF2XRLzQn4akZSVor87CiK5dx7nvlWf_FW4vYckhfc1J_ZO2q-NB2z5GZXfyaQc78uY5OwrPJTjFo8Arh7shu5EPtjRuOHEZUb2BbsftHsqGHvnZWNqJWyljAULENtmAxzL43sbV-rWw-2otBeHE87RTS_Ib7kNWVyx3RZMLfik2Cu13lr0p4XjT9DqotLhYd' },
  { title: 'Charmed', episode: 'S03 E22 • All Hell...', when: 'Sat 8PM', status: 'FINALE', statusColor: 'text-secondary', poster: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxCrEEjCoKMJv-Nxx0Iyf1nv0trJt6r45w3daK6xnPoCc3BJRHqHwxG_Hh4ttbbxq7BetqmUC_wGa9xGCIe9DSE_l3Bb8BYyjPdN4yT9oVDQJ9ZH0zVNwP0L_aNB7tt2NzmbAFwAAaWH0YlXqiUr6PypJLwsHTcrwRapNYoJOMuKd1EylZ1nRtE1e9r1gPH3gPhIlhisMGAKnWvPSI86WdOUJZZ7xM51Z1XjHtBUZ2' },
  { title: 'Twin Peaks', episode: 'S01 E03 • Zen, Or...', when: 'Sun 11PM', status: 'CULT REWATCH', statusColor: 'text-on-surface-variant', poster: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCH7cDv3_e_O9GLMKYD9oKhR03F6pB6MY-kI2x_4hc0dsPMsYA-0gA5viSQ0NKlpz5yjxyY6XV3R1s8AADviMbaABVgZMWtdOgStvXFR_h8dIso6JI4kgClQFBXU7mSYHbSMAi7DVmeduqnNDgTqMltBrDnQ3MckDtUjOSpyzqc35aIqcxYp8Qb-Nj3CRZAu8YjRI0IB_DSy4LYJXqC-Cj_b83APPnh3ouSfAh_HdxV' },
];

export const diaryEntries = [
  {
    show: 'Gilmore Girls',
    time: '14m ago',
    episode: "Logged S04 E12 • 'A Family Matter'",
    rating: 4.5,
    note: '"Peak Jess drama ♡"',
    poster: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsZJzRwuntgunnpXJzg9qwQi_53zTUhCBGmfKVzP7Xw5DNgnHFWADnYr_iO1OOZONrSQLnusZ6zyK4tea5oXiPYLmIQRXGWfyGSFc_oxXWr113n8uxSIgEo73Oc4QJIKv6mSoJESYHz7iqysEIYSQrVmFnb0COgY4QaS-0llh6J2uhlJbCwJmebFcmv6kVmWM4EWlvi6kLHPCNvVCK0F-kAR3ybVIaBVVDMDOvV4Qg',
    noteColor: 'text-primary',
    starColor: 'text-primary',
  },
  {
    show: 'Buffy the Vampire Slayer',
    time: 'Yesterday',
    episode: "Logged S03 E15 • 'Consequences'",
    rating: 5,
    note: '"Faith\'s turning point!"',
    poster: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGqWkWxrE8zsFwJYqkBT7KjSu6JBce-eKYXmY5zd8rfBLdztIKxJlG5mkHfgh9VkaCAJDoeY2d1EuJPzENqu4d7qJHOZYcjk9LiOj8T2mdHLw-ScF1459Bk9fUMKxKwgKgIudimg4K4Cm1EUbD0Z4wosRnAPdLNUIMfsO0ovT4ZJ-aJQ52DdHkU1HtoMXq6pcnDP_N04dXA89tEn60tf68Clgx2R_X02ry0zhtPuRx',
    noteColor: 'text-tertiary',
    starColor: 'text-tertiary',
  },
  {
    show: 'Friends',
    time: '2 days ago',
    episode: "Logged S10 E18 • 'The Last One'",
    rating: 4,
    note: '"End of an era ˚‧º·(˚ ˃̣̣̥⌓˂̣̣̥ )‧º·˚"',
    poster: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEc-mzfm_jkBHOOEwr55wbBrHT8uiKaSCd7NSTQZZDWCkmb3mVYCspB7bkTtcT2sL4xJotrPfAybFKv-M8zaFwx_APfaLY-zqG5zyZjo0tFeFUKkZt8m9Za9WuLFroPOGlpObnBc3_jdLxWq41IslNkyHcjoXBGgbiydJep7-LcdtPBSOsZcn7KauKNnyL_pIgTsEHeLhBBIp-DI_O_xxJLL60uiA93_2dZq_etwfn',
    noteColor: 'text-secondary',
    starColor: 'text-secondary',
  },
];
