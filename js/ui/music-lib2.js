// =====================================================================================
//  Music database, set 2: 13 Genres, 13 Concepts and 13 Lyrics themes (theater-stage songs).
//  Line n of the three lists belongs together. Same format as music-lib.js; loads before
//  music2.js, which adds the entries to GENRES / CONCEPTS / LY_THEMES.
// =====================================================================================
MU_G.push(...`Youth Friendship Pop|idol|.55|6|Mid-tempo pop with warm harmonies, made for classmates singing side by side.
Playful Idol Pop|idol|.4|8|Upbeat, mischievous idol pop full of calls, jumps and daydream energy.
Crush Pop|pop|.55|6|Cute, light pop whose melody grows a little warmer each time, like a slowly blooming crush.
Emotional Ballad|ballad|.85|5|A slow, tender ballad that builds from a whisper to a tearful final chorus.
Dramatic Pop|pop|.5|8|Passionate pop in a minor key, with sweeping strings and intense vocals.
Dreamy Motivational Pop|pop|.6|7|Soaring melodies and airy sounds that make you feel you could fly.
Playful Waltz|classic|.55|5|A quirky three-beat dance with clattering percussion and a wink.
Chaotic Idol Pop|idol|.35|9|Fast, noisy, wonderfully silly idol pop that never stops spinning.
Christmas Pop|pop|.55|6|Festive pop with sleigh bells, bright choirs and a cosy winter glow.
Adventure Pop|pop|.4|8|Energetic pop with galloping drums and shout-along choruses for setting sail.
Graduation Ballad|ballad|.75|5|A bittersweet ballad of piano and choir for the last day of school.
Determined Pop|pop|.45|9|Powerful, driving pop with sharp choreography and an unshakable chorus.
Uplifting Ballad|ballad|.75|6|A hopeful ballad that opens up like a wide sky in its final chorus.`.split('\n').map(l=>{const[n,f,v,i,d]=l.split('|');return{n,f,vw:+v,int:+i,d}}));
MU_C.push(...`Walking Together|pure|Classmates leaving the sunset classroom side by side, towards a world they do not know yet.
Imaginary Paradise|fantasy|Closing your eyes and escaping into a paradise that exists only in your head.
Transfer Student|pure|A new face in the classroom who slowly becomes impossible to ignore.
Tearful Smile|emotional|Seeing someone precious off with a smile while the tears will not stop.
Passionate Devotion|dark|A love as intense as a prayer, burning in candlelight and deep red.
Pegasus|fantasy|White wings, open sky and someone who flies freer than anyone else.
Skeleton Waltz|energy|Funny little bones that rattle, twirl and bow in a midnight waltz.
Spinning Heart|cute|Dizzy colours and round-and-round moves for a heart that cannot stand still.
Christmas Town|season|A whole town filled with lights, presents and happy memories.
Pirates of the Stage|energy|A pirate crew that sails the theater and steals the hearts of the audience.
Unspoken Graduation|emotional|Holding a diploma and a confession that was never made.
Bloom and Fall|cool|Blooming with full force and falling beautifully, like petals in a storm.
Miracle Meadow|season|A windy green meadow where something wonderful is about to happen.`.split('\n').map(l=>{const[n,f,d]=l.split('|');return{n,f,d}}));
MU_L.push(...`After the School Bell|friend|The bell has rung but nobody wants to go home; friends share their dreams, worries and hopes in the evening light.
Love in My Head|love|Imagined dates, ice cream and a kiss with someone from the station: in a daydream nobody can turn you down.
The Seat Next to Mine|love|At first just an ordinary classmate at the next desk, then the only one you look at.
Smiling Through Tears|farewell|Waving softly to someone who is leaving, and standing still until being alone feels normal.
Burning Devotion|love|Giving everything to one love, with a faith that nothing can shake.
Admiring You from Afar|love|Watching someone beautiful and free, and longing to follow wherever they fly.
A Silly Dance|fun|Take my hand and dance; it does not have to be graceful, only fun.
Heart in a Spin|fun|Feelings go round and round, so confused and so much fun at the same time.
Endless Christmas|season|Christmas is everywhere in town and in our memories; let it never end.
Stealing Hearts on Stage|dream|Tonight we come for one treasure only: the heart of everyone in the audience.
Graduating from a Crush|heart|Leaving school and a long-kept one-sided love behind on the same day.
Living to the Fullest|life|Bloom with all your strength while you can, and leave without regret.
A Miraculous Encounter|life|Out of the whole wide world we met here, and that alone is a miracle.`.split('\n').map(l=>{const[n,f,d]=l.split('|');return{n,f,d}}));
