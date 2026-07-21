import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  await prisma.readingListItem.deleteMany();
  await prisma.readingList.deleteMany();
  await prisma.userAchievement.deleteMany();
  await prisma.achievement.deleteMany();
  await prisma.userRating.deleteMany();
  await prisma.userNote.deleteMany();
  await prisma.userFavorite.deleteMany();
  await prisma.userReadingProgress.deleteMany();
  await prisma.comicCreator.deleteMany();
  await prisma.comicStoryArc.deleteMany();
  await prisma.comicCharacter.deleteMany();
  await prisma.comicTeam.deleteMany();
  await prisma.comic.deleteMany();
  await prisma.storyArc.deleteMany();
  await prisma.creator.deleteMany();
  await prisma.teamMember.deleteMany();
  await prisma.team.deleteMany();
  await prisma.character.deleteMany();
  await prisma.event.deleteMany();
  await prisma.series.deleteMany();
  await prisma.era.deleteMany();
  await prisma.user.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();

  const eras = await prisma.$transaction([
    prisma.era.create({ data: { name: "Silver Age", slug: "silver-age", description: "The debut of the X-Men and their first adventures.", startYear: 1963, endYear: 1970, color: "#C0C0C0", sortOrder: 1, isActive: true } }),
    prisma.era.create({ data: { name: "Bronze Age", slug: "bronze-age", description: "The transition period leading to Chris Claremont's legendary run.", startYear: 1970, endYear: 1975, color: "#CD7F32", sortOrder: 2, isActive: true } }),
    prisma.era.create({ data: { name: "Claremont Era", slug: "claremont-era", description: "Chris Claremont's 17-year run that defined the X-Men.", startYear: 1975, endYear: 1991, color: "#FFD700", sortOrder: 3, isActive: true } }),
    prisma.era.create({ data: { name: "Early 90s", slug: "early-90s", description: "The speculator boom and Jim Lee's X-Men.", startYear: 1991, endYear: 1995, color: "#00CED1", sortOrder: 4, isActive: true } }),
    prisma.era.create({ data: { name: "Morrison Era", slug: "morrison-era", description: "Grant Morrison's groundbreaking New X-Men run.", startYear: 2001, endYear: 2004, color: "#FF6347", sortOrder: 5, isActive: true } }),
    prisma.era.create({ data: { name: "Post-Morrison", slug: "post-morrison", description: "House of M, Decimation, and the darkest days for mutantkind.", startYear: 2004, endYear: 2007, color: "#DC143C", sortOrder: 6, isActive: true } }),
    prisma.era.create({ data: { name: "Messiah Trilogy", slug: "messiah-trilogy", description: "Messiah Complex, Messiah War, and the search for the first mutant baby.", startYear: 2007, endYear: 2009, color: "#FF8C00", sortOrder: 7, isActive: true } }),
    prisma.era.create({ data: { name: "Utopia / Schism", slug: "utopia-schism", description: "Utopia, Necrosha, Second Coming, and the schism that divided the X-Men.", startYear: 2009, endYear: 2012, color: "#4169E1", sortOrder: 8, isActive: true } }),
    prisma.era.create({ data: { name: "AvX / Bendis Era", slug: "avx-bendis", description: "Avengers vs X-Men and Brian Michael Bendis' X-Men.", startYear: 2012, endYear: 2015, color: "#FF4500", sortOrder: 9, isActive: true } }),
    prisma.era.create({ data: { name: "Dawn of X", slug: "dawn-of-x", description: "Jonathan Hickman's relaunch and the dawn of the Krakoan Age.", startYear: 2019, endYear: 2020, color: "#00BFFF", sortOrder: 10, isActive: true } }),
    prisma.era.create({ data: { name: "Reign of X", slug: "reign-of-x", description: "The expansion of the Krakoan Age.", startYear: 2020, endYear: 2021, color: "#7B68EE", sortOrder: 11, isActive: true } }),
    prisma.era.create({ data: { name: "X of Swords", slug: "x-of-swords", description: "The epic tournament that defined the Krakoan Age.", startYear: 2020, endYear: 2021, color: "#9400D3", sortOrder: 12, isActive: true } }),
    prisma.era.create({ data: { name: "Destiny of X", slug: "destiny-of-x", description: "The aftermath of X of Swords.", startYear: 2021, endYear: 2022, color: "#8A2BE2", sortOrder: 13, isActive: true } }),
    prisma.era.create({ data: { name: "Fall of X", slug: "fall-of-x", description: "The fall of Krakoa.", startYear: 2023, endYear: 2024, color: "#B22222", sortOrder: 14, isActive: true } }),
    prisma.era.create({ data: { name: "From the Ashes", slug: "from-the-ashes", description: "A new beginning for mutantkind after the fall of Krakoa.", startYear: 2024, endYear: 2025, color: "#FFD700", sortOrder: 15, isActive: true } }),
  ]);
  console.log(`Created ${eras.length} eras`);

  const series = await prisma.$transaction([
    prisma.series.create({ data: { name: "X-Men", slug: "x-men-1963", startYear: 1963, endYear: 1970, totalIssues: 66, description: "The original X-Men series.", sortOrder: 1, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "Giant-Size X-Men", slug: "giant-size-x-men", startYear: 1975, endYear: 1975, totalIssues: 1, description: "A one-shot special.", sortOrder: 2, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "Uncanny X-Men", slug: "uncanny-x-men", startYear: 1981, endYear: 2017, totalIssues: 544, description: "The flagship X-Men series.", sortOrder: 3, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "New Mutants", slug: "new-mutants", startYear: 1983, endYear: 1991, totalIssues: 100, description: "The next generation of mutants.", sortOrder: 4, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "X-Factor", slug: "x-factor", startYear: 1986, endYear: 1998, totalIssues: 149, description: "The original X-Men as mutant hunters.", sortOrder: 5, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "X-Force", slug: "x-force-vol1", startYear: 1991, endYear: 2002, totalIssues: 129, description: "The black ops team.", sortOrder: 6, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "X-Men (Vol. 2)", slug: "x-men-vol2", startYear: 1991, endYear: 2001, totalIssues: 113, description: "The second volume of X-Men.", sortOrder: 7, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "New X-Men", slug: "new-x-men", startYear: 2001, endYear: 2004, totalIssues: 46, description: "Grant Morrison's New X-Men run.", sortOrder: 8, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "Astonishing X-Men", slug: "astonishing-x-men", startYear: 2004, endYear: 2013, totalIssues: 36, description: "Joss Whedon's X-Men run.", sortOrder: 9, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "House of X", slug: "house-of-x", startYear: 2019, endYear: 2019, totalIssues: 6, description: "Jonathan Hickman's House of X.", sortOrder: 10, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "Powers of X", slug: "powers-of-x", startYear: 2019, endYear: 2019, totalIssues: 6, description: "Jonathan Hickman's Powers of X.", sortOrder: 11, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "Marauders", slug: "marauders", startYear: 2019, endYear: 2021, totalIssues: 27, description: "The mutant smugglers of Krakoa.", sortOrder: 12, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "Excalibur", slug: "excalibur", startYear: 2019, endYear: 2022, totalIssues: 26, description: "The magical defenders of Krakoa.", sortOrder: 13, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "X-Force (Vol. 6)", slug: "x-force-vol6", startYear: 2019, endYear: 2024, totalIssues: 50, description: "Krakoa's black ops team.", sortOrder: 14, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
    prisma.series.create({ data: { name: "Immortal X-Men", slug: "immortal-x-men", startYear: 2022, endYear: 2023, totalIssues: 18, description: "The inner circle of the Quiet Council.", sortOrder: 15, isCanon: true, isOngoing: false, publisher: "Marvel Comics", universe: "Earth-616" } }),
  ]);
  console.log(`Created ${series.length} series`);

  const characters = await prisma.$transaction([
    prisma.character.create({ data: { name: "Cyclops", slug: "cyclops", realName: "Scott Summers", description: "The field leader of the X-Men.", powers: "Optic blasts, tactical genius, leadership", enemies: "Magneto, Mister Sinister", allies: "Jean Grey, Wolverine, Storm", sortOrder: 1, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Marvel Girl", slug: "marvel-girl", realName: "Jean Grey", description: "One of the original X-Men and host of the Phoenix Force.", powers: "Telepathy, telekinesis, Phoenix Force", enemies: "Magneto, Dark Phoenix", allies: "Cyclops, Wolverine, Storm", sortOrder: 2, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Angel", slug: "angel", realName: "Warren Worthington III", description: "A wealthy heir with angelic wings.", powers: "Flight, healing blood", enemies: "Apocalypse", allies: "X-Men", sortOrder: 3, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Iceman", slug: "iceman", realName: "Bobby Drake", description: "A mutant with ice powers.", powers: "Ice manipulation, cryokinesis", enemies: "Magneto", allies: "X-Men", sortOrder: 4, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Beast", slug: "beast", realName: "Hank McCoy", description: "A genius scientist with a blue-furred ape-like appearance.", powers: "Super strength, agility, genius intellect", enemies: "Mister Sinister", allies: "X-Men", sortOrder: 5, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Wolverine", slug: "wolverine", realName: "Logan", description: "A mutant with regenerative healing and adamantium claws.", powers: "Regeneration, adamantium claws, enhanced senses", enemies: "Sabretooth, Lady Deathstrike", allies: "X-Men", sortOrder: 6, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Storm", slug: "storm", realName: "Ororo Munroe", description: "A powerful mutant who can control weather.", powers: "Weather manipulation, flight, electricity", enemies: "Magneto, Shadow King", allies: "Wolverine, Black Panther", sortOrder: 7, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Colossus", slug: "colossus", realName: "Piotr Rasputin", description: "A Russian mutant with organic steel skin.", powers: "Steel skin, super strength", enemies: "Magneto", allies: "X-Men", sortOrder: 8, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Nightcrawler", slug: "nightcrawler", realName: "Kurt Wagner", description: "A blue, devil-like mutant with teleportation powers.", powers: "Teleportation, wall-crawling, tail", enemies: "Graydon Creed", allies: "X-Men", sortOrder: 9, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Rogue", slug: "rogue", realName: "Anna Marie", description: "A mutant who absorbs the powers and memories of others through skin contact.", powers: "Power absorption, flight, super strength", enemies: "Mystique", allies: "X-Men, Gambit", sortOrder: 10, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Gambit", slug: "gambit", realName: "Remy LeBeau", description: "A Cajun mutant who charges objects with explosive kinetic energy.", powers: "Kinetic energy charging, enhanced agility", enemies: "Mr. Sinister", allies: "X-Men, Rogue", sortOrder: 11, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Jubilee", slug: "jubilee", realName: "Jubilation Lee", description: "A young mutant with explosive energy powers.", powers: "Energy blasts, immunity to telepathy", enemies: "M-Squad", allies: "X-Men", sortOrder: 12, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Bishop", slug: "bishop", realName: "Lucas Bishop", description: "A mutant from a dystopian future who can absorb and release energy.", powers: "Energy absorption, teleportation, enhanced strength", enemies: "Trevor Fitzroy", allies: "X-Men", sortOrder: 13, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Cable", slug: "cable", realName: "Nathan Summers", description: "A time-traveling mutant from the future.", powers: "Telekinesis, telepathy, cybernetic enhancements", enemies: "Stryfe, Apocalypse", allies: "X-Force, X-Men", sortOrder: 14, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Domino", slug: "domino", realName: "Neena Thurman", description: "A mutant with probability-altering powers.", powers: "Luck manipulation, marksmanship", enemies: "Mr. Sinister", allies: "X-Force", sortOrder: 15, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Cannonball", slug: "cannonball", realName: "Sam Guthrie", description: "A mutant with the ability to fly and generate explosive bursts.", powers: "Flight, explosive bursts, invulnerability", enemies: "Cameron Hodge", allies: "New Mutants, X-Force", sortOrder: 16, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Wolfsbane", slug: "wolfsbane", realName: "Rahne Sinclair", description: "A Scottish mutant who can transform into a wolf or werewolf-like creature.", powers: "Shapeshifting, enhanced senses, healing", enemies: "Purifiers", allies: "New Mutants, X-Factor", sortOrder: 17, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Sunspot", slug: "sunspot", realName: "Roberto da Costa", description: "A Brazilian mutant with solar-powered strength and flight.", powers: "Solar absorption, super strength, flight", enemies: "Cameron Hodge", allies: "New Mutants, X-Force", sortOrder: 18, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Shadowcat", slug: "shadowcat", realName: "Kitty Pryde", description: "A mutant who can phase through solid matter.", powers: "Intangibility, phasing", enemies: "Nimrod", allies: "X-Men", sortOrder: 19, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Emma Frost", slug: "emma-frost", realName: "Emma Frost", description: "A former villain turned leader with diamond form and telepathy.", powers: "Diamond form, telepathy", enemies: "Cassandra Nova", allies: "X-Men, Cyclops", sortOrder: 20, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Magneto", slug: "magneto", realName: "Erik Lehnsherr", description: "The Master of Magnetism and founder of the Brotherhood.", powers: "Magnetism, flight, magnetic force fields", enemies: "X-Men, Professor X", allies: "Brotherhood, Acolytes", sortOrder: 21, isVillain: true, isMutant: true } }),
    prisma.character.create({ data: { name: "Mystique", slug: "mystique", realName: "Raven Darkhölme", description: "A shapeshifting mutant assassin.", powers: "Shapeshifting, accelerated healing", enemies: "X-Men", allies: "Brotherhood", sortOrder: 22, isVillain: true, isMutant: true } }),
    prisma.character.create({ data: { name: "Juggernaut", slug: "juggernaut", realName: "Cain Marko", description: "A virtually unstoppable force of destruction.", powers: "Super strength, invulnerability, mystic force", enemies: "X-Men", allies: "Brotherhood", sortOrder: 23, isVillain: true, isMutant: false } }),
    prisma.character.create({ data: { name: "Sabretooth", slug: "sabretooth", realName: "Victor Creed", description: "A sadistic mutant with healing powers and claws.", powers: "Regeneration, claws, enhanced senses", enemies: "Wolverine", allies: "Brotherhood", sortOrder: 24, isVillain: true, isMutant: true } }),
    prisma.character.create({ data: { name: "Mister Sinister", slug: "mister-sinister", realName: "Nathaniel Essex", description: "A geneticist obsessed with mutant evolution.", powers: "Genius intellect, telepathy, telekinesis, regeneration", enemies: "X-Men, Cyclops, Jean Grey", allies: "Marauders, Nasty Boys", sortOrder: 25, isVillain: true, isMutant: false } }),
    prisma.character.create({ data: { name: "Apocalypse", slug: "apocalypse", realName: "En Sabah Nur", description: "The world's first mutant with god-like powers.", powers: "Size alteration, super strength, telekinesis, immortality", enemies: "X-Men, Clan Akkaba", allies: "Four Horsemen", sortOrder: 26, isVillain: true, isMutant: true } }),
    prisma.character.create({ data: { name: "Dark Phoenix", slug: "dark-phoenix", realName: "Jean Grey", description: "The corrupted Phoenix Force entity.", powers: "Cosmic energy manipulation, telepathy, telekinesis", enemies: "X-Men, Shi'ar", allies: "None", sortOrder: 27, isVillain: true, isMutant: true } }),
    prisma.character.create({ data: { name: "Shadow King", slug: "shadow-king", realName: "Amahl Farouk", description: "A powerful telepathic villain from the astral plane.", powers: "Astral projection, telepathy, possession", enemies: "X-Men, Professor X", allies: "Brotherhood", sortOrder: 28, isVillain: true, isMutant: true } }),
    prisma.character.create({ data: { name: "Lady Deathstrike", slug: "lady-deathstrike", realName: "Yuriko Oyama", description: "A cyborg assassin with adamantium claws.", powers: "Cybernetic enhancements, adamantium claws", enemies: "Wolverine", allies: "Reavers", sortOrder: 29, isVillain: true, isMutant: false } }),
    prisma.character.create({ data: { name: "William Stryker", slug: "william-stryker", realName: "William Stryker", description: "A fanatical anti-mutant preacher.", powers: "None", enemies: "X-Men", allies: "Purifiers", sortOrder: 30, isVillain: true, isMutant: false } }),
    prisma.character.create({ data: { name: "Bastion", slug: "bastion", realName: "Bastion", description: "A powerful anti-mutant android.", powers: "Super strength, energy projection, technopathy", enemies: "X-Men", allies: "Purifiers", sortOrder: 31, isVillain: true, isMutant: false } }),
    prisma.character.create({ data: { name: "Selene", slug: "selene", realName: "Selene", description: "An ancient mutant with life-force absorption powers.", powers: "Life-force absorption, telekinesis, immortality", enemies: "X-Men, New Mutants", allies: "Hellfire Club", sortOrder: 32, isVillain: true, isMutant: true } }),
    prisma.character.create({ data: { name: "Scarlet Witch", slug: "scarlet-witch", realName: "Wanda Maximoff", description: "A reality-warping mutant with probability powers.", powers: "Reality manipulation, chaos magic, probability", enemies: "Magneto, X-Men", allies: "Avengers", sortOrder: 33, isVillain: false, isMutant: true } }),
    prisma.character.create({ data: { name: "Quicksilver", slug: "quicksilver", realName: "Pietro Maximoff", description: "A super-speedster mutant.", powers: "Super speed, enhanced reflexes", enemies: "X-Men", allies: "Brotherhood, Avengers", sortOrder: 34, isVillain: false, isMutant: true } }),
  ]);
  console.log(`Created ${characters.length} characters`);

  const teams = await prisma.$transaction([
    prisma.team.create({ data: { name: "X-Men", slug: "x-men", description: "Professor X's team of mutant heroes.", sortOrder: 1 } }),
    prisma.team.create({ data: { name: "Brotherhood of Mutants", slug: "brotherhood", description: "Magneto's team of mutant villains.", sortOrder: 2 } }),
    prisma.team.create({ data: { name: "New Mutants", slug: "new-mutants", description: "The next generation of mutants.", sortOrder: 3 } }),
    prisma.team.create({ data: { name: "X-Force", slug: "x-force", description: "The black ops team.", sortOrder: 4 } }),
    prisma.team.create({ data: { name: "X-Factor", slug: "x-factor", description: "The original X-Men as mutant hunters.", sortOrder: 5 } }),
    prisma.team.create({ data: { name: "Hellfire Club", slug: "hellfire-club", description: "A secret society of mutants and humans.", sortOrder: 6 } }),
    prisma.team.create({ data: { name: "Marauders", slug: "marauders", description: "A team of mutant assassins.", sortOrder: 7 } }),
    prisma.team.create({ data: { name: "Acolytes", slug: "acolytes", description: "Magneto's followers.", sortOrder: 8 } }),
  ]);
  console.log(`Created ${teams.length} teams`);

  const events = await prisma.$transaction([
    prisma.event.create({ data: { name: "The Dark Phoenix Saga", slug: "dark-phoenix-saga", description: "Jean Grey becomes the Dark Phoenix and threatens the universe.", startDate: new Date("1980-01-01"), endDate: new Date("1980-12-31"), eraId: eras.find(e => e.slug === "claremont-era")!.id, sortOrder: 1, isCanon: true } }),
    prisma.event.create({ data: { name: "Days of Future Past", slug: "days-of-future-past", description: "A dystopian future where mutants are hunted by Sentinels.", startDate: new Date("1981-01-01"), endDate: new Date("1981-12-31"), eraId: eras.find(e => e.slug === "claremont-era")!.id, sortOrder: 2, isCanon: true } }),
    prisma.event.create({ data: { name: "Mutant Massacre", slug: "mutant-massacre", description: "The Marauders attack the Morlocks.", startDate: new Date("1986-01-01"), endDate: new Date("1986-12-31"), eraId: eras.find(e => e.slug === "claremont-era")!.id, sortOrder: 3, isCanon: true } }),
    prisma.event.create({ data: { name: "Fall of the Mutants", slug: "fall-of-the-mutants", description: "The X-Men face their greatest challenges.", startDate: new Date("1988-01-01"), endDate: new Date("1988-12-31"), eraId: eras.find(e => e.slug === "claremont-era")!.id, sortOrder: 4, isCanon: true } }),
    prisma.event.create({ data: { name: "X-Tinction Agenda", slug: "x-tinction-agenda", description: "Mutant genocide on Genosha.", startDate: new Date("1990-01-01"), endDate: new Date("1990-12-31"), eraId: eras.find(e => e.slug === "claremont-era")!.id, sortOrder: 5, isCanon: true } }),
    prisma.event.create({ data: { name: "Age of Apocalypse", slug: "age-of-apocalypse", description: "An alternate timeline ruled by Apocalypse.", startDate: new Date("1995-01-01"), endDate: new Date("1995-12-31"), eraId: eras.find(e => e.slug === "early-90s")!.id, sortOrder: 6, isCanon: true } }),
    prisma.event.create({ data: { name: "Onslaught", slug: "onslaught", description: "The psychic villain Onslaught emerges.", startDate: new Date("1996-01-01"), endDate: new Date("1996-12-31"), eraId: eras.find(e => e.slug === "early-90s")!.id, sortOrder: 7, isCanon: true } }),
    prisma.event.create({ data: { name: "House of M", slug: "house-of-m", description: "Wanda Maximoff rewrites reality.", startDate: new Date("2005-01-01"), endDate: new Date("2005-12-31"), eraId: eras.find(e => e.slug === "post-morrison")!.id, sortOrder: 8, isCanon: true } }),
    prisma.event.create({ data: { name: "Messiah Complex", slug: "messiah-complex", description: "The first mutant baby is born.", startDate: new Date("2007-01-01"), endDate: new Date("2007-12-31"), eraId: eras.find(e => e.slug === "messiah-trilogy")!.id, sortOrder: 9, isCanon: true } }),
    prisma.event.create({ data: { name: "Second Coming", slug: "second-coming", description: "Hope Summers arrives.", startDate: new Date("2009-01-01"), endDate: new Date("2009-12-31"), eraId: eras.find(e => e.slug === "utopia-schism")!.id, sortOrder: 10, isCanon: true } }),
    prisma.event.create({ data: { name: "Avengers vs X-Men", slug: "avengers-vs-x-men", description: "The Phoenix Force returns and the Avengers clash with the X-Men.", startDate: new Date("2012-01-01"), endDate: new Date("2012-12-31"), eraId: eras.find(e => e.slug === "avx-bendis")!.id, sortOrder: 11, isCanon: true } }),
    prisma.event.create({ data: { name: "Battle of the Atom", slug: "battle-of-the-atom", description: "The original X-Men face their future selves.", startDate: new Date("2013-01-01"), endDate: new Date("2013-12-31"), eraId: eras.find(e => e.slug === "avx-bendis")!.id, sortOrder: 12, isCanon: true } }),
    prisma.event.create({ data: { name: "Judgment Day", slug: "judgment-day", description: "The Eternals hunt mutants.", startDate: new Date("2022-01-01"), endDate: new Date("2022-12-31"), eraId: eras.find(e => e.slug === "destiny-of-x")!.id, sortOrder: 13, isCanon: true } }),
  ]);
  console.log(`Created ${events.length} events`);

  const creators = await prisma.$transaction([
    prisma.creator.create({ data: { name: "Chris Claremont", slug: "chris-claremont", role: "Writer", sortOrder: 1 } }),
    prisma.creator.create({ data: { name: "Len Wein", slug: "len-wein", role: "Writer", sortOrder: 2 } }),
    prisma.creator.create({ data: { name: "John Byrne", slug: "john-byrne", role: "Artist", sortOrder: 1 } }),
    prisma.creator.create({ data: { name: "Dave Cockrum", slug: "dave-cockrum", role: "Artist", sortOrder: 2 } }),
    prisma.creator.create({ data: { name: "Glynis Wein", slug: "glynis-wein", role: "Colorist", sortOrder: 1 } }),
    prisma.creator.create({ data: { name: "John Costanza", slug: "john-costanza", role: "Letterer", sortOrder: 1 } }),
    prisma.creator.create({ data: { name: "Larry Hama", slug: "larry-hama", role: "Editor", sortOrder: 1 } }),
    prisma.creator.create({ data: { name: "Jim Lee", slug: "jim-lee", role: "Artist", sortOrder: 3 } }),
    prisma.creator.create({ data: { name: "Grant Morrison", slug: "grant-morrison", role: "Writer", sortOrder: 3 } }),
    prisma.creator.create({ data: { name: "Frank Quitely", slug: "frank-quitely", role: "Artist", sortOrder: 4 } }),
    prisma.creator.create({ data: { name: "Jonathan Hickman", slug: "jonathan-hickman", role: "Writer", sortOrder: 4 } }),
    prisma.creator.create({ data: { name: "R.B. Silva", slug: "rb-silva", role: "Artist", sortOrder: 5 } }),
  ]);
  console.log(`Created ${creators.length} creators`);

  const storyArcs = await prisma.$transaction([
    prisma.storyArc.create({ data: { name: "Second Genesis", slug: "second-genesis", description: "The revival of the X-Men team.", sortOrder: 1 } }),
    prisma.storyArc.create({ data: { name: "Krakoa", slug: "krakoa", description: "The first encounter with the living island Krakoa.", sortOrder: 2 } }),
    prisma.storyArc.create({ data: { name: "Dark Phoenix", slug: "dark-phoenix", description: "Jean Grey becomes the Dark Phoenix.", sortOrder: 3, eventId: events.find(e => e.slug === "dark-phoenix-saga")!.id } }),
    prisma.storyArc.create({ data: { name: "Days of Future Past", slug: "days-of-future-past", description: "A dystopian future timeline.", sortOrder: 4, eventId: events.find(e => e.slug === "days-of-future-past")!.id } }),
    prisma.storyArc.create({ data: { name: "Mutant Massacre", slug: "mutant-massacre", description: "The Marauders attack the Morlocks.", sortOrder: 5, eventId: events.find(e => e.slug === "mutant-massacre")!.id } }),
    prisma.storyArc.create({ data: { name: "Inferno", slug: "inferno", description: "The demonic invasion of Manhattan.", sortOrder: 6 } }),
    prisma.storyArc.create({ data: { name: "X-Tinction Agenda", slug: "x-tinction-agenda", description: "Mutant genocide on Genosha.", sortOrder: 7 } }),
    prisma.storyArc.create({ data: { name: "Age of Apocalypse", slug: "age-of-apocalypse", description: "An alternate timeline ruled by Apocalypse.", sortOrder: 8 } }),
    prisma.storyArc.create({ data: { name: "Onslaught", slug: "onslaught", description: "The psychic villain Onslaught emerges.", sortOrder: 9 } }),
    prisma.storyArc.create({ data: { name: "House of M", slug: "house-of-m", description: "Wanda Maximoff rewrites reality.", sortOrder: 10 } }),
    prisma.storyArc.create({ data: { name: "Decimation", slug: "decimation", description: "The day mutants lost their powers.", sortOrder: 11 } }),
    prisma.storyArc.create({ data: { name: "Messiah Complex", slug: "messiah-complex", description: "The first mutant baby is born.", sortOrder: 12 } }),
    prisma.storyArc.create({ data: { name: "Second Coming", slug: "second-coming", description: "Hope Summers arrives.", sortOrder: 13 } }),
    prisma.storyArc.create({ data: { name: "Avengers vs X-Men", slug: "avengers-vs-x-men", description: "The Phoenix Force returns.", sortOrder: 14 } }),
    prisma.storyArc.create({ data: { name: "Here Comes Tomorrow", slug: "here-comes-tomorrow", description: "A dark future timeline.", sortOrder: 15 } }),
    prisma.storyArc.create({ data: { name: "House of X", slug: "house-of-x", description: "The dawn of the Krakoan Age.", sortOrder: 16 } }),
    prisma.storyArc.create({ data: { name: "Powers of X", slug: "powers-of-x", description: "The plan behind the Krakoan nation.", sortOrder: 17 } }),
    prisma.storyArc.create({ data: { name: "X of Swords", slug: "x-of-swords", description: "The epic tournament on Otherworld.", sortOrder: 18 } }),
    prisma.storyArc.create({ data: { name: "Inferno (2021)", slug: "inferno-2021", description: "The Hellfire Gala takes a dark turn.", sortOrder: 19 } }),
    prisma.storyArc.create({ data: { name: "Judgment Day", slug: "judgment-day", description: "The Eternals hunt mutants.", sortOrder: 20 } }),
    prisma.storyArc.create({ data: { name: "Fall of X", slug: "fall-of-x", description: "The fall of Krakoa.", sortOrder: 21 } }),
    prisma.storyArc.create({ data: { name: "From the Ashes", slug: "from-the-ashes", description: "A new beginning for mutantkind.", sortOrder: 22 } }),
  ]);
  console.log(`Created ${storyArcs.length} story arcs`);

  const comicsData: any[] = [
    { seriesSlug: "x-men-1963", issueNumber: "1", title: "X-Men #1", description: "The debut of the original X-Men.", releaseDate: new Date("1963-09-01"), pageCount: 36, estimatedReadingTime: 20, writer: "Stan Lee", artist: "Jack Kirby", colorist: "Stan Goldberg", letterer: "Artie Simek", editor: "Stan Lee", eraSlug: "silver-age", readingOrderPosition: 1, isRequired: true, difficulty: "easy", tags: "origin,team", characterSlugs: ["cyclops", "marvel-girl", "angel", "beast", "iceman", "magneto"], teamSlugs: ["x-men", "brotherhood"], storyArcSlugs: [] },
    { seriesSlug: "giant-size-x-men", issueNumber: "1", title: "Giant-Size X-Men #1", description: "Professor X recruits a new international team.", releaseDate: new Date("1975-05-01"), pageCount: 68, estimatedReadingTime: 30, writer: "Len Wein", artist: "Dave Cockrum", colorist: "Glynis Wein", letterer: "John Costanza", editor: "Larry Hama", eraSlug: "bronze-age", readingOrderPosition: 2, isRequired: true, difficulty: "medium", tags: "team,classic", characterSlugs: ["cyclops", "marvel-girl", "storm", "wolverine", "nightcrawler", "colossus", "beast", "angel", "iceman"], teamSlugs: ["x-men"], storyArcSlugs: ["krakoa"] },
    { seriesSlug: "uncanny-x-men", issueNumber: "94", title: "Uncanny X-Men #94", description: "The first issue of the revived X-Men series.", releaseDate: new Date("1975-08-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Chris Claremont", artist: "Dave Cockrum", colorist: "Glynis Wein", letterer: "John Costanza", editor: "Larry Hama", eraSlug: "claremont-era", readingOrderPosition: 3, isRequired: true, difficulty: "easy", tags: "team,classic", characterSlugs: ["cyclops", "marvel-girl", "beast", "angel", "iceman", "storm", "wolverine", "nightcrawler", "colossus"], teamSlugs: ["x-men"], storyArcSlugs: ["second-genesis"] },
    { seriesSlug: "uncanny-x-men", issueNumber: "129", title: "Uncanny X-Men #129", description: "The debut of the new X-Men team.", releaseDate: new Date("1980-01-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Chris Claremont", artist: "John Byrne", colorist: "Glynis Wein", letterer: "John Costanza", editor: "Larry Hama", eraSlug: "claremont-era", readingOrderPosition: 4, isRequired: true, difficulty: "easy", tags: "team,classic", characterSlugs: ["cyclops", "storm", "wolverine", "colossus", "nightcrawler"], teamSlugs: ["x-men"], storyArcSlugs: ["second-genesis"] },
    { seriesSlug: "uncanny-x-men", issueNumber: "141", title: "Uncanny X-Men #141", description: "The beginning of the Dark Phoenix Saga.", releaseDate: new Date("1981-01-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Chris Claremont", artist: "John Byrne", colorist: "Glynis Wein", letterer: "John Costanza", editor: "Larry Hama", eventSlug: "dark-phoenix-saga", eraSlug: "claremont-era", readingOrderPosition: 5, isRequired: true, difficulty: "medium", tags: "event,dark-phoenix", characterSlugs: ["cyclops", "marvel-girl", "wolverine", "storm", "colossus", "nightcrawler"], teamSlugs: ["x-men"], storyArcSlugs: ["dark-phoenix"] },
    { seriesSlug: "uncanny-x-men", issueNumber: "142", title: "Uncanny X-Men #142", description: "The Dark Phoenix continues her rampage.", releaseDate: new Date("1981-02-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Chris Claremont", artist: "John Byrne", colorist: "Glynis Wein", letterer: "John Costanza", editor: "Larry Hama", eventSlug: "dark-phoenix-saga", eraSlug: "claremont-era", readingOrderPosition: 6, isRequired: true, difficulty: "medium", tags: "event,dark-phoenix", characterSlugs: ["cyclops", "dark-phoenix", "wolverine", "storm"], teamSlugs: ["x-men"], storyArcSlugs: ["dark-phoenix"] },
    { seriesSlug: "uncanny-x-men", issueNumber: "210", title: "Uncanny X-Men #210", description: "The start of the Mutant Massacre.", releaseDate: new Date("1986-10-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Chris Claremont", artist: "Rick Leonardi", colorist: "Glynis Wein", letterer: "Tom Orzechowski", editor: "Ann Nocenti", eventSlug: "mutant-massacre", eraSlug: "claremont-era", readingOrderPosition: 7, isRequired: true, difficulty: "medium", tags: "event,crossover", characterSlugs: ["cyclops", "marvel-girl", "wolverine", "storm", "colossus", "nightcrawler", "rogue", "mister-sinister"], teamSlugs: ["x-men", "new-mutants"], storyArcSlugs: ["mutant-massacre"] },
    { seriesSlug: "new-mutants", issueNumber: "46", title: "New Mutants #46", description: "The New Mutants are drawn into the Mutant Massacre.", releaseDate: new Date("1986-11-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Chris Claremont", artist: "Rob Liefeld", colorist: "Glynis Wein", letterer: "Tom Orzechowski", editor: "Ann Nocenti", eventSlug: "mutant-massacre", eraSlug: "claremont-era", readingOrderPosition: 8, isRequired: true, difficulty: "medium", tags: "event,crossover", characterSlugs: ["cannonball", "wolfsbane", "sunspot", "shadowcat", "wolverine", "mister-sinister"], teamSlugs: ["new-mutants"], storyArcSlugs: ["mutant-massacre"] },
    { seriesSlug: "x-factor", issueNumber: "10", title: "X-Factor #10", description: "X-Factor enters the Mutant Massacre.", releaseDate: new Date("1986-12-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Chris Claremont", artist: "Bob Budiansky", colorist: "Glynis Wein", letterer: "Tom Orzechowski", editor: "Bob Budiansky", eventSlug: "mutant-massacre", eraSlug: "claremont-era", readingOrderPosition: 9, isRequired: true, difficulty: "medium", tags: "event,crossover", characterSlugs: ["cyclops", "marvel-girl", "beast", "angel", "iceman", "mister-sinister"], teamSlugs: ["x-men"], storyArcSlugs: ["mutant-massacre"] },
    { seriesSlug: "uncanny-x-men", issueNumber: "265", title: "Uncanny X-Men #265", description: "The start of the X-Tinction Agenda crossover.", releaseDate: new Date("1990-08-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Chris Claremont", artist: "Ron Lim", colorist: "Glynis Oliver", letterer: "Tom Orzechowski", editor: "Bob Harras", eraSlug: "claremont-era", readingOrderPosition: 10, isRequired: true, difficulty: "medium", tags: "crossover", characterSlugs: ["cyclops", "wolverine", "storm", "colossus", "cannonball", "wolfsbane"], teamSlugs: ["x-men", "new-mutants"], storyArcSlugs: ["x-tinction-agenda"] },
    { seriesSlug: "new-mutants", issueNumber: "95", title: "New Mutants #95", description: "The New Mutants are captured on Genosha.", releaseDate: new Date("1991-03-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Chris Claremont", artist: "Rob Liefeld", colorist: "Glynis Oliver", letterer: "Tom Orzechowski", editor: "Bob Harras", eraSlug: "early-90s", readingOrderPosition: 11, isRequired: true, difficulty: "medium", tags: "crossover", characterSlugs: ["cannonball", "wolfsbane", "sunspot", "shadowcat", "cable"], teamSlugs: ["new-mutants"], storyArcSlugs: ["x-tinction-agenda"] },
    { seriesSlug: "x-men-vol2", issueNumber: "1", title: "X-Men #1 (1991)", description: "The launch of X-Men Vol. 2 with the Blue and Gold teams.", releaseDate: new Date("1991-10-01"), pageCount: 64, estimatedReadingTime: 30, writer: "Chris Claremont", artist: "Jim Lee", colorist: "Glynis Oliver", letterer: "Tom Orzechowski", editor: "Bob Harras", eraSlug: "early-90s", readingOrderPosition: 12, isRequired: true, difficulty: "easy", tags: "team,classic", characterSlugs: ["cyclops", "storm", "wolverine", "rogue", "gambit", "beast", "jubilee", "marvel-girl"], teamSlugs: ["x-men"], storyArcSlugs: [] },
    { seriesSlug: "uncanny-x-men", issueNumber: "300", title: "Uncanny X-Men #300", description: "A massive 64-page anniversary issue.", releaseDate: new Date("1993-05-01"), pageCount: 64, estimatedReadingTime: 30, writer: "Scott Lobdell", artist: "John Romita Jr.", colorist: "Dan Green", letterer: "Tom Orzechowski", editor: "Bob Harras", eraSlug: "early-90s", readingOrderPosition: 13, isRequired: true, difficulty: "medium", tags: "anniversary", characterSlugs: ["cyclops", "storm", "wolverine", "rogue", "gambit", "beast", "marvel-girl"], teamSlugs: ["x-men"], storyArcSlugs: [] },
    { seriesSlug: "new-x-men", issueNumber: "114", title: "New X-Men #114", description: "Grant Morrison's groundbreaking run begins.", releaseDate: new Date("2001-07-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Grant Morrison", artist: "Frank Quitely", colorist: "Chris Chuckry", letterer: "Richard Starkings", editor: "Joe Kelly", eraSlug: "morrison-era", readingOrderPosition: 14, isRequired: true, difficulty: "medium", tags: "morrison", characterSlugs: ["cyclops", "wolverine", "storm", "beast", "marvel-girl", "emma-frost", "colossus"], teamSlugs: ["x-men"], storyArcSlugs: [] },
    { seriesSlug: "new-x-men", issueNumber: "118", title: "New X-Men #118", description: "The terrifying reveal of the Weapon X program.", releaseDate: new Date("2001-11-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Grant Morrison", artist: "Frank Quitely", colorist: "Chris Chuckry", letterer: "Richard Starkings", editor: "Joe Kelly", eraSlug: "morrison-era", readingOrderPosition: 15, isRequired: true, difficulty: "hard", tags: "weapon-x,wolverine", characterSlugs: ["wolverine", "beast", "cyclops"], teamSlugs: ["x-men"], storyArcSlugs: [] },
    { seriesSlug: "new-x-men", issueNumber: "135", title: "New X-Men #135", description: "The devastating end of the Morrison era.", releaseDate: new Date("2003-04-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Grant Morrison", artist: "Frank Quitely", colorist: "Chris Chuckry", letterer: "Richard Starkings", editor: "Joe Kelly", eraSlug: "morrison-era", readingOrderPosition: 16, isRequired: true, difficulty: "hard", tags: "morrison", characterSlugs: ["cyclops", "wolverine", "storm", "beast", "marvel-girl", "emma-frost"], teamSlugs: ["x-men"], storyArcSlugs: ["here-comes-tomorrow"] },
    { seriesSlug: "house-of-x", issueNumber: "1", title: "House of X #1", description: "Mutants declare sovereignty on Krakoa.", releaseDate: new Date("2019-07-01"), pageCount: 40, estimatedReadingTime: 25, writer: "Jonathan Hickman", artist: "R.B. Silva", colorist: "Eden Studios", letterer: "Clayton Cowles", editor: "Jordan D. White", eraSlug: "dawn-of-x", readingOrderPosition: 17, isRequired: true, difficulty: "hard", tags: "hickman,krakoa", characterSlugs: ["cyclops", "wolverine", "magneto", "marvel-girl", "beast", "emma-frost"], teamSlugs: ["x-men"], storyArcSlugs: ["house-of-x"] },
    { seriesSlug: "powers-of-x", issueNumber: "1", title: "Powers of X #1", description: "The secret plan behind the Krakoan nation revealed.", releaseDate: new Date("2019-07-01"), pageCount: 40, estimatedReadingTime: 25, writer: "Jonathan Hickman", artist: "R.B. Silva", colorist: "Eden Studios", letterer: "Clayton Cowles", editor: "Jordan D. White", eraSlug: "dawn-of-x", readingOrderPosition: 18, isRequired: true, difficulty: "hard", tags: "hickman,krakoa", characterSlugs: ["magneto", "beast", "mister-sinister", "wolverine"], teamSlugs: ["x-men"], storyArcSlugs: ["powers-of-x"] },
    { seriesSlug: "marauders", issueNumber: "1", title: "Marauders #1", description: "Kate Pryde leads the Marauders as mutant smugglers.", releaseDate: new Date("2019-10-01"), pageCount: 40, estimatedReadingTime: 20, writer: "Gerry Duggan", artist: "Matteo Lolli", colorist: "Edgar Delgado", letterer: "Clayton Cowles", editor: "Jordan D. White", eraSlug: "dawn-of-x", readingOrderPosition: 19, isRequired: true, difficulty: "medium", tags: "krakoa", characterSlugs: ["shadowcat", "storm", "gambit", "rogue"], teamSlugs: ["x-men"], storyArcSlugs: [] },
    { seriesSlug: "excalibur", issueNumber: "1", title: "Excalibur #1", description: "A new Excalibur forms to protect the magical aspects of mutantkind.", releaseDate: new Date("2019-12-01"), pageCount: 40, estimatedReadingTime: 20, writer: "Tini Howard", artist: "Marcus To", colorist: "Eden Studios", letterer: "Clayton Cowles", editor: "Jordan D. White", eraSlug: "dawn-of-x", readingOrderPosition: 20, isRequired: true, difficulty: "medium", tags: "krakoa,magic", characterSlugs: ["gambit", "rogue", "apocalypse"], teamSlugs: ["x-men"], storyArcSlugs: [] },
    { seriesSlug: "x-force-vol6", issueNumber: "1", title: "X-Force #1", description: "The black ops team returns as Krakoa's secret weapon.", releaseDate: new Date("2019-11-01"), pageCount: 40, estimatedReadingTime: 20, writer: "Benjamin Percy", artist: "Joshua Cassara", colorist: "Dean White", letterer: "Clayton Cowles", editor: "Jordan D. White", eraSlug: "dawn-of-x", readingOrderPosition: 21, isRequired: true, difficulty: "hard", tags: "krakoa,dark", characterSlugs: ["wolverine", "domino", "cable", "wolfsbane"], teamSlugs: ["x-force"], storyArcSlugs: [] },
    { seriesSlug: "marauders", issueNumber: "16", title: "Marauders #16", description: "The Hellfire Gala leads to the Inferno event.", releaseDate: new Date("2021-12-01"), pageCount: 40, estimatedReadingTime: 20, writer: "Gerry Duggan", artist: "Matteo Lolli", colorist: "Edgar Delgado", letterer: "Clayton Cowles", editor: "Jordan D. White", eraSlug: "x-of-swords", readingOrderPosition: 22, isRequired: true, difficulty: "hard", tags: "krakoa,inferno", characterSlugs: ["shadowcat", "storm", "gambit", "rogue", "wolverine", "magneto"], teamSlugs: ["x-men"], storyArcSlugs: ["inferno-2021"] },
    { seriesSlug: "immortal-x-men", issueNumber: "1", title: "Immortal X-Men #1", description: "The inner circle of the Quiet Council faces political intrigue.", releaseDate: new Date("2022-02-01"), pageCount: 40, estimatedReadingTime: 20, writer: "Kieron Gillen", artist: "Michele Bandini", colorist: "Eden Studios", letterer: "Clayton Cowles", editor: "Jordan D. White", eraSlug: "reign-of-x", readingOrderPosition: 23, isRequired: true, difficulty: "hard", tags: "krakoa,politics", characterSlugs: ["magneto", "apocalypse", "mister-sinister", "beast", "marvel-girl"], teamSlugs: ["x-men"], storyArcSlugs: [] },
    { seriesSlug: "new-x-men", issueNumber: "146", title: "New X-Men #146", description: "The shocking finale of Grant Morrison's run.", releaseDate: new Date("2004-04-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Grant Morrison", artist: "Frank Quitely", colorist: "Chris Chuckry", letterer: "Richard Starkings", editor: "Joe Kelly", eraSlug: "post-morrison", readingOrderPosition: 24, isRequired: true, difficulty: "hard", tags: "morrison", characterSlugs: ["cyclops", "wolverine", "beast", "marvel-girl", "emma-frost"], teamSlugs: ["x-men"], storyArcSlugs: ["house-of-m"] },
    { seriesSlug: "astonishing-x-men", issueNumber: "1", title: "Astonishing X-Men #1", description: "The series relaunched after House of M with Joss Whedon and John Cassaday.", releaseDate: new Date("2004-09-01"), pageCount: 36, estimatedReadingTime: 15, writer: "Joss Whedon", artist: "John Cassaday", colorist: "Laura Martin", letterer: "Richard Starkings", editor: "Nick Lowe", eraSlug: "post-morrison", readingOrderPosition: 25, isRequired: true, difficulty: "medium", tags: "post-morrison", characterSlugs: ["cyclops", "wolverine", "beast", "marvel-girl", "emma-frost", "shadowcat"], teamSlugs: ["x-men"], storyArcSlugs: ["decimation"] },
  ];

  const comics: { id: string; title: string }[] = [];
  for (const c of comicsData) {
    const seriesRecord = series.find(s => s.slug === c.seriesSlug)!;
    const event = c.eventSlug ? events.find(e => e.slug === c.eventSlug) : null;
    const era = eras.find(e => e.slug === c.eraSlug)!;

    const comic = await prisma.comic.create({
      data: {
        seriesId: seriesRecord.id,
        issueNumber: c.issueNumber,
        title: c.title,
        description: c.description,
        releaseDate: c.releaseDate,
        coverImage: c.coverImage,
        pageCount: c.pageCount,
        estimatedReadingTime: c.estimatedReadingTime,
        marvelUnlimitedUrl: c.marvelUnlimitedUrl,
        isRequired: c.isRequired,
        isCanon: true,
        isAlternateUniverse: c.isAlternateUniverse ?? false,
        difficulty: c.difficulty,
        tags: c.tags,
        collectedIn: c.collectedIn,
        eventId: event?.id ?? null,
        eraId: era.id,
        readingOrderPosition: c.readingOrderPosition,
      },
    });
    comics.push(comic);

    for (const charSlug of c.characterSlugs) {
      const char = characters.find(ch => ch.slug === charSlug);
      if (char) {
        await prisma.comicCharacter.create({ data: { comicId: comic.id, characterId: char.id } });
      }
    }

    for (const teamSlug of c.teamSlugs) {
      const team = teams.find(t => t.slug === teamSlug);
      if (team) {
        await prisma.comicTeam.create({ data: { comicId: comic.id, teamId: team.id } });
      }
    }

    for (const arcSlug of c.storyArcSlugs) {
      const arc = storyArcs.find(sa => sa.slug === arcSlug);
      if (arc) {
        await prisma.comicStoryArc.create({ data: { comicId: comic.id, storyArcId: arc.id } });
      }
    }
  }
  console.log(`Created ${comics.length} comics`);

  // Create demo user
  const demoUser = await prisma.user.create({
    data: {
      name: "Demo User",
      email: "demo@xmen.com",
    },
  });
  console.log(`Created demo user: ${demoUser.email}`);

  // Sample reading progress
  await prisma.userReadingProgress.createMany({
    data: [
      { userId: demoUser.id, comicId: comics[1].id, status: "completed", startedAt: new Date("2024-01-01"), completedAt: new Date("2024-01-02"), pagesRead: 68 },
      { userId: demoUser.id, comicId: comics[2].id, status: "reading", startedAt: new Date("2024-01-03"), completedAt: null, pagesRead: 20 },
    ],
  });

  // Sample favorites
  await prisma.userFavorite.create({ data: { userId: demoUser.id, comicId: comics[1].id } });

  // Sample notes
  await prisma.userNote.create({ data: { userId: demoUser.id, comicId: comics[1].id, content: "This is where the modern X-Men begins!" } });

  // Sample ratings
  await prisma.userRating.create({ data: { userId: demoUser.id, comicId: comics[1].id, rating: 5 } });

  // Reading lists
  const readingList = await prisma.readingList.create({
    data: {
      userId: demoUser.id,
      name: "Essential X-Men",
      description: "The must-read comics for any X-Men fan.",
      isPublic: true,
      items: {
        create: [
          { comicId: comics[0].id, sortOrder: 1 },
          { comicId: comics[1].id, sortOrder: 2 },
          { comicId: comics[2].id, sortOrder: 3 },
        ],
      },
    },
  });

  // Achievements
  const achievements = await prisma.$transaction([
    prisma.achievement.create({ data: { name: "First Steps", slug: "first-steps", description: "Read your first X-Men comic", icon: "📖", requirement: "read_1_comic", sortOrder: 1 } }),
    prisma.achievement.create({ data: { name: "X-Men Fan", slug: "x-men-fan", description: "Read 10 X-Men comics", icon: "🔥", requirement: "read_10_comics", sortOrder: 2 } }),
    prisma.achievement.create({ data: { name: "Dark Phoenix Complete", slug: "dark-phoenix-complete", description: "Complete the Dark Phoenix Saga", icon: "🔥", requirement: "complete_dark_phoenix", sortOrder: 3 } }),
    prisma.achievement.create({ data: { name: "Claremont Era Master", slug: "claremont-era-master", description: "Complete all Claremont Era comics", icon: "👑", requirement: "complete_claremont_era", sortOrder: 4 } }),
    prisma.achievement.create({ data: { name: "Krakoa Expert", slug: "krakoa-expert", description: "Read all Krakoa era comics", icon: "🌿", requirement: "complete_krakoa_era", sortOrder: 5 } }),
  ]);

  // Award first achievement
  await prisma.userAchievement.create({
    data: { userId: demoUser.id, achievementId: achievements[0].id },
  });

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
