/* All wedding details live here. Everything below is SAMPLE DATA (fictional people and venues).
   Replace these values for the real couple; the whole invitation updates from this file. */
window.WEDDING = {
  bride: 'Inaya Rahat Bukhari',
  groom: 'Zayan Kamran Baig',
  short: 'Inaya & Zayan',
  mono: 'IZ',
  brideParents: 'Syed Rahat Bukhari & Saima Rahat',
  groomParents: 'Mirza Kamran Baig & Nadia Kamran',
  rsvpBy: '25 January 2027',
  rsvpPhone: '',          // family's WhatsApp number in international format, digits only, e.g. 923001234567. Empty = guest picks a contact.
  siteUrl: '',            // public link once deployed. Empty = current page address.
  countdownTo: 4,         // index of the main event in the list below (4 = Baraat)
  tz: 5,                  // Pakistan Standard Time, UTC+5
  events: [
    { key:'dholki', name:'Dholki', station:'The Golden Platform', board:'GOLDEN PLATFORM', variant:'tag',
      start:'2027-02-04T20:00', end:'2027-02-04T23:30', day:'Thursday, 4 February 2027', time:'8:00 PM onwards',
      venue:'The Rahat Residence', address:'House 14, Street 3, Gulberg III, Lahore',
      hosts:'The Bukhari family', wear:'Plum, gold and shoes made for dancing',
      lede:'Every great journey starts around a dholak. Come and sing the old songs and the new ones, clap off-beat with confidence, and help us warm up for the week ahead.' },
    { key:'mayun', name:'Mayun', station:'The Sunlit Station', board:'SUNLIT STATION', variant:'post',
      start:'2027-02-06T16:00', end:'2027-02-06T19:00', day:'Saturday, 6 February 2027', time:'4:00 PM',
      venue:'The Rahat Residence, garden', address:'House 14, Street 3, Gulberg III, Lahore',
      hosts:'The Bukhari family', wear:'Yellow, haldi gold and fresh green',
      lede:'A sunny afternoon of haldi, ubtan and laughter. Wear yellow, bring your best teasing, and help us bless Inaya before the big days begin.' },
    { key:'mehndi', name:'Mehndi', station:'The Emerald Courtyard', board:'EMERALD COURTYARD', variant:'pass',
      start:'2027-02-10T20:00', end:'2027-02-11T01:00', day:'Wednesday, 10 February 2027', time:'8:00 PM onwards',
      venue:'Noor Bagh Lawns', address:'21 Canal Bank Road, Lahore',
      hosts:'Syed Rahat Bukhari & Saima Rahat', wear:'Emerald, marigold and mustard',
      lede:"Bring your loudest dholak songs and your brightest dupatta. Join us for a night of henna, marigolds and dancing as Inaya's hands are painted for the journey ahead." },
    { key:'nikah', name:'Nikah', station:'The Ivory Grand Hall', board:'IVORY GRAND HALL', variant:'time',
      start:'2027-02-12T15:00', end:'2027-02-12T17:00', day:'Friday, 12 February 2027', time:"3:00 PM, after Jumu'ah",
      venue:'Ivory Court', address:'9 Main Boulevard, DHA Phase 5, Lahore',
      hosts:'Both families', wear:'Ivory, pastels and soft gold',
      program:'Nikah 3:00 PM · Dua and tea 4:00 PM',
      lede:'In a quiet and simple ceremony, Inaya and Zayan will accept each other in nikah. Your presence and your duas would mean the world to us.' },
    { key:'baraat', name:'Baraat', station:'The Royal Departure', board:'ROYAL DEPARTURE', variant:'tele',
      start:'2027-02-13T19:00', end:'2027-02-13T23:30', day:'Saturday, 13 February 2027', time:'7:00 PM',
      venue:'Shahi Bagh Marquee', address:'3 Ferozepur Road, Lahore',
      hosts:'Syed Rahat Bukhari & Saima Rahat', wear:'Formal: jewel tones, burgundy and gold',
      program:'Baraat arrives 7:30 PM · Dinner 9:30 PM · Rukhsati 11:00 PM',
      lede:"Dhol, petals and fireworks for the grandest arrival of the season. Join us as Zayan's baraat arrives and we send Inaya off to her new home with love." },
    { key:'walima', name:'Walima', station:'The Midnight Celebration', board:'MIDNIGHT CELEBRATION', variant:'menu',
      start:'2027-02-15T20:00', end:'2027-02-15T23:30', day:'Monday, 15 February 2027', time:'8:00 PM',
      venue:'Moonlight Pavilion', address:'18 Jail Road, Lahore',
      hosts:'Mirza Kamran Baig & Nadia Kamran', wear:'Midnight blue, silver and champagne',
      program:'Guests arrive 8:00 PM · Dinner 9:30 PM',
      lede:'The last stop, under a midnight sky. Join the Baig family for dinner as we celebrate the newlyweds and the beginning of their life together.' }
  ],
  welcome: 'With the blessings of Allah and the prayers of our elders, we invite you aboard a week of celebrations. Six stations, one journey, and a seat reserved just for you.',
  closing: 'Thank you for travelling with us. Every station of this journey is brighter because you are in it. We cannot wait to see you on the platform.',
  gallery: [] // optional: list of photo file names, e.g. ['photos/1.webp', ...]. Empty = illustrated postcards.
};
