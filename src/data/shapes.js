// The seven story shapes. `d` is the line, `dots` are the moments a speaker labels.
export const shapes = [
  { name: 'The Timeline', d: 'M16 70H224', dots: [[30,70],[84,70],[148,70],[210,70]],
    line: 'The moments, in order.', good: 'One episode: a crisis, a launch, a single decision.', labels: 'Day one, first real customer, the phone call that changed things, where we are now' },
  { name: 'The Meandering Path', d: 'M18 116C40 20 92 10 100 62S56 134 118 122S140 30 176 46S196 92 222 24', dots: [[18,116],[100,62],[118,122],[176,46],[222,24]],
    line: 'A wandering route that gets somewhere.', good: 'Founders who came from somewhere unexpected.', labels: 'Where I started, the wrong turn, met the right person, here now' },
  { name: 'The Plateau Steps', d: 'M14 120H68V88H122V56H176V24H226', dots: [[68,120],[122,88],[176,56],[226,24]],
    line: 'Growth in bursts, long flat bits between.', good: 'Businesses that moved because of one hire, deal or lucky break.', labels: 'Early plateau, first step change, stuck again, the catalyst' },
  { name: 'The Ups and Downs', d: 'M14 84C34 84 40 22 62 22S88 120 112 120S138 38 158 38S180 100 194 100S212 34 226 20', dots: [[62,22],[112,120],[158,38],[194,100],[226,20]],
    line: 'Big wins, bigger losses, and back.', good: 'Anyone whose business has nearly gone under more than once.', labels: 'Best year ever, lost our biggest client, rebuilt from scratch, nearly went under' },
  { name: 'The Squiggle', d: 'M14 70L50 22L34 118L86 38L50 98L112 18L74 122L128 54L102 106L148 56L138 86L168 70H226', dots: [[14,70],[112,18],[102,106],[226,70]],
    line: 'Chaos that slowly finds its direction.', good: 'Early years that felt barely under control.', labels: 'Starting point, thought about quitting, found our niche, started to feel real' },
  { name: 'The Dunning-Kruger', d: 'M14 122C36 122 38 20 58 20S84 114 112 114S160 60 226 44', dots: [[14,122],[58,20],[112,114],[226,44]],
    line: 'Early confidence, the crash, the slow climb.', good: 'Learning the hard way how much you did not know.', labels: 'Know nothing, peak confidence, first signs of trouble, the slow climb' },
  { name: 'The Pivot', d: 'M14 112H122L212 22', dots: [[14,112],[68,112],[122,112],[212,22]],
    line: 'Hard in one direction, then a sharp turn.', good: 'Killing something that worked to do something better.', labels: 'The original plan, growing well, made the call, what we became' },
];
