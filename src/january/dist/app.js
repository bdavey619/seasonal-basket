const $=s=>document.querySelector(s), modal=$('dialog')
const data=[
['Fennel','Crisp to silky','Choose a firm, pale bulb with tight layers. The bulb is dinner. The feathery tips are your garnish.','Cut off the stalks, halve the bulb lengthwise and trim the tough triangle at the base. Slice across the layers as thinly as you can. Taste a raw sliver. Save another to compare after cooking.','Keep the bulb in a bag in the crisper. Wrap the fronds in a damp towel and use them first.'],
['Mandarins','Peel to juice','Lift two of the same size. Take the heavier one for juice. A loose jacket is normal on a satsuma.','Wash and dry the fruit. Before peeling, grate just the orange surface over warm rice. Smell your hands. Those oils bring a different kind of citrus flavor than the juice in the pan.','Keep whole fruit dry and refrigerated. Set one out before dinner for a fragrant snack.'],
['Broccolini','Stem to tip','Look for taut stems and tight green buds. If you find regular broccoli instead, slice the peeled stalk into thin coins and cut the crown into small florets.','Split thicker stems lengthwise. Lay the flat sides against a hot skillet and leave them alone long enough to darken. Then add a splash of water and cover to soften the centers.','Refrigerate unwashed in a loose bag. Cook this one early in the week.'],
null,

null,

['Charred broccolini & white bean toasts','About 25 min · Serves 2','Two open-faced toasts per person. Toast the bread at the last minute so the edges crackle under the warm bean mash. Use a wide lidded skillet and a toaster.',{'Broccolini, oz':8,'Cannellini beans (15 oz cans)':1,'Large sourdough slices (½ inch thick)':4,'Garlic cloves':2,'Olive oil, tbsp':2,'Finely grated Parmesan, tbsp':4,'Lemons':0.5,'Salt':0},[
'Rinse and dry the broccolini and lemon. Trim woody ends, split thick stems lengthwise and cut into 1-inch pieces. Drain and rinse the beans. Mince the garlic. Zest half a lemon and squeeze 2 tsp juice.',
'Heat 1 tbsp oil in a 12-inch skillet over medium-high. Spread the broccolini in one layer, flat sides down. Leave for 2–3 minutes until the stems have brown patches. Lower the heat, carefully add 2 tbsp water and cover for 2–3 minutes. A fork should slip into the thickest stem with slight resistance. Uncover, let the water evaporate and transfer to a plate.',
'Over medium-low heat, add the remaining oil and garlic. Stir until fragrant, about 30 seconds. Add beans and ¼ cup water. Simmer 4–5 minutes, mashing about half the beans against the pan. Meanwhile, toast the bread until crisp on both sides.',
'Take the beans off the heat. Stir in the zest, juice and half the Parmesan. Taste before adding salt. Divide among four toasts and top with broccolini and the rest of the cheese. Serve right away.'],'Drag a spoon through the mash. If water pools in the track, cook another minute so the bread stays crisp. If the mash crumbles, stir in a spoonful of warm water.'],
['Mandarin sparkle','3 min · Alcohol-free','A fragrant twist of peel does most of the work.',{Mandarins:2,'Sparkling water, oz':5,'Ice':0},['Wash the fruit. Cut a strip of peel, then squeeze both mandarins into a tall glass.','Add ice and cold sparkling water. Stir once. Twist the peel orange side down over the glass and drop it in.'],'Hold the peel near the light as you twist. The fine mist you see is the aroma you smell before the first sip.'],
['Rosemary lowball','4 min · With gin','Piney rosemary and a soft citrus finish.',{Mandarins:1,'Rosemary sprigs':1,'Gin, oz':1.5,'Sparkling water, oz':2,Ice:0},['Press a washed sprig of culinary rosemary gently between your palms.','Fill a short glass with ice. Add gin and the juice of one mandarin. Stir, top with sparkling water and tuck the sprig beside the rim.'],'Keep the rosemary close to your nose. Crushing it into the drink can overpower the fruit.'],
['Rosemary on the balcony','Full sun · Culinary herb','Start with one small culinary rosemary plant. Brush the tips and smell your fingers before you choose it.','Give it a pot with drainage holes, a little wider than the nursery pot. Use free-draining potting mix and keep the stem at its original soil level. Water thoroughly and let it drain.','Find the sunniest spot on your balcony. Check the mix before watering, especially after winter rain. Let the top couple of inches dry first. Snip a green tip above a pair of leaves and leave the woody stems alone.']
]
data[10]=['Green cabbage','Slaw to skillet','Look for a tight head that feels heavy. Check the trimmed weight in your basket before shopping.','Quarter the head through the stem and cut out the hard core. Shave thin threads for tacos or salad. Cut wider ribbons to brown in a skillet.','Wrap the cut face and refrigerate. Keep the unused wedge whole until you need it.']

data[13]=['Fennel, mandarin & olive salad','Sicily · 10 min · Serves 2 as a side','A winter salad built on three contrasts. Sweet citrus, salty olives and raw fennel that snaps between your teeth.',{'Fennel bulb (about 12 oz)':0.5,'Mandarins':2,'Pitted black olives':8,'Olive oil, tbsp':1,'Salt':0},[
'Wash the produce. Save the fronds, trim the tough core and slice half a fennel bulb as thinly as possible across the layers.',
'Juice half a mandarin into a bowl. Whisk 1 tbsp of that juice with the oil. Peel the remaining fruit and separate the segments.',
'Toss the fennel through the dressing. Fold in the segments and torn olives. Taste with an olive before adding any salt. Finish with the fronds.'],'Try a forkful with an olive, then one without. That little bit of brine makes the fruit taste sweeter.']
data[14]=['Mandarin yogurt bowls','Breakfast · 5 min · Serves 2','A little of the peel gives plain yogurt a bright perfume.',{'Plain Greek yogurt, cups':1.5,'Mandarins':2,'Honey, tsp':2},['Wash and dry the fruit. Grate a little zest over the yogurt and divide between bowls.','Peel and separate the mandarins. Top the yogurt with fruit and a drizzle of honey.'],'Stop at the orange layer. The white pith underneath can taste bitter.']
data[15]=['Crunchy cabbage & apple cups','Snack · 5 min · Serves 2','A crisp, sweet bite for the last few leaves.',{'Green cabbage, trimmed oz':2,'Apples':1,'Lemons':0.5,'Salt':0},['Wash the leaves, apple and lemon. Cut the cabbage into palm-sized cups. Core and thinly slice the apple.','Layer apple slices into each cup. Squeeze over a little lemon and add a pinch of salt. Fold and eat.'],'Choose flexible inner leaves. Cut out the stiff rib if it keeps the cup from folding.']
const sourceNotes={}
function dish(i,title,time,lead,items,method,lesson,source,adapt){
data[i]=[title,'About '+time+' min · '+([39,40].includes(i)?'Alcohol-free':'Serves 2'),lead,items,method.split('|'),lesson]
if(source)sourceNotes[i]='<p><a href="'+source+'">Cooking reference ↗</a> '+adapt+'</p>'
}
const safetyUrl="https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"

dish(28,'Carrot cake oats',15,'Warm cinnamon oats with fine threads of sweet carrot.',{Carrots:1,'Rolled oats, cups':1,'Milk, cups':2,'Ground cinnamon, tsp':0.5,'Honey, tsp':2},
'Finely grate a medium carrot. Combine with milk, cinnamon and oats in a saucepan.|Bring to a gentle simmer. Cook 6–8 minutes, stirring often until creamy. Divide and finish with honey.','The smallest grater holes let the carrot soften at the same pace as the oats.')
dish(29,'Spinach scramble on toast',12,'Soft curds and greens on crunchy toast.',{'Large eggs':4,'Baby spinach, oz':3,'Butter, tbsp':1,'Large sourdough slices (½ inch thick)':2,Salt:0},
'Toast bread. Beat eggs with a pinch of salt.|Melt butter over medium heat. Wilt spinach until excess liquid evaporates. Reduce to medium-low and add eggs.|Fold gently until set throughout and 160°F. Spoon onto toast.','Wait for the puddles around the spinach to disappear so the eggs stay creamy.')
dish(30,'Lemony avocado & egg toast',12,'A bright mash with crisp-edged eggs.',{Avocados:1,Lemons:0.5,'Large eggs':2,'Olive oil, tbsp':1,'Large sourdough slices (½ inch thick)':2,Salt:0},
'Toast bread. Mash avocado with 2 tsp lemon juice and a pinch of salt.|Heat oil over medium heat. Crack in eggs and cook covered until whites and yolks are firm, about 4–6 minutes.|Spread avocado on toast and top with eggs.','Keep a few chunks in the mash to contrast with the crisp toast.')
dish(31,'Tuna, fennel & white beans',10,'A crunchy lunch that travels well.',{'Canned tuna (5 oz cans)':1,'Cannellini beans (15 oz cans)':1,'Fennel bulb (about 12 oz)':0.5,Lemons:0.5,'Olive oil, tbsp':2,'Black pepper':0},
'Drain tuna and beans. Slice trimmed fennel paper thin.|Whisk 1 tbsp lemon juice and oil with black pepper. Toss with beans and fennel, then gently fold in tuna.','Add tuna last to preserve the flakes.')
dish(32,'Spinach quesadillas',15,'Toasted tortillas with a molten center.',{'Small corn tortillas':8,'Baby spinach, oz':5,'Shredded Monterey Jack, oz':4,'Olive oil, tbsp':1,Limes:1},
'Wilt spinach in half the oil in a skillet until the pan looks dry. Chop and divide between four tortillas with cheese. Cover each with another tortilla.|Brush the skillet with remaining oil. Cook in batches over medium heat for about 2 minutes a side until crisp and melted. Cut into wedges and serve with lime.','Keep cheese near the edges so the two tortillas stick together when flipped.')
dish(33,'Mint chicken pitas',10,'A cool yogurt dressing for leftover roast chicken.',{'Cooked roast chicken, oz':8,Carrots:1,'Fresh mint leaves, cups':0.25,'Plain Greek yogurt, cups':0.5,Lemons:0.5,'Pita breads':2,Salt:0},
'Stir chopped mint, yogurt, 2 tsp lemon juice and salt together.|Fold in shredded chicken and grated carrot. Halve the pitas, open each pocket and fill just before serving.','Grate the carrot lengthwise for long strands that tangle with the chicken.')
dish(34,'Cumin carrots with yogurt',30,'Warm roasted carrots over a cool lemony swirl.',{Carrots:3,'Plain Greek yogurt, cups':0.5,'Ground cumin, tsp':0.5,'Olive oil, tbsp':1,Lemons:0.5,Salt:0},
'Heat oven to 425°F. Split carrots into ½-inch sticks. Toss with oil, cumin and salt.|Roast 18–24 minutes, turning once, until tender with brown edges. Stir yogurt with 1 tsp lemon juice and spoon under the carrots.','Lay a flat side against the tray to maximize browning.')
dish(35,'Lemon Parmesan broccolini',12,'Tender stems with crisp tips.',{'Broccolini, oz':8,'Olive oil, tbsp':1,Lemons:0.5,'Finely grated Parmesan, tbsp':2},
'Split thick stems. Brown in oil over medium-high for 3 minutes. Reduce heat and carefully add 2 tbsp water. Cover for 3 minutes.|Uncover and cook until water evaporates and stems yield to a fork. Add lemon zest, a squeeze of juice and Parmesan off heat.','Add cheese once the pan is dry so it sticks to the florets.')
data[37]=['Carrots','Sweet to savory','Choose firm carrots of similar thickness for even roasting.','Grate one raw. Roast a second until the edges darken. Taste how heat concentrates sweetness.','Remove leafy tops and refrigerate the roots in a bag.']
data[38]=['Spinach','Fresh to wilted','Look for springy leaves without slimy edges.','Wilt a handful in a wide pan and watch how much water comes out. Let it evaporate before adding eggs.','Keep the leaves cold and dry. Use the most delicate ones first.']
dish(39,'Mint & lemon fizz',4,'A light, alcohol-free glass with a hint of honey.',{'Fresh mint leaves, cups':0.25,Lemons:0.5,'Honey, tsp':1,'Sparkling water, oz':6,Ice:0},'Stir honey with 1 tsp warm water until dissolved. Add 1 tsp lemon juice.|Gently press mint between your palms. Add to the glass with ice and sparkling water. Stir once.','Try a twist of zest for more aroma without extra tartness.')
dish(40,'Warm apple & cinnamon',10,'A quiet alcohol-free nightcap.',{'Apple juice, oz':8,'Cinnamon sticks':1,Apples:0.5},'Slice the apple thinly. Combine with juice and cinnamon in a small saucepan.|Bring just to a simmer, cover off heat for 5 minutes and pour into a mug.','Crack the cinnamon stick before steeping for a stronger aroma.')
const dinnerSources={}
data[26]=["Rosemary chicken & carrots", "About 45 min · Serves 2", "One tray of caramelized carrots and boneless chicken thighs. Allow time for the oven to heat.", {"Large sourdough slices (½ inch thick)": 2, "Boneless skinless chicken thighs, oz": 16, "Carrots": 4, "Rosemary sprigs": 2, "Olive oil, tbsp": 2, "Lemons": 1, "Garlic cloves": 2, "Black pepper, tsp": 0.25, "Dried thyme, tsp": 0.5, "Kosher salt, tsp": 0.75}, ["Heat the oven to 425°F. Slice carrots on a diagonal ½ inch thick. Spread over half a rimmed half sheet with half the oil and a third of the measured salt.", "Pat thighs dry and unfold them. Rub with the remaining salt and oil, finely chopped rosemary leaves, thyme, pepper, minced garlic and zest of half the lemon. Lay flat beside the carrots, leaving gaps.", "Roast 22–30 minutes. Check each thigh in its thickest part for 165°F. Transfer cooked pieces to a clean plate. If carrots still resist a fork, give them another 5 minutes. Turn them through the juices and squeeze lemon over the tray. Toast bread just before serving."], "Unfold each thigh. A uniform thickness helps the center cook before the edges dry out."]
dinnerSources[26]=["WeightWatchers", "https://www.weightwatchers.com/us/recipe/rosemary-chicken-thighs-roast-potatoes-1/5626a6312084d63a3401bb2a", "We skip the long marinade and potatoes, use fresh rosemary, cut the carrots thinner and serve with toast.", false]
data[17]=["Shredded chicken salad with mint & lime", "Vietnamese-inspired · About 15 min · Serves 2", "Cold roast chicken, sweet carrot and crisp cabbage in a garlicky lime dressing. Start with fully cooked chicken and hot rice.", {"Cooked rice, cups": 2, "Green cabbage, trimmed oz": 8, "Cooked roast chicken, oz": 10, "Carrots": 1, "Fresh mint leaves, cups": 0.5, "Limes": 1, "Fish sauce, tbsp": 1, "Honey, tsp": 2, "Garlic cloves": 1, "Crispy fried shallots, tbsp": 2}, ["Wash the produce. Shave the cabbage finely, grate the carrot and tear the mint. Pull the chicken into thin strands.", "Grate the garlic into a large bowl. Stir in 1 tbsp lime juice, fish sauce, honey and 1 tbsp water. Taste with a strand of cabbage. Add a splash of water if too salty.", "Toss the chicken with the dressing first. Fold in the cabbage, carrot and mint just before serving. Scatter crispy shallots over the portions you’re eating now. Serve alongside hot rice."], "Taste the dressed cabbage before tossing the whole salad. A flat bite needs a little more lime. Save the shallots until serving."]
dinnerSources[17]=["Huy Vu · Hungry Huy", "https://www.hungryhuy.com/vietnamese-cabbage-salad/", "We use lime and honey, cooked chicken and a crisp shallot topping.", false]
data[18]=["Garlic beef bowls with sesame cabbage", "Korean-inspired · About 25 min · Serves 2", "Sweet, garlicky beef with a little heat. Start with hot rice.", {"Cooked rice, cups": 2, "Lean ground beef, oz": 8, "Brown sugar, tbsp": 2, "Low-sodium soy sauce, tbsp": 2, "Toasted sesame oil, tsp": 2, "Chili flakes, tsp": 0.25, "Ground ginger, tsp": 0.125, "Neutral oil, tbsp": 0.5, "Garlic cloves": 1.5, "Scallions": 1, "Sesame seeds, tsp": 0.125, "Olive oil, tbsp": 0.5, "Green cabbage, trimmed oz": 8}, ["Thinly slice the cabbage and scallions. Mince the garlic. In a cup, stir together the soy sauce, brown sugar, ginger, chili flakes and half the sesame oil. Keep the remaining sesame oil for the cabbage.", "Heat the olive oil in a 12-inch skillet over medium-high. Spread out the cabbage. Leave it alone for a minute, then toss occasionally until browned at the edges but still crisp, 4–5 minutes total. Transfer to a bowl and toss with the reserved sesame oil.", "Heat the neutral oil in the same skillet over medium-high. Press the beef into a thin layer. Let it brown undisturbed for 2 minutes, then break it into small pieces and cook for 2–3 minutes more. Spoon off excess fat.", "Lower the heat to medium. Stir in the garlic for 30 seconds, just until fragrant. Stir the sauce again and pour it over the beef. Toss for 1–2 minutes until glossy and the beef reaches 160°F. If the pan dries out too soon, add a splash of water.", "Serve over hot rice with the cabbage. Finish with scallions and sesame seeds. For fried rice tomorrow, save half the rice, beef, cabbage and scallions separately before assembling."], "Let the moisture from the cabbage cook away. Listen for a sharper sizzle as the edges start to brown."]
dinnerSources[18]=["Chungah Rhee · Damn Delicious", "https://damndelicious.net/2013/07/07/korean-beef-bowl/", "We pair the Korean beef bowl with blistered sesame cabbage.", true]
data[4]=["Mandarin-glazed salmon & rice", "About 25 min · Serves 2", "Fresh zest scents the rice while the juice becomes a glossy sauce. Start with cooked rice or allow extra time to cook it. Use a 10-inch nonstick skillet and an instant-read thermometer.", {"Skinless salmon fillets (5 oz each)": 2, "Mandarins": 3, "Cooked rice, cups": 2, "Low-sodium soy sauce, tbsp": 1, "Honey, tsp": 1, "Cornstarch, tsp": 0.5, "Olive oil, tbsp": 1, "Garlic cloves": 1}, ["Wash and dry the fruit. Grate 1 tsp orange zest, avoiding the white pith. Squeeze enough fruit for ¼ cup juice, saving any extra segments for serving. If short, top up with water. Stir the juice, soy sauce, honey and cornstarch together until smooth.", "Use two thawed fillets about 1 inch thick. Pat them dry. Heat the oil over medium in the skillet. Lay the fish presentation side down. Leave until golden and easy to lift, about 4 minutes. Flip and check after 3 more minutes. Insert a thermometer sideways into the thickest part of each piece. Continue cooking until both reach 145°F, lowering the heat if browning quickly. Transfer to a clean plate.", "Have the rice hot and ready. If reheating refrigerated leftovers, heat to 165°F throughout. Fold in the zest and divide between bowls.", "Reduce heat to medium-low. Spoon off excess oil. Soften minced garlic in the remaining film of oil until fragrant, about 20 seconds. Stir the sauce again to lift settled starch, pour into the skillet and stir until bubbling and glossy, about 1–2 minutes. Thin with a splash of water if needed. Spoon over the fish and rice. Add any reserved segments."], "Dip a spoon in the sauce. A thin, shiny coat is enough. Thickening with a little starch keeps you from having to boil away the fresh fruit flavor."]
dinnerSources[4]=["Becky Hardin · The Cookie Rookie", "https://www.thecookierookie.com/orange-glazed-salmon/", "Mandarins replace orange. We reduce the honey, cook the glaze separately and use the zest in rice.", false]
data[41]=["Sausage & fennel rigatoni", "About 45 min · Serves 2", "Sweet fennel, browned sausage and a little chili heat. A slower dinner for a night with room to simmer.", {"Italian pork sausage, oz": 8, "Fennel bulb (about 12 oz)": 1, "Rigatoni, oz": 7, "Garlic cloves": 2, "Finely grated Parmesan, tbsp": 4, "Olive oil, tbsp": 1, "Salt": 0, "Yellow onion": 0.5, "Fennel seeds, tsp": 0.25, "Chili flakes, tsp": 0.25, "Tomato paste, tbsp": 1, "Chicken stock, tbsp": 6, "Heavy cream, tbsp": 6}, ["Save the fennel fronds. Core and finely dice the bulb and chop the onion. Warm the oil in a 12-inch skillet over medium heat. Cook both with a pinch of salt until soft and translucent, 8–10 minutes.", "Remove sausage casings. Push the vegetables aside, raise heat to medium-high and crumble in sausage. Brown for 6–8 minutes to 160°F. Meanwhile start a pot of salted water.", "Add crushed fennel seeds, chili flakes, minced garlic and tomato paste. Stir until the paste turns brick red, about a minute. Scrape up the browned bits with the stock. Add cream and simmer gently for 12–15 minutes until it coats a spoon.", "Meanwhile boil rigatoni until a minute shy of the package time. Save a cup of pasta water. Toss drained pasta in the sauce for 1–2 minutes. Loosen with pasta water a spoonful at a time. Finish off heat with Parmesan and the chopped fronds."], "Crush the seeds with the flat base of a mug. The fresh bulb gives sweetness and the seeds give the sauce its aroma."]
dinnerSources[41]=["Ina Garten · James Beard Foundation", "https://www.jamesbeard.org/recipes/rigatoni-with-sausage-and-fennel", "A smaller pan with less dairy. We use stock in place of wine and fennel fronds in place of parsley. Allow time to reduce the sauce.", false]
data[43]=["Smoky chipotle chicken tostadas", "About 25 min · Serves 2", "A smooth, spiced tomato sauce and a cool, crunchy finish. Start with shredded rotisserie chicken and have an immersion blender ready.", {"Shredded cooked chicken, cups": 1.5, "Sweet onion, chopped cups": 0.5, "Garlic cloves": 1, "Chipotles in adobo": 0.5, "Dried oregano, tsp": 0.5, "Ground cumin, tsp": 0.25, "Fire-roasted crushed tomatoes, tbsp": 6, "Chicken stock, tbsp": 2, "Kosher salt, tsp": 0.25, "Olive oil, tbsp": 0.5, "Tostada shells": 6, "Green cabbage, trimmed oz": 4, "Avocados": 1, "Limes": 1}, ["Finely chop the chipotle and mince the garlic. Warm the oil in a medium saucepan over medium heat. Cook the chopped onion until soft and translucent, 4–5 minutes. Stir in the garlic for 30 seconds.", "Add oregano, cumin and chipotle. Start with less chipotle for a milder sauce. Stir for a minute, then add the tomatoes, stock and salt. Simmer uncovered for 6–8 minutes, stirring occasionally, until the onions mash easily.", "Meanwhile, finely shred the cabbage. Squeeze half the lime over it and cut the rest into wedges. Slice the avocado.", "Take the pan off the heat. Keep the head of an immersion blender submerged and blend until smooth. Return to medium-low heat and fold in the shredded chicken. Stir until hot throughout, 165°F, about 3–5 minutes. The sauce should cling to the strands. Add a splash of water if dry.", "Taste for salt and heat. Reserve tomorrow’s portions separately. Layer avocado, chicken and drained slaw on the shells just before eating. Serve with lime wedges."], "Lift a spoonful over the pan. If thin red liquid runs off first, let the sauce bubble uncovered a little longer before topping the shells."]
dinnerSources[43]=["Lindsay Ostrom · Pinch of Yum", "https://pinchofyum.com/the-best-chicken-tinga-tacos", "From Melissa Coleman’s The Minimalist Kitchen via Pinch of Yum. We serve the filling on crisp tostadas with slaw.", true]
data[19]=["Lemon Parmesan chicken & broccolini", "About 35 min · Serves 2", "A golden Parmesan crust and garlic butter sauce. Have cooked rice and thin cutlets ready.", {"Cooked rice, cups": 2, "Chicken breast cutlets, oz": 12, "Large eggs": 1, "Garlic cloves": 1.5, "Italian seasoning, tsp": 0.5, "Salt, tsp": 0.25, "Black pepper, tsp": 0.25, "Finely grated Parmesan, tbsp": 8, "Flour, tbsp": 1.5, "Butter, tbsp": 4, "Lemons": 1, "Chicken stock, tbsp": 2, "Olive oil, tbsp": 1.5, "Broccolini, oz": 8}, ["Split thick broccolini stems lengthwise. Heat 1 tbsp oil in a wide nonstick skillet over medium-high. Brown the broccolini for 3 minutes. Add 2 tbsp water and cover until tender, about 3 minutes. Transfer to plates and wipe the pan dry.", "Mince the garlic. In a shallow bowl beat the egg with a third of the garlic, Italian seasoning, salt and half the pepper. Mix the flour and Parmesan on a plate. Pat the cutlets dry and pound to an even ½ inch. Dip in egg, let excess drip off, then press both sides into the cheese mixture.", "Heat the remaining oil over medium. Cook cutlets in a single layer until golden, about 4–5 minutes per side. Check each center for 165°F. Move to a clean plate and discard used coating.", "Wipe away dark crumbs. Melt butter over medium-low and soften the remaining garlic for 30 seconds. Add the stock, 2 tbsp lemon juice and remaining pepper. Simmer for 2 minutes, swirling until glossy. Spoon over chicken just before serving with broccolini and hot rice."], "Keep the crust crisp by saucing only the portions you’re ready to eat."]
dinnerSources[19]=["Valentina Ablaev · Natasha’s Kitchen", "https://natashaskitchen.com/lemon-chicken-recipe/", "We serve the Parmesan cutlets with seared broccolini and rice.", true]
data[23]=["Ginger pork & cabbage rice", "About 25 min · Serves 2", "A ginger and sesame stir-fry with a kick of sriracha. Start with cooked rice.", {"Cooked rice, cups": 2, "Ground pork, oz": 8, "Green cabbage, trimmed oz": 12, "Carrots": 2, "Scallions": 3, "Garlic cloves": 2, "Grated ginger, tsp": 3, "Soy sauce, tbsp": 2, "Toasted sesame oil, tsp": 3, "Sriracha, tbsp": 1, "Brown sugar, tbsp": 0.5, "Neutral oil, tbsp": 0.5}, ["Stir together the soy sauce, sesame oil, sriracha and brown sugar in a cup until the sugar dissolves. Shred cabbage finely, grate carrots and slice scallions. Mince garlic.", "Heat the neutral oil in a 12-inch skillet over medium-high. Spread pork thinly and brown for 2 minutes. Break up and stir for another 3–5 minutes until it reaches 160°F. Stir in garlic and grated ginger for 30 seconds.", "Add carrots and cabbage by the handful. Toss for 3–5 minutes until the cabbage softens but the thicker ribs still crunch. If liquid pools, let it steam away before adding the sauce.", "Stir in the sauce and scallions. Toss for a minute until evenly coated. Serve over hot rice, keeping tomorrow’s rice separate."], "Cut across the thick ribs as thinly as you can so they soften at the same rate as the leaves."]
dinnerSources[23]=["Beth Moncel · Budget Bytes", "https://www.budgetbytes.com/beef-cabbage-stir-fry/", "We use the suggested pork variation and add rice for a heartier dinner.", true]
data[46]=["Turkey meatballs & spaghetti", "About 40 min · Serves 2", "Small Parmesan meatballs simmer right in the marinara. Spinach disappears into the sauce.", {"Ground turkey, oz": 12, "Finely grated Parmesan, tbsp": 4, "Marinara, cups": 2, "Baby spinach, oz": 3, "Spaghetti, oz": 7, "Italian seasoned breadcrumbs, tbsp": 6, "Large eggs": 1, "Kosher salt, tsp": 0.375, "Garlic cloves": 2, "Chili flakes, tsp": 0.25, "Olive oil, tbsp": 0.5, "Fresh parsley, tbsp": 2}, ["Bring pasta water to a boil. Beat the egg with salt, chopped parsley, crumbs and half the Parmesan. Gently fold in the turkey until evenly mixed. Roll into 12 small balls with damp hands.", "Warm oil in a wide lidded skillet over medium. Stir in minced garlic and chili flakes until fragrant, about 30 seconds. Add marinara and ¼ cup water. Bring to a gentle bubble.", "Nestle meatballs in one layer. Cover and simmer gently for 15–20 minutes, turning halfway. Check several centers for 165°F and continue if needed. Meanwhile cook spaghetti per package.", "Once the meatballs are cooked, fold in spinach until wilted. Spoon over spaghetti and finish with the remaining Parmesan."], "Use damp hands and roll loosely. Packing the meat firmly can leave a dense center."]
dinnerSources[46]=["RAGÚ", "https://www.ragu.com/recipe/spaghetti-turkey-meatballs/", "We keep the seasoned crumbs, egg, garlic and gentle simmer. We make larger meatballs, add spinach and use more spaghetti per person.", false]
data[16]=["Fish tacos with avocado crema", "About 30 min · Serves 2", "Smoky paprika and cayenne with a cooling avocado drizzle. Start with thawed cod.", {"Green cabbage, trimmed oz": 8, "Skinless cod fillet, oz": 12, "Small corn tortillas": 6, "Avocados": 1, "Plain Greek yogurt, cups": 0.25, "Limes": 2, "Salt": 0, "Olive oil, tbsp": 0.5, "Paprika, tsp": 1, "Garlic powder, tsp": 0.5, "Dried oregano, tsp": 0.25, "Dried thyme, tsp": 0.25, "Black pepper, tsp": 0.25, "Salt for cod, tsp": 0.25, "Cayenne, tsp": 0.125}, ["Shave cabbage into fine ribbons and toss with 1 tbsp lime juice and a pinch of salt. Mash avocado with yogurt, 1 tsp lime juice and a pinch of salt. Thin with a little water until it drizzles. Cut the remaining lime into wedges.", "Warm tortillas in a dry skillet over medium heat for about 20 seconds per side. Stack under a clean towel.", "Combine paprika, garlic powder, oregano, thyme, pepper, measured salt and cayenne. Pat cod dry and coat both sides evenly.", "Heat olive oil in a wide skillet over medium-high. Lay in cod, leaving space between pieces. Sear until it releases easily, about 3–4 minutes. Flip and cook another 2–4 minutes, lowering heat if the spices darken. Check the thickest point for 145°F.", "Flake into large pieces. Fill warm tortillas with drained slaw, fish and crema. Serve with lime wedges. Pack any lunch portions separately."], "Pat the cod dry before seasoning so the spices cling and the surface browns."]
dinnerSources[16]=["Kalle Bergman · Honest Cooking", "https://honestcooking.com/spicy-cod-tacos-with-avocado-crema/", "We pair the spiced skillet cod with green cabbage and yogurt crema.", true]
data[42]=["Greek-style chicken & lemon potatoes", "About 40 min · Serves 2", "Crisp little potatoes, garlicky yogurt and oregano chicken over spinach. You’ll need a microwave and a wide skillet.", {"Boneless skinless chicken thighs, oz": 14, "Gold potatoes, oz": 16, "Baby spinach, oz": 3, "Plain Greek yogurt, cups": 0.5, "Garlic cloves": 2, "Dried oregano, tsp": 1, "Lemons": 1, "Olive oil, tbsp": 2, "Kosher salt, tsp": 0.75}, ["Cut chicken into 1-inch pieces. Toss with half the oil, oregano, half the minced garlic, lemon zest, 1 tbsp lemon juice and two thirds of the measured salt. Refrigerate while you cook the potatoes. Wash the board and knife.", "Cut potatoes into ¾-inch cubes. Microwave with 2 tbsp water in a vented microwave-safe bowl for 5–8 minutes until fork tender. Drain and let steam escape. Mix yogurt with remaining garlic and a squeeze of lemon.", "Heat remaining oil in a 12-inch skillet over medium-high. Brown potatoes for 6–8 minutes, turning only once a crust forms. Season with remaining salt and transfer to bowls of spinach.", "Lift chicken out of marinade and discard marinade. Sear in the same pan in a single layer, turning after 3 minutes. Cook until 165°F inside, about 7–10 minutes total. Serve with potatoes, lemon wedges and yogurt."], "Steam escaping from the drained potatoes leaves a dry surface that crisps on contact with hot oil."]
dinnerSources[42]=["Greektown Chicago", "https://greektownchicago.org/back-to-school-recipe-spotlight-greek-chicken-and-potatoes/", "The original bakes bone-in pieces. We use boneless thighs, a quick lemon rub and microwave the potatoes before crisping them.", false]
data[44]=["Steak with shallot pan sauce & carrots", "About 35 min · Serves 2", "A glossy pan sauce for dragging a thick slice of sourdough through.", {"Sirloin steaks (6 oz each)": 2, "Carrots": 4, "Shallots": 1, "Butter, tbsp": 2, "Olive oil, tbsp": 1, "Large sourdough slices (½ inch thick)": 2, "Dijon mustard, tsp": 1, "Salt": 0, "Chicken stock, tbsp": 6, "Black pepper, tsp": 0.25}, ["Slice carrots into thin coins. Cover with ¼ cup water and a pinch of salt in a skillet over medium heat. Steam 5–7 minutes until tender. Uncover, evaporate water and brown with 1 tbsp butter for 2 minutes. Transfer and wipe pan dry.", "Pat ¾-inch steaks dry and season with salt and pepper. Use a heavy 12-inch skillet. Heat oil over medium-high. Sear about 3–5 minutes per side to 145°F in the center. Rest on a clean plate for at least 3 minutes.", "Lower heat to medium. Soften minced shallot in the drippings for 2 minutes. Add the stock and scrape up browned bits. Simmer until reduced by half, about 2–4 minutes. A spoon should briefly leave a trail. Toast only the bread you’ll eat now.", "Off heat, whisk in mustard and remaining cold butter. Slice across the grain and spoon sauce over."], "Cold butter melts gradually. Swirl the pan off heat so the sauce stays glossy."]
dinnerSources[44]=["All-Clad", "https://www.all-clad.com/blog/post/pan-sauce", "The reference teaches pan sauce. Our sirloin, carrots and toast are a Seasonal pairing. We use stock and Dijon with cold butter.", false]
data[47]=["Chicken katsu & winter slaw", "About 35 min · Serves 2", "A thin, crisp panko crust with cold cabbage on the side. Start with cooked rice.", {"Cooked rice, cups": 2, "Chicken breast halves": 2, "Salt": 0, "Black pepper": 0, "Flour, tbsp": 1, "Large eggs": 0.5, "Panko, tbsp": 8, "Neutral oil, cups": 0.5, "Green cabbage, trimmed oz": 6, "Carrots": 1, "Tonkatsu sauce, tbsp": 2}, ["Shred the cabbage and grate the carrot. Toss together. Have the rice, sauce and a draining rack ready. Pound chicken between sheets of parchment to ½ inch thick. Pat dry and season both sides with salt and pepper.", "Set out flour, beaten egg and panko in separate shallow dishes. For half an egg, beat a whole egg and measure out half before touching the chicken. Dust chicken lightly with flour, dip in egg and press into panko on both sides. Discard used breading.", "Heat the oil in a heavy 10-inch skillet over medium to 350°F. Lower in one cutlet at a time if crowded. Fry until golden below, about 3–4 minutes. Turn carefully and cook another 3–4 minutes, until the center reaches 165°F. Lower the heat if the crust darkens too quickly.", "Rest on the rack for 2 minutes. Slice into strips and serve with hot rice, slaw and tonkatsu sauce."], "Resting on a rack lets steam escape from both sides so the bottom crust stays crisp."]
dinnerSources[47]=["sakuraiiko · Allrecipes", "https://www.allrecipes.com/recipe/72068/chicken-katsu/", "Our sides are rice, shaved cabbage and carrot. We serve tonkatsu sauce separately.", true]
data[45]=["Basil chicken, rice & fried eggs", "About 25 min · Serves 2", "Fragrant Thai basil, chile and crisp-edged eggs. Have cooked rice ready.", {"Cooked rice, cups": 2, "Ground chicken, oz": 8, "Large eggs": 2, "Thai basil, bunches": 0.5, "Shallots": 1.5, "Garlic cloves": 2.5, "Thai chilies": 1.5, "Honey, tsp": 1, "Soy sauce, tbsp": 1, "Fish sauce, tbsp": 0.5, "Neutral oil, tbsp": 2.5}, ["Thinly slice shallots, garlic and chilies. Pull the basil leaves from their stems. Stir soy sauce, fish sauce, honey and 2 tbsp plus 2 tsp water together. Have hot rice ready.", "Fry eggs in 1 tbsp oil in a nonstick skillet over medium heat until whites and yolks are firm. Transfer to the rice.", "Heat the remaining oil in a wide skillet over medium-high. Stir-fry shallots and chilies for a minute until the shallots soften. Add garlic and stir for 30 seconds. Add chicken and break up with a spatula. Cook for 5–7 minutes until browned in spots and 165°F throughout.", "Pour in the sauce and scrape the browned bits into it. Toss until the liquid coats the chicken, about a minute. Turn off the heat and fold in basil just until wilted. Spoon alongside the eggs and rice."], "Keep the basil leaves whole until the last moment so you can smell them as they hit the hot pan."]
dinnerSources[45]=["Sarah Leung · The Woks of Life", "https://thewoksoflife.com/thai-basil-chicken-pad-krapow/", "We use honey and water in the basil chicken and add fried eggs and rice.", true]
data[48]=["Carne asada bowls with cilantro rice", "About 25 min · Serves 2", "A bold three-chile rub with cool avocado. Have cooked rice ready.", {"Cooked rice, cups": 2, "Skirt steak, oz": 8, "New Mexico chile powder, tsp": 1, "Chipotle powder, tsp": 1, "Ancho powder, tsp": 0.5, "Salt, tsp": 0.25, "Olive oil, tbsp": 0.5, "Green cabbage, trimmed oz": 6, "Fresh cilantro, cups": 0.5, "Limes": 2, "Avocados": 1}, ["Zest half the limes into hot rice and fold in chopped cilantro. Slice cabbage thinly and toss with juice from half the limes. Cut the rest into wedges and slice the avocado.", "Mix the New Mexico, chipotle and ancho powders with the salt. For a gentler heat, start with less chipotle. Pat steak dry, cut into lengths that fit your skillet and rub with the oil, then the spices.", "Heat a heavy skillet over medium-high. Lay the steak flat and sear without moving for 2–3 minutes per side for a ½-inch steak. Lower heat if the rub begins to scorch. Continue until the thickest part reaches 145°F.", "Rest on a clean board at least 3 minutes. Slice thinly across the grain. Spoon the juices over the rice and add steak, cabbage, avocado and lime wedges."], "Look at the direction of the muscle fibers before searing. Cutting across those lines shortens each bite."]
dinnerSources[48]=["Patrick Calhoun · Mexican Please", "https://www.mexicanplease.com/express-carne-asada/", "We use the dry spice rub with cilantro rice and avocado slaw. We follow FoodSafety.gov for steak doneness.", true]

dish(49,'Apple slices & sharp cheddar',3,'A crisp afternoon snack.',{Apples:2,'Sharp cheddar, oz':3},'Core and slice the apples.|Cut cheddar into thin tiles and layer over the slices.','Slice just before eating so each bite stays crisp.')
const weeks=[[26,17,18],[4,18,43,41],[19,23,46,26],[16,42,44,41],[47,45,48,23]]
const plans=[
 [28,14,0,0,49,40,'Grate one carrot into breakfast oats, shred another into the chicken salad and roast the rest with rosemary.'],
 [14,29,31,32,49,6,'Start with the salmon. Use the mandarins again for breakfast and a sparkling drink.'],
 [29,28,5,32,34,40,'Split the broccolini between lemon chicken and white bean toasts. Save the thin stems for the toasts.'],
 [30,28,33,31,49,39,'Use the mint in chicken pitas and a lemon fizz. Reserve yogurt for the potatoes.'],
 [29,30,32,33,15,6,'Shred cabbage for the katsu. Leave the rest in a wedge until it’s time for steak bowls.']
]
let people=1
function batches(full){
 const [a,b,l,m,s,d]=plans[w], result={}
 function add(id,n){result[id]=(result[id]||0)+n*people}
 menu.forEach(i=>add(i,1))
 if(full){
  add(a,w?2:1);add(b,1);add(s,w?2:1);add(d,w?2:1)
  if(w){add(l,1);add(m,1);add(14,1)}
 }
 return result
}
function addPlan(full){
 const next=batches(full)
 const prior=state.plan
 if(prior?.week===w && prior.full && !full && menu.every(i=>chosen[i]===people)){openPage(9);return}
 for(const [i,n] of Object.entries(next)){
  const managed=prior?.week===w && prior.counts[i]===chosen[i]
  chosen[i]=managed?n:Math.max(chosen[i]||0,n)
 }
 state.plan={week:w,full,counts:Object.fromEntries(Object.entries(next).filter(([i,n])=>chosen[i]===n))}
 save();refreshCards();openPage(9)
}
const seconds={
 41:['Crisp-edged rigatoni','Warm the pasta with a splash of water. Let the underside crisp, then scatter over reserved Parmesan.'],
 43:['Chipotle chicken crunch salad','Warm the chicken. Toss with the reserved cabbage and avocado, then crumble the shells over the bowl.'],
 18:['Sesame beef fried rice','Crisp the rice in a hot skillet, then fold in the beef, cabbage and scallions.'],
 23:['Ginger pork fried rice','Fry the rice in a thin layer, then stir the pork and cabbage back through.'],
 46:['Chopped meatball ragù','Break the remaining meatballs into the sauce, warm through and toss with the saved spaghetti.'],
 26:['Rosemary chicken tartines','Toast the bread and pile it high with warm sliced chicken, mashed roast carrots and pan juices.'],
 42:['Crispy potato hash','Chop the chicken. Crisp it with the potatoes and wilt in the spinach. Finish with the reserved yogurt.'],
 44:['Steak toast with shallot sauce','Toast the reserved bread, spoon the warmed shallot sauce over it and top with thin slices of steak. Serve carrots alongside.'],
 45:['Basil chicken fried rice','Scramble the remaining eggs in the skillet and stir in the reserved rice and basil chicken.'],
 48:['Steak & avocado chopped salad','Use the reserved slaw as the base. Chop the steak, fold in rice and finish with avocado and lime.']
}
const reserve={
41:'Set aside half the pasta and Parmesan before garnishing.',
43:'Keep half the filling, slaw, avocado and shells separate.',
18:'Reserve half the beef, cabbage, rice and scallions separately.',
23:'Chill half the rice separately from the pork and cabbage.',
46:'Save half the spaghetti, meatballs and sauce.',
26:'Reserve half the tray juices, chicken and carrots. Toast only half the bread.',
42:'Keep half the chicken, potatoes, greens and yogurt separate.',
44:'Save half the steak, carrots, sauce and bread separately.',
45:'Fry only half the eggs. Save half the rice and chicken separately.',
48:'Save half the steak, rice, slaw, avocado and lime separately.'
}
function plan(){
 const [a,b,l,m,s,d,tip]=plans[w]
 const link=i=>'<button onclick="openPage('+i+')">'+data[i][0]+'</button>'
 const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
 const rows=menu.flatMap((id,j)=>{
  const repeat=w&&j>0
  const day=w?Math.max(0,2*j-1):4+j
  const row=(idx,title,note,kind)=>'<li class="'+kind+'"><small>'+days[idx]+'</small><div>'+title+'<p>'+note+'</p></div></li>'
  return row(day,link(id),repeat?reserve[id]:'Save half for '+(days[day+1]||'Mon')+' lunch.','cook')+
   (repeat?row(day+1,'<strong>'+seconds[id][0]+'</strong>',seconds[id][1],'again'):'')
 }).join('')
 const group=(name,items)=>'<div class=course><small>'+name+'</small>'+items.map(([id,n])=>'<div>'+link(id)+'<span>× '+(n*people)+'</span></div>').join('')+'</div>'
 $('#hint').textContent=w?'Four recipes, seven dinners. Three nights start with leftovers.':'Three dinners, each with a portion for lunch the next day.'
 $('#plan').innerHTML='<summary>Plan the '+(w?'week':'weekend')+'</summary><div class=spread><div><h3>Dinner by day</h3><ol>'+rows+'</ol></div><div class=daytime><h3>Beyond dinner</h3><p>Servings for your household</p>'+
 group('Breakfast',[[a,w?4:2],[b,2]])+
 (w?group('Lunch',[[l,2],[m,2],[menu[0],1]]):'<div class=course><small>Lunch</small><p>Friday through Sunday’s dinners carry you through Monday lunch.</p></div>')+
 group('Snacks',w?[[s,4],[14,2]]:[[s,2]])+group('Drinks',[[d,w?2:1]])+
 '<aside>'+tip+'</aside></div></div><div class=last><p id=yield></p><button class=solid onclick="addPlan(true)">Add the whole '+(w?'week':'weekend')+'</button><p>Includes dinners. Any dinners already added count toward the total.</p><a href="standards.html">Storing & reheating leftovers ↗</a></div>'
}
const dates=['1–3','4–10','11–17','18–24','25–31']
const groups={Dinner:[...new Set(weeks.flat())],Breakfast:[14,28,29,30],Lunch:[5,31,32,33],'Snacks & sides':[49,15,13,34,35],Drinks:[6,7,39,40]}
const drink=i=>groups.Drinks.includes(Number(i))
const now=new Date().toLocaleDateString('sv-SE',{timeZone:'America/Los_Angeles'})
let w=now.startsWith('2027-01-')?Math.floor((Number(now.slice(-2))+3)/7):1,menu=weeks[w]

const destinations={0:[41,13,31],1:[4,13,14,6,7],2:[5,19,35],8:[7,26],10:[16,17,18,23,43,47,48,15],37:[26,28,33,34,44,47],38:[42,46,29,32]}
const extras={41:[13,31],4:[13,6],5:[13],16:[17,18,23],17:[16,18,23],18:[16,17,23],13:[41,4],14:[6],15:[23]}

const art=i=>{
if(i>=19||i===14){
const [sheet,n,col]=i===14?['daily',8,3]:i>=41?['supper',i-41,3]:i>=37?['more',i-37,2]:i>=28?['daily',i-28,3]:['dinners',i-19,3]
return '<span class="art '+sheet+'" style="background-position:'+n%col*100/(col-1)+'% '+Math.floor(n/col)*100/(col-1)+'%"></span>'
}
if(i>=15){
const n=i===15?3:i-16
return '<span class="art cabbage" style="background-position:'+n%2*100+'% '+Math.floor(n/2)*100+'%"></span>'
}
const wide=i>=10, n=wide?i-10:i, cols=wide?2:3
return '<span class="art '+(wide?'world':'')+'" style="background-position:'+n%cols*100/(cols-1)+'% '+Math.floor(n/cols)*100/(cols-1)+'%"></span>'
}
const btn=(i,t)=>'<button onclick="openPage('+i+')">'+t+' →</button>'
function cards(section,ids,labels=[]){
$(section+' .grid').innerHTML=ids.map((i,n)=>'<button class=card onclick="openPage('+i+')">'+art(i)+'<span>'+(labels[n]?'<small>'+labels[n]+'</small>':'')+data[i][0]+'</span><small>'+tagFor(i,chosen[i]||people,section==='#recipes')+' ↗</small></button>').join('')
}

function showWeek(index){
 cards('#bar',groups.Drinks)
 w=(index+5)%5
 menu=weeks[w]
 $('#date').textContent='January '+dates[w]
 cards('#kitchen',menu,w?['Monday','Tuesday','Thursday','Saturday']:['Friday','Saturday','Sunday']);plan()
 save()
}
let selected='All'
function matches(group,query){
 const term=query.trim().toLowerCase()
 return (group==='All'?Object.values(groups).flat():groups[group]).filter(i=>{
 const [title,tag,lead,items]=data[i]
 return [title,tag,lead,...Object.keys(items)].join(' ').toLowerCase().includes(term)
 })
}
function browse(group=selected){
 selected=group
 const ids=matches(group,$('#search').value||'')
 $('#filters').innerHTML=['All',...Object.keys(groups)].map(g=>'<button aria-pressed="'+(g===group)+'" onclick="browse(this.textContent)">'+g+'</button>').join('')
 $('#found').textContent=ids.length?ids.length+(ids.length===1?' recipe':' recipes'):'No matches. Try another ingredient or clear the filters.'
 cards('#recipes',ids)
}
function route(){
 const active=location.hash==='#recipes'
 $('#recipes').hidden=!active
 $('#edition').hidden=active
 if(active){browse();window.scrollTo(0,0)}
 else if(['#kitchen','#market','#bar'].includes(location.hash))$(location.hash).scrollIntoView()
 else window.scrollTo(0,0)
}
let state={chosen:{},done:{}},historyStack=[]
try{state=JSON.parse(localStorage.jan27||'null')||state}catch{}
const {chosen,done}=state
people=state.people||1;$('#people').value=people
if(!state.dinnerRevision && Object.keys(chosen).some(i=>dinnerSources[i]))state.reviewDinnerList=true
state.dinnerRevision=2
const retired=Object.keys(chosen).some(i=>!data[i])
for(const i of Object.keys(chosen))if(!data[i])delete chosen[i]
// A dinner batch feeds one person twice. Other foods make two portions,
// and drinks make one glass. Extra plan occurrences are shopping quantities.
function household(){
 return '<label class="house">Cooking for <select onchange="resizeHousehold(this.value)">'+
 Array.from({length:8},(_,j)=>'<option '+(people===j+1?'selected':'')+'>'+(j+1)+'</option>').join('')+'</select></label>'
}
function resizeHousehold(value){
 const next=Number(value)
 if(!Number.isInteger(next)||next<1||next>8)return
 for(const i of Object.keys(chosen)){
  const base=state.plan?.counts?.[i]||people
  const adjusted=Math.max(1,Math.round(base*next/people))
  chosen[i]=Math.max(1,adjusted+chosen[i]-base)
  if(state.plan?.counts?.[i])state.plan.counts[i]=adjusted
 }
 people=next
 $('#people').value=people
 save()
 showWeek(w)
 if(typeof location!=='undefined'&&location.hash==='#recipes')browse()
 if(modal.open&&historyStack.length)render(historyStack.at(-1))
}
function countText(x){
 const q=Math.round(x*12)
 const rem=q%12
 return (Math.floor(q/12)||'')+({0:'',3:'¼',4:'⅓',6:'½',8:'⅔',9:'¾'}[rem]??'')
}
function sizedText(text,n){
 if(n===1)return text
 // Only amounts in the ingredient-specific method copy. Durations,
 // temperatures, thicknesses and equipment sizes stay fixed.
 return text.replace(/(¼|⅓|1|2) (tbsp|tsp|cup)\b/g,(_,num,unit)=>{
  const x=({'¼':.25,'⅓':1/3}[num]||Number(num))*n
  return countText(x)+' '+unit+(unit==='cup'&&x>1?'s':'')
 }).replace('two thawed fillets',2*n+' thawed fillets').replace('both reach','all reach')
 .replace('half a lemon',countText(n/2)+(n===2?' lemon':' lemons'))
 .replace(/half the lemon\b/g,'half the lemons').replace(/half the lime\b/g,'half the limes').replace('the egg with salt','the eggs with salt')
 .replace('four toasts',4*n+' toasts').replace('half a fennel bulb',countText(n/2)+(n===2?' fennel bulb':' fennel bulbs'))
 .replace('half a mandarin',countText(n/2)+(n===2?' mandarin':' mandarins'))
 .replace('six thick strips',6*n+' thick strips').replace('two bowls',2*n+' bowls')
 .replace('two thin cutlets',2*n+' thin cutlets').replace('two ½-inch cutlets',2*n+' ½-inch cutlets')
 .replace('One tray of','Trays of').replace('a medium carrot',n+' medium carrots')
 .replace('four tortillas',4*n+' tortillas').replace('a small onion',n+' small onions')
 .replace('12 small balls',12*n+' small balls').replace('one lime',n+' limes').replace('remaining lime into','remaining limes into')
 .replace('the carrot and tear','the carrots and tear')
 .replace('a cup of pasta water',n+' cups of pasta water')
 .replace('both mandarins into a tall glass','the mandarins and divide the juice among '+n+' tall glasses')
 .replace('a strip of peel','a strip of peel per glass')
 .replace('a washed sprig','one washed sprig per glass').replace('Fill a short glass','Fill '+n+' short glasses')
 .replace('Add gin and the juice of one mandarin','Divide the gin and mandarin juice evenly between glasses')
 .replace('Add to the glass','Divide among '+n+' glasses').replace('into a mug','into '+n+' mugs')
}
function servings(i,n){
 const total=n*(drink(i)?1:2)
 return total+(drink(i)?(total===1?' drink':' drinks'):' servings')
}
function tagFor(i,n,showYield=true){
 const tag=data[i][1]
 if(!data[i][5])return tag
 return tag.replace(/ · Serves 2( as a side)?/,'').replace(/min\b/,n>1?'min per batch':'min')+(showYield?' · '+servings(i,n):'')
}
function portionBlock(i,n,single){
 const dinner=groups.Dinner.includes(i)
 const planned=menu.includes(i)&&dinner&&n===people
 const later=planned&&(!w||menu[0]===i)?'lunch':'another dinner'
 const note=planned&&w&&menu[0]!==i?reserve[i]:''
 const outcome=dinner&&n===people?'Dinner for '+people+' · '+people+' saved for '+later:servings(i,n)+(chosen[i]?' in your basket':' total')
 return '<div class=portion>'+household()+'<span>'+outcome+'</span></div>'+
 (note?'<p class=reserve>'+note+'</p>':'')+
 (n>1?'<div class=amounts><button aria-pressed="'+!single+'" onclick="render('+i+',false)">All '+servings(i,n)+'</button><button aria-pressed="'+single+'" onclick="render('+i+',true)">One batch · '+servings(i,1)+'</button></div><p class=batchTip>'+
 (single?'Repeat this batch '+n+' times for the total.':drink(i)?'Divide evenly between glasses or mugs.':[13,14,15,17,31,33,49].includes(i)?'Prepare only what you plan to eat now. Use one batch for two portions.':i===26||i===34?'Keep one layer per tray. Roast in rounds if needed.':'Divide between pans or work in batches if crowded. Start light on seasoning and adjust to taste.')+'</p>':'')
}

function save(){
state.people=people
try{localStorage.jan27=JSON.stringify(state)}catch{}
$('#bag').textContent='Basket ('+Object.keys(chosen).length+')'
$('#week').textContent=menu.every(i=>chosen[i]===people)?'View basket':'Add dinners only'
$('#yield').textContent='For '+people+(people===1?' person':' people')+' · '+people+(people===1?' batch':' batches')+' of each dinner recipe'
$('#scale').textContent=(w?7:3)*people+' dinner servings + '+(w?1:3)*people+' for lunch'
}
function refreshCards(){
 cards('#bar',groups.Drinks)
 cards('#kitchen',menu,w?['Monday','Tuesday','Thursday','Saturday']:['Friday','Saturday','Sunday'])
 if(typeof location!=='undefined'&&location.hash==='#recipes')browse()
}
function change(i,n){if(n)chosen[i]=n;else {delete chosen[i];if(state.plan?.counts)delete state.plan.counts[i]}save();refreshCards();render(9)}
$('#week').onclick=()=>addPlan(false)
$('#people').onchange=e=>resizeHousehold(e.target.value)
cards('#market',[0,1,10,2,37,38])
showWeek(w)
function openPage(i){if(!modal.open){historyStack=[];modal.showModal()}historyStack.push(i);render(i);modal.scrollTop=0}
$('#back').onclick=()=>{if(historyStack.length<2)return;historyStack.pop();render(historyStack.at(-1));modal.scrollTop=0}
// Kitchen progress is separate from the shopping checklist.
const cookingKey='seasonal.jan27.cook.1'
let progress={}
try{progress=JSON.parse(sessionStorage.getItem(cookingKey))||{}}catch{}
function rememberCook(){
 try{sessionStorage.setItem(cookingKey,JSON.stringify(progress))}catch{}
}
function cookState(id){
 return progress[id]??={tab:0,checks:{}}
}
function cookCheck(id,key,checked){
 const marks=cookState(id).checks
 if(checked)marks[key]=true
 else delete marks[key]
 rememberCook()
}
function checkLine(id,key,text){
 return '<label><input type="checkbox" '+(cookState(id).checks[key]?'checked ':'')+
  'onchange="cookCheck('+id+',\''+key+'\',this.checked)"><span>'+text+'</span></label>'
}
function resetCook(id){
 cookState(id).checks={}
 rememberCook()
 for(const box of modal.querySelectorAll('.cookPanel input'))box.checked=false
}
const cookLabels=['Ingredients','Method','Learn']
function cookPanels(id,items,steps,tip){
 const active=cookState(id).tab
 const tabs=cookLabels.map((name,k)=>'<button role="tab" id="tab'+k+'" aria-controls="panel'+k+
  '" aria-selected="'+(active===k)+'" tabindex="'+(active===k?0:-1)+'" onclick="switchCook('+id+','+k+')">'+name+'</button>')
 const ingredients=list(items,false,id)
 const method='<ol>'+steps.map((text,k)=>'<li>'+checkLine(id,'step'+k,text)+'</li>').join('')+'</ol>'
 const panels=[ingredients,method,'<p>'+tip+'</p>'].map((content,k)=>
  '<div class="cookPanel" role="tabpanel" id="panel'+k+'" aria-labelledby="tab'+k+'" tabindex="0"'+(active===k?'':' hidden')+'>'+content+'</div>')
 return '<div class="cookTabs" role="tablist" aria-label="Recipe" onkeydown="cookKeys(event,'+id+')">'+tabs.join('')+'</div>'+
  panels.join('')+'<button class="resetCook" onclick="resetCook('+id+')">Reset recipe checks</button>'
}
function switchCook(id,k){
 cookState(id).tab=k
 rememberCook()
 const tabs=$('.cookTabs')
 const top=tabs.getBoundingClientRect().top-modal.getBoundingClientRect().top
 const target=modal.scrollTop+top-$('#tools').offsetHeight
 cookLabels.forEach((_,j)=>{
  const tab=$('#tab'+j)
  tab.setAttribute('aria-selected',String(j===k))
  tab.tabIndex=j===k?0:-1
  $('#panel'+j).hidden=j!==k
 })
 $('#tab'+k).focus({preventScroll:true})
 modal.scrollTop=target
}
function cookKeys(e,id){
 const active=cookState(id).tab
 const k={ArrowLeft:(active+2)%3,ArrowRight:(active+1)%3,Home:0,End:2}[e.key]
 if(typeof k==='number'){e.preventDefault();switchCook(id,k)}
}
function zoomDish(button){
 const big=button.getAttribute('aria-expanded')!=='true'
 button.setAttribute('aria-expanded',String(big))
 button.setAttribute('aria-label',big?'Shrink illustration':'Enlarge illustration')
}

// Only hold a lock in a visible recipe. Ignore requests that finish after close.
// An older cached shell may still have only Back and Close.
if(!$('#wake'))$('#back').insertAdjacentHTML('afterend','<button hidden id=wake aria-pressed="false" aria-live="polite">Keep screen on</button>')
const wakeButton=$('#wake')
let activeRecipe=null,wanted=false,held=null,generation=0
function stopWake(pause=false){
 generation++
 if(!pause)wanted=false
 const old=held
 held=null
 wakeButton.textContent='Keep screen on'
 wakeButton.setAttribute?.('aria-pressed','false')
 if(old)old.release().catch(()=>{})
}
async function startWake(){
 if(!wanted||held||document.hidden||activeRecipe===null||!modal.open)return
 const token=++generation
 wakeButton.textContent='Cancel request'
 try{
  const lock=await navigator.wakeLock.request('screen')
  if(token!==generation||!wanted||document.hidden||!modal.open){
   await lock.release()
   return
  }
  held=lock
  const released=()=>{
   if(held!==lock)return
   held=null
   stopWake(document.hidden)
   if(!document.hidden)wakeButton.textContent='Lock ended · Retry'
  }
  lock.addEventListener('release',released,{once:true})
  if(lock.released)return released()
  wakeButton.textContent='Screen on ✓'
  wakeButton.setAttribute('aria-pressed','true')
 }catch{
  if(token!==generation)return
  stopWake()
  wakeButton.textContent='Unavailable · Retry'
 }
}
function wakeFor(id){
 if(id!==activeRecipe)stopWake()
 activeRecipe=id
 wakeButton.hidden=id===null||typeof navigator==='undefined'||!navigator.wakeLock?.request
}
wakeButton.onclick=()=>{
 if(wanted)return stopWake()
 wanted=true
 startWake()
}
modal.addEventListener?.('close',()=>{if(!modal.open)wakeFor(null)})
document.addEventListener?.('visibilitychange',()=>{
 if(document.hidden)stopWake(true)
 else if(wanted)startWake()
})

function list(items,check=false,recipeId=null){
return Object.entries(items).map(([k,n],index)=>{
const key=k+n, quantity=check && (/^(Lemons|Apples|Fennel bulb|Large eggs|Yellow onion|Garlic cloves|Scallions|Shallots|Thai chilies|Thai basil|Chipotles)/.test(k))?Math.ceil(n):n
const fraction=['','⅛','¼','⅜','½','⅝','¾','⅞'][(quantity%1)*8]; const count=fraction?(Math.floor(quantity)||'')+fraction:quantity
const s=(k==='Lemons'&&quantity<=1?'Lemon':k)+(quantity?' · '+count:'')
if(recipeId!==null)return checkLine(recipeId,"item"+index,s)
return check?'<label><input type=checkbox '+(done[key]?'checked':'')+' onchange="done[\''+key+'\']=this.checked;save()">'+s+'</label>':'<div class=row>'+s+'</div>'
}).join('')
}
function shopping(total){
 const pantry={},fresh={}
 for(const [k,v] of Object.entries(total))(/powder|paprika|thyme|seasoning|sugar|sriracha|seeds|cayenne|oil,|honey|sauce,|salt|pepper|cumin|cinnamon|cornstarch|oregano|mustard|chili flakes|flour|panko|sesame seeds/i.test(k)?pantry:fresh)[k]=v
 return list(fresh,true)+(Object.keys(pantry).length?'<h3>Check the pantry</h3>'+list(pantry,true):'')
}
function basket(){
let total={},html='<h2>Your basket</h2>'+household()+(state.reviewDinnerList?'<p>January dinners changed. Your picks are saved. Check the updated ingredients before shopping.</p><button onclick="state.reviewDinnerList=false;save();render(9)">Got it</button>':'')+(retired?'<p>Some saved recipes have left the menu. Your other selections are unchanged.</p>':'')
for(const [i,n] of Object.entries(chosen)){
const [title,,,items]=data[i]
for(const [key,num] of Object.entries(items))total[key]=(total[key]||0)+num*n
html+='<h3><button class=recipeLink onclick="openPage('+i+')">'+title+' ↗</button></h3><div class=row><button aria-label="Remove one batch" onclick="change('+i+','+(n-1)+')">−</button>'+n*(drink(i)?1:2)+(drink(i)?' drink'+(n>1?'s':''):' servings')+'<button aria-label="Add one batch" onclick="change('+i+','+(n+1)+')">+</button><button onclick="change('+i+',0)">Remove</button></div>'
}
return html+(Object.keys(total).length?'<p>Each + adds two food servings or one drink. Open a recipe to see your quantities. Whole eggs, aromatics and fruit round up after combining recipes. Rice amounts are cooked.</p><h3>Shopping list</h3>'+shopping(total)+'<button onclick="state.done && Object.keys(done).forEach(k=>delete done[k]);save();render(9)">Uncheck all</button>':'<p>Choose a dinner or a drink to start your list.</p><a href="#kitchen" onclick="modal.close()">See this week’s menu →</a>')
}
function render(i,one=false){
wakeFor(data[i]?.[5]?i:null)
$('#back').style.visibility=historyStack.length>1?'visible':'hidden'
if(i===9){$('article').innerHTML=basket();return}
let [title,tag,lead,items,steps,tip]=data[i]
const total=chosen[i]||people, factor=one?1:total
const source=dinnerSources[i]
 const [author,url,scope,curated]=source||[]
 const attribution=source?(i===17?'<p><strong>The source recipe contains peanuts.</strong> Check packaged toppings for allergens.</p>':'')+'<small>Awaiting a Seasonal kitchen test</small>':'<small>Recipe draft · Awaiting kitchen test</small>'
if(tip){
 tag=tagFor(i,factor)
 lead=sizedText(lead,factor)
 steps=steps.map(t=>sizedText(t,factor))
 if(i===45&&menu.includes(i)&&total===people)steps[1]=steps[1].replace('Fry eggs','For the weekly plan, fry '+factor+(factor===1?' egg':' eggs')+' now and keep the rest for tomorrow. Cook today’s eggs')
 items=Object.fromEntries(Object.entries(items).map(([k,num])=>[k,num*factor]))
}
const illustration=tip?'<button class="dishZoom" aria-label="Enlarge illustration" aria-expanded="false" onclick="zoomDish(this)">'+art(i)+'</button>':art(i)
$('article').innerHTML=illustration+'<small>'+tag+'</small><h2>'+title+'</h2><p>'+lead+'</p>'+(tip?
portionBlock(i,total,one)+attribution+'<br><button class=solid onclick="'+(chosen[i]?'':'chosen['+i+']=people;save();refreshCards();')+'openPage(9)">'+(chosen[i]?'View in basket':'Add to basket')+'</button>'+cookPanels(i,items,steps,tip):
'<h3>'+(i===8?'Plant':'Try this')+'</h3><p>'+items+'</p><h3>'+(i===8?'Tend':'Keep')+'</h3><p>'+steps+'</p>'+ destinations[i].map(j=>i!==8?'<button class=option onclick="openPage('+j+')">'+art(j)+'<span>'+data[j][0]+'<small>'+tagFor(j,chosen[j]||people)+' ↗</small></span></button>':btn(j,data[j][0])).join(i!==8?'':'<br>'))

if(tip){
const related=extras[i]||[]
if(related.length)$('article').innerHTML+='<h3>'+([16,17,18].includes(i)?'Still have cabbage?':'Another way to use it')+'</h3>'+related.map(j=>btn(j,data[j][0])).join('<br>')
if(i===7||i===26)$('article').innerHTML+='<button class=option onclick="openPage(8)">'+art(8)+'<span>Grow your own rosemary<small>One pot on a sunny balcony →</small></span></button>'
const guide=Object.keys(destinations).find(k=>k!=='8'&&destinations[k].includes(i))
if(guide)$('article').innerHTML+='<br>'+btn(guide,'Explore '+data[guide][0])
}
if(source) $('article').innerHTML+='<details><summary>Recipe notes & sources</summary><p>'+(curated?'Curated from':'Adapted from')+' <a href="'+url+'" target="_blank" rel="noopener">'+author+' ↗</a>. '+scope+'</p><p>Time and portions are estimates for two per batch. Allow extra time for rice and additional batches. Refrigerate the saved portion promptly. Reheat leftovers to 165°F.</p><a href="'+safetyUrl+'">FoodSafety.gov temperatures ↗</a></details>'
else if(notes[i-3]) $('article').innerHTML+='<details><summary>Recipe notes & sources</summary>'+notes[i-3]+'<p>Time and yield are estimates. This version awaits a cooking and tasting review.</p></details>'
}
const notes=[
null,
null,
'<p><a href="https://www.forkinthekitchen.com/broccolini-white-bean-crostini/">Fork in the Kitchen’s crostini</a> pair broccolini with lemony beans. We use a coarse warm mash and skillet-charred stems on larger slices for a light supper.</p>'
]


notes[10]='<p><a href="https://www.lacucinaitaliana.com/recipe/sides-and-vegetables/sicilian-salad">La Cucina Italiana</a> pairs oranges, olives and fennel. We use sweet mandarins and leave out the chili.</p>'

for(const i of [13,15])notes[i]+='<p><a href="https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures">FoodSafety.gov cooking temperatures</a></p>'

for(const [i,note] of Object.entries(sourceNotes))notes[i-3]=note
if(typeof window!=='undefined'){
window.addEventListener('hashchange',()=>{if(modal.open)modal.close();route()})
route()
}
