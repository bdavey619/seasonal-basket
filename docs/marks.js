// Common field guide for the cover and the Borrego light study.
// Each entry pairs a visible clue with a place, a season and a question to try together.
window.fieldMarks={
coast:[
['California mussel','Can you find the sea’s old waterline?','A dark stripe follows the ledge. As the tide drops, these ribbed shells close around a little seawater. Watch how much of the stripe appears on a December afternoon.','Windansea bluff · Falling tide','outside/#reef','Lower the tide'],
['Brown pelican','How far can it go without a flap?','Find the long bill and tucked neck just above a winter swell. Watch the bird rise as the wave rises. On a smooth swell, one bird after another can trace the same invisible line.','Windansea bluff · Watch the breakers','https://www.allaboutbirds.org/guide/brown_pelican/overview','Meet the pelican'],
['Ochre sea star','Can a purple star be ochre?','Look for a network of pale bumps across five thick arms. This species comes in purple and orange. December’s low tides can reveal them near mussels. Watch from above and leave them in place.','La Jolla · Rocky shore at low tide','outside/#reef','Compare tides'],
['Giant kelp','Where are the little balloons?','After a winter swell, look along the high-water line for a golden ribbon. The pear-shaped float at the base of each blade helps lift it toward sunlight. How many can you trace along one strand?','La Jolla Shores · Upper beach','https://www.montereybayaquarium.org/animals-the-ocean/ecosystems/kelp-forest','Visit a kelp forest']],
valleys:[
['Navel orange','Can the peel tell you when it’s sweet?','Cool nights bring out the orange in the rind. The juice keeps its own calendar. Ask a grower for a taste of two December navels and guess which is sweeter before you try them.','Escondido · Market stall','navel-oranges/','Meet the navel'],
['Fuyu persimmon','Which one crunches like an apple?','Look for the squat orange fruit with a leafy cap among the last of the autumn harvest. A firm Fuyu can be sweet. Ask the grower to point out the longer Hachiya, which needs to soften first.','Escondido · Fruit stand'],
['Hass avocado','Which one is ready for toast?','Look for pebbly skin. Avocados ripen after picking. A cool winter kitchen can slow things down. Set two on the counter and compare how gently they yield in your palm each morning.','Escondido · Produce aisle'],
['Olive','Can a breeze change the color of a tree?','Look for narrow leaves with silvery undersides. A whole row can shimmer in low winter light. Can you follow the wind down a row of trees?','Escondido · From a public path beside a grove']],
foothills:[
['Acorn woodpecker','Can you find the pantry before the bird?','Look for rows of holes plugged with acorns. A family shares this winter store, called a granary. Listen for a laugh, then look up for a red cap and a pale eye.','Flinn Springs County Park · Oak grove','https://www.allaboutbirds.org/guide/acorn_woodpecker/sounds','Hear the call'],
['Toyon','Who comes for the red berries?','In December bright clusters stand out against dark, saw-edged leaves. The fruit is a winter meal for birds. Which bird gets there first? Leave the fruit for visitors with wings.','Alpine · Chaparral edges'],
['Manzanita','Can you find a tree the color of cinnamon?','Follow a smooth red branch to its tip. Some manzanitas start flowering in winter. Look for tiny white or pink bells, or the buds that will open later.','Alpine · Sunny trail margins'],
['Coast live oak','What stayed green after the acorns fell?','Small cupped leaves stay green through winter. Look below them for narrow acorns. Can you match a long, pointed acorn to one of the empty shallow caps? Leave them for the birds.','Flinn Springs County Park · Under the oaks']],
mountains:[
['Morning frost','Where does winter linger?','On a clear cold night, blades of grass can freeze even when the air above them stays a little warmer. After sunrise, find the last white fringe along a shadow. Which patch will melt next?','Lake Cuyamaca · Morning path','https://www.weather.gov/arx/why_frost','Why frost forms'],
['California black oak','Can you name a tree by what it dropped?','Search the December leaf litter for a bronze leaf with deep cuts and pointed tips. Trace its outline in the air. Can you find another with the same number of lobes?','Cuyamaca · Oak woodland'],
['Steller’s jay','Which patch of blue just moved?','A blue body disappears into the pines. A tall black crest gives it away. In the gaps left by fallen oak leaves, see if you can follow a jay from branch to branch.','Cuyamaca · Pine and oak forest','https://www.allaboutbirds.org/guide/Stellers_Jay/sounds','Listen for the jay'],
['Mule deer','Can you spot the ears first?','Against dry winter grass, a still deer can almost disappear. From a distance, watch for two tall ears turning toward different sounds. What do you hear if you stand still too?','Cuyamaca · Meadow edge in daylight']],
desert:[
['Ocotillo','Did the rain leave a clue?','Look for long, thorny canes. After winter rain they can grow tiny leaves in days and shed them again as the ground dries. Find a cane in leaf before looking for the red flowers of spring.','Visitor center garden · After rain','https://www.nps.gov/jotr/learn/nature/ocotillo.htm','See the leaves'],
['Creosote','What does rain smell like here?','Look for paired leaflets like pages of a little book. Damp winter air brings out a sharp, tarry scent. Can you smell the shrub before you spot it?','Anza-Borrego · Garden loop','https://www.nps.gov/orpi/learn/nature/treesandshrubs.htm','Recognize the shrub'],
['Bighorn','Which rock just moved?','Scan a sunlit slope with binoculars. A ram’s curled horns can catch the low winter light while his coat blends into the rocks. Stay far back and let the animal move first.','Borrego Springs · Rocky slopes'],
['Cholla','Where did the gold come from?','From the path, find a cactus against a dark hillside. Low afternoon light catches the spines while the stem stays in shadow. Can you see the bright outline change as you walk?','Anza-Borrego · Late afternoon','long-shadows/#light','Move the sun']]
}

// Cover and guide use identical illustrations and crop coordinates.
window.markArt=(place,i,prefix='')=>{
 if(i===4){
   const slot=['coast','valleys','foothills','mountains','desert'].indexOf(place)
   return 'background-image:url('+prefix+'routines.webp);background-size:300% 200%;background-position:'+slot%3*50+'% '+(slot<3?0:100)+'%'
 }
 const frame=place==='desert'?i:Object.keys(fieldMarks).indexOf(place)
 const sheet=place==='desert'?'long-shadows/species.webp':i?'marks'+i+'.webp':'encounters.webp'
 const y=i===2&&place!=='desert'?46.8:50
 const pos=(frame%2?100:0)+'% '+(frame<2?0:100)+'%'
 return 'background-image:url('+prefix+sheet+');background-position:'+pos+';background-size:200% '+(frame<2?10000/y:10000/(100-y))+'%'
}

// Keep original plate numbers stable for bookmarked field marks.
window.fieldMarks.coast.push(["The Shack", "Who left a hole in the roof?", "Look along the north end of the palm roof for daylight between the poles. Windansea’s caretakers open a section for winter so storm waves can pass through with less strain on the shelter. Can you spot where the thatch stops?", "Windansea · From the bluff", "https://lajolla.ca/news/town-enhancements/windansea-shack-receives-springtime-refresh/", "Meet the caretakers"])
window.fieldMarks.valleys.push(["Orange crate", "Why is one orange cut open?", "At a December stall, look for a navel split into tasting wedges beside the whole fruit. As the winter crop comes in, the grower can show you something the color of the peel leaves out. Ask which grove the sample came from.", "Escondido · Farmers market", "navel-oranges/", "Meet the navel"])
window.fieldMarks.foothills.push(["Picnic table", "Which seat would you take in July?", "At Flinn Springs, look for a picnic bench with one end in sunlight. The low December sun can slip under the oak canopy and warm a seat that’s prized for shade in summer. Where would you unpack lunch today?", "Flinn Springs County Park · Noon", "https://www.sdparks.org/content/sdparks/en/park-pages/FlinnSprings.html", "Find the picnic groves"])
window.fieldMarks.mountains.push(["Pie box", "How do you carry an orchard home?", "Watch for the flat boxes coming out of Julian’s bakeries. In December, after the main apple picking season, the scent of warm fruit still escapes when someone lifts a lid. Which shop makes the pie you would bring to dinner?", "Julian · Main Street", "https://visitjulian.com/apple-pie/", "Julian’s pie shops"])
window.fieldMarks.desert.push(["Steel serpent", "Can the sun finish a sculpture?", "Ricardo Breceda’s metal serpent disappears into the sand and rises again in sections. In the low December light, its spines draw a second, longer creature on the ground. Do any of the shadows meet?", "Galleta Meadows · Borrego Springs, late afternoon", "https://underthesunfoundation.org/", "Find the Sky Art map"])
