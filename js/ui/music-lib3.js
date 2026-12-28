// =====================================================================================
//  Music database, set 3: 13 Genres, 17 Concepts and 16 Lyrics themes (second set of theater-stage songs).
//  Entries that already exist (Emotional Ballad, Adventure Pop, Uplifting Ballad, lyrics "Confession") are not repeated.
//  Same format as music-lib.js; loads before music2.js, which adds the entries to GENRES / CONCEPTS / LY_THEMES.
// =====================================================================================
MU_G.push(...`Cynical Dance Pop|dance|.4|8|Upbeat dance pop with a cool, sarcastic edge and a chorus that says no.
Motivational Anthem|pop|.6|7|A mid-tempo anthem that starts quietly and ends with everyone singing at full voice.
Energetic Motivational Pop|pop|.4|8|Fast, sunny pop with claps and shouts that push you to stretch a little further.
Emotional Mid-tempo Pop|pop|.65|5|Mid-tempo pop with an aching melody, honest vocals and a steady beat.
Upbeat Breakup Pop|pop|.45|8|A bright, driving beat for a goodbye said with your head held high.
Cute Sweet Pop|pop|.5|6|Light, colourful pop with sparkling bells and a melody as sweet as candy.
Funny Pop|idol|.4|7|Comical pop with odd sounds, silly calls and a chorus you cannot sing with a straight face.
Melancholic Mid-tempo|ballad|.65|5|A restrained mid-tempo song in a minor key that sways between holding on and letting go.
Energetic Youth Pop|idol|.35|9|Racing guitars, flashing synths and choreography that never slows down.
Warm Ballad|ballad|.8|4|A soft, close ballad with gentle strings that feels like being held.
Rock Anthem|rock|.5|9|Loud guitars, pounding drums and a chorus made for raised fists.
Mid-tempo Reflective Pop|pop|.6|5|Thoughtful mid-tempo pop with a cool groove and half-spoken lines.
Upbeat Pop|pop|.5|8|Fast, cheerful pop with bouncy drums, bright synths and a chorus that lifts the mood at once.`.split('\n').map(l=>{const[n,f,v,i,d]=l.split('|');return{n,f,vw:+v,int:+i,d}}));
MU_C.push(...`No Fake Romance|cool|Turning away from a kiss that comes too soon and waiting for a love that is real.
Undying Dream|emotional|A lone figure in a rushing crowd who refuses to let her dream die.
One Centimeter Away|energy|Up on tiptoe, arm stretched out, with the treasure just one centimeter away.
Love over Pride|romance|Dropping all pride for someone as free and unpredictable as a stray cat.
Strong Goodbye|cool|Wiping the tears, turning around and walking off cooler than before.
First Jelly Beans|cute|A handful of colourful jelly beans that taste like a very first crush.
Banana Next Door|cute|Bright yellow, a little strange and very lovable: the banana living next door.
Memory Dilemma|dark|A maze of old photographs where every way out leads back to the same person.
Confession|romance|One spotlight, one deep breath and the words kept inside for so long.
Into the Forest|season|Leaving the noisy city behind to explore a deep green forest together.
Lightning of Youth|energy|A sudden flash across the sky, as wild and electric as being young.
Life Is Wonderful|emotional|Joy and sorrow side by side in one warm light, all of it worth living for.
Blanket of Love|pure|Wrapped up in someone's kindness on the coldest night of the year.
Life Is Rock|cool|Sweat, noise and leather: living every day like the loudest song of the night.
Fifty Percent|elegant|Half light, half shadow: a heart that has only been given halfway.
Heart with a Cold|emotional|A feverish, lonely night when the heart itself has caught a cold.
Unforgiving Heroine|cool|A strong, ice-cold woman who has folded away her broken angel wings and will not forgive the love that betrayed her.`.split('\n').map(l=>{const[n,f,d]=l.split('|');return{n,f,d}}));
MU_L.push(...`Not That Kind of Romance|love|Almost swept away by a shallow love, she stops the hurried kiss: no romance until it is the real thing.
Don't Let the Dream Die|dream|Lost in the crowd, she remembers the night friends spread out a map of the future, and gets up to walk again.
Just One Centimeter More|dream|The treasure is within reach; stand on tiptoe and stretch, because giving up now would end it right here.
Waiting for a Stray Cat|love|Chase and they run away, yet she keeps waiting without a glance in return, because loving means giving up pride.
Bye-Bye with a Smile|farewell|It hurts and the tears fall, but she says goodbye with confidence, ready to forget and become a cooler self.
Taste of a First Crush|love|Liking someone for the first time is sweet and colourful, like tasting your very first jelly bean.
The Strange Neighbor|fun|A funny story about a neighbor who is just like a banana, and an odd friendship that is hard not to love.
Forget or Remember|heart|Wanting to forget and wanting to remember at the same time, with no way to choose between them.
Escape to the Forest|season|Let's leave the busy city and walk into the forest, where the wind and the trees are waiting.
Struck by Youth|youth|A thrill that hits like lightning: too bright, too fast and impossible to stop while you are young.
Glad to Be Alive|life|There are happy days and painful days, and still, being alive is a wonderful thing.
Wrapped in Your Love|love|Your love covers me like a blanket on a cold night and keeps every worry outside.
Live It Loud|life|Life is as fierce and noisy as a rock song, so turn it up and live with everything you have.
Only Half My Heart|love|Still unsure, she gives only fifty percent and wonders what it would take to give the rest.
Night of a Feverish Heart|heart|Tonight the heart aches and shivers as if it had a cold, longing for a little warmth.
No Confession Needed|heart|He betrayed her again and again. Now he kneels in the rain, but she is not his mother and will not comfort him: no confession, no apology, not until this love has gone cold and rusted away.`.split('\n').map(l=>{const[n,f,d]=l.split('|');return{n,f,d}}));
