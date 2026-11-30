/* Great Steps – category content.
   Every category appears in the top menu (as a drop-down) and in the
   "Explore" selectors on the home page. Each item opens its own view. */

window.GS_CATEGORIES = [
  {
    id: "physical", name: "Physical Activity", emoji: "🏃", color: "#ff006e",
    tagline: "Move every day to lower LDL and build muscle strength.",
    items: [
      {
        id: "cardio", title: "Cardio for Lower LDL", emoji: "❤️",
        html: `
        <p class="lead">Regular aerobic exercise helps raise HDL ("good") cholesterol, lowers triglycerides and supports a lower LDL — especially together with a fibre-rich diet and a healthy weight.</p>
        <div class="grid-2">
          <div class="card tint-pink"><h4>🎯 Your daily target</h4><p><b>30 minutes</b> of moderate cardio (≈150+ min per week). You should be able to talk but not sing.</p></div>
          <div class="card tint-orange"><h4>✅ Good choices</h4><ul><li>Brisk walking (easiest to start)</li><li>Cycling or a stationary bike</li><li>Swimming</li><li>Dancing, skipping rope</li><li>Weekend hiking (counts as cardio + hobby!)</li></ul></div>
        </div>
        <h4>Weekly cardio plan</h4>
        <table class="tbl"><tr><th>Day</th><th>Activity</th><th>Time</th></tr>
          <tr><td>Mon</td><td>Brisk walk</td><td>30 min</td></tr>
          <tr><td>Tue</td><td>Cycling / intervals (1 min fast, 2 min easy)</td><td>30 min</td></tr>
          <tr><td>Wed</td><td>Brisk walk + stairs</td><td>30 min</td></tr>
          <tr><td>Thu</td><td>Swim or dance</td><td>30 min</td></tr>
          <tr><td>Fri</td><td>Brisk walk</td><td>30 min</td></tr>
          <tr><td>Sat</td><td>Hike with the family</td><td>60–120 min</td></tr>
          <tr><td>Sun</td><td>Easy walk / active rest</td><td>20–30 min</td></tr>
        </table>
        <p class="tip">💡 Tip: a 10-minute walk after each meal adds up to 30 minutes and helps blood sugar too.</p>`
      },
      {
        id: "strength", title: "Muscle Strength Training", emoji: "🏋️",
        html: `
        <p class="lead">Strength training builds muscle, protects joints and improves metabolism. Train each muscle group 2–3 times a week and rotate the focus daily.</p>
        <div class="grid-3">
          <div class="card tint-orange"><h4>Day A – Lower body</h4><ul><li>Squats 3×12</li><li>Lunges 3×10 each leg</li><li>Glute bridges 3×15</li><li>Calf raises 3×20</li></ul></div>
          <div class="card tint-purple"><h4>Day B – Upper body</h4><ul><li>Push-ups (knee or full) 3×10</li><li>Dumbbell / bottle rows 3×12</li><li>Shoulder press 3×10</li><li>Biceps curls 3×12</li></ul></div>
          <div class="card tint-teal"><h4>Day C – Core &amp; mobility</h4><ul><li>Plank 3×30–45 s</li><li>Dead bug 3×10</li><li>Bird dog 3×10</li><li>Side plank 2×20 s each</li></ul></div>
        </div>
        <h4>Rules for progress</h4>
        <ul class="checks"><li>Warm up 5 minutes before you start.</li><li>Add 1–2 reps or a little weight each week (progressive overload).</li><li>Rest 60–90 seconds between sets.</li><li>Eat protein at every meal: dal, beans, eggs, fish, tofu, Greek yoghurt.</li><li>Sleep 7–8 hours – muscles grow while you rest.</li></ul>
        <p class="tip">💡 Rotate A → B → C → A … Your daily target is <b>30 minutes</b>.</p>`
      },
      {
        id: "workoutplan", title: "My Daily Timetable", emoji: "🗓️",
        html: `
        <p class="lead">A sample day that fits all your goals. Move the blocks to suit your work hours — the total time is what counts.</p>
        <table class="tbl timetable">
          <tr><th>Time</th><th>Activity</th><th>Goal</th></tr>
          <tr class="r-mind"><td>6:00 – 6:20</td><td>🧘 Yoga &amp; breathing</td><td>Mental health</td></tr>
          <tr class="r-phys"><td>6:20 – 6:50</td><td>❤️ Brisk walk / cardio</td><td>Lower LDL</td></tr>
          <tr class="r-phys"><td>6:50 – 7:20</td><td>🏋️ Strength (A / B / C)</td><td>Muscle strength</td></tr>
          <tr class="r-diet"><td>7:30</td><td>🥣 Oats + fruit + nuts breakfast</td><td>Soluble fibre</td></tr>
          <tr class="r-career"><td>Lunch break</td><td>📚 Study block 1 (45 min)</td><td>Career</td></tr>
          <tr class="r-family"><td>17:30 – 20:30</td><td>👨‍👩‍👧 Kids time – play, homework, cook dinner together</td><td>3 hours with kids</td></tr>
          <tr class="r-mind"><td>(inside kids time)</td><td>🍳 Cook a healthy dinner</td><td>Hobby</td></tr>
          <tr class="r-career"><td>20:45 – 23:00</td><td>📚 Study block 2 (2 h 15 min, with a break)</td><td>Career</td></tr>
          <tr class="r-mind"><td>23:00</td><td>😴 Sleep</td><td>Recovery</td></tr>
        </table>
        <p class="tip">💡 Weekends: a family hike counts for cardio, hobby AND kids time.</p>`
      }
    ]
  },
  {
    id: "diet", name: "Diet", emoji: "🥗", color: "#fb5607",
    tagline: "Eat to lower LDL: more fibre and healthy fats, less saturated fat.",
    items: [
      {
        id: "eatmore", title: "LDL-Lowering Foods", emoji: "🥑",
        html: `
        <p class="lead">These foods are known to help bring LDL down. Try to include something from each group every day.</p>
        <div class="grid-3">
          <div class="card tint-green"><h4>🌾 Soluble fibre</h4><p>Oats, barley, beans, chickpeas, lentils (dal), apples, oranges, guava, okra, flaxseed. Aim for 5–10 g of soluble fibre a day.</p></div>
          <div class="card tint-yellow"><h4>🥜 Nuts &amp; seeds</h4><p>A small handful (~30 g) of almonds, walnuts or peanuts; chia and flax seeds.</p></div>
          <div class="card tint-blue"><h4>🐟 Omega-3</h4><p>Salmon, sardines or mackerel twice a week; walnuts and flax if vegetarian.</p></div>
          <div class="card tint-teal"><h4>🫒 Healthy oils</h4><p>Olive, mustard, rice-bran or canola oil instead of butter, ghee or palm oil.</p></div>
          <div class="card tint-pink"><h4>🍎 5 fruit &amp; veg a day</h4><p>Fill half the plate with vegetables. Whole fruit beats juice.</p></div>
          <div class="card tint-purple"><h4>🫘 Plant protein / soy</h4><p>Tofu, soy milk, edamame and pulses can replace some red meat.</p></div>
        </div>`
      },
      {
        id: "eatless", title: "Foods to Limit", emoji: "🚫",
        html: `
        <p class="lead">Saturated and trans fats push LDL up. Cut these down rather than aiming for perfection.</p>
        <table class="tbl"><tr><th>Limit</th><th>Swap for</th></tr>
          <tr><td>Fried snacks, samosas, chips</td><td>Roasted chana, makhana, popcorn without butter</td></tr>
          <tr><td>Butter, ghee, cream, coconut/palm oil</td><td>Olive or mustard oil, small amounts</td></tr>
          <tr><td>Red &amp; processed meat (sausage, bacon)</td><td>Fish, skinless chicken, beans, tofu</td></tr>
          <tr><td>Bakery items, biscuits, pastries (trans fats)</td><td>Fruit, nuts, homemade oat bars</td></tr>
          <tr><td>Full-fat cheese &amp; milk</td><td>Low-fat milk, curd, paneer in moderation</td></tr>
          <tr><td>Sugary drinks, sweets</td><td>Water, lemon water, herbal tea</td></tr>
        </table>
        <p class="tip">💡 Read labels: avoid "partially hydrogenated oil".</p>`
      },
      {
        id: "mealplan", title: "Sample Meal Plan", emoji: "🍽️",
        html: `
        <div class="grid-2">
          <div class="card tint-yellow"><h4>🌅 Breakfast</h4><p>Oats porridge with apple, cinnamon, walnuts and flaxseed — or vegetable oats upma.</p></div>
          <div class="card tint-green"><h4>🥪 Mid-morning</h4><p>A fruit (guava, orange or apple) + green tea.</p></div>
          <div class="card tint-orange"><h4>🍛 Lunch</h4><p>Brown rice or 2 multigrain rotis, dal/rajma, big vegetable sabzi, salad, curd.</p></div>
          <div class="card tint-teal"><h4>🥜 Evening</h4><p>Handful of nuts or roasted chana + buttermilk.</p></div>
          <div class="card tint-purple"><h4>🌙 Dinner</h4><p>Grilled fish or tofu/paneer tikka, sautéed vegetables, small portion of millet or quinoa.</p></div>
          <div class="card tint-blue"><h4>💧 All day</h4><p>8 glasses of water.</p></div>
        </div>`
      },
      {
        id: "dietcheck", title: "Daily Diet Checklist", emoji: "☑️",
        html: `
        <p class="lead">These five checks are scored in your Daily Check-in (each = 20% of the diet score).</p>
        <ol class="big-list">
          <li>🌾 Ate soluble fibre (oats / beans / dal / barley)</li>
          <li>🍎 Ate 5 servings of fruit &amp; vegetables</li>
          <li>🚫 Avoided fried, processed and high saturated-fat food</li>
          <li>🥜 Had nuts, seeds or omega-3 fish</li>
          <li>💧 Drank 8 glasses of water</li>
        </ol>`
      }
    ]
  },
  {
    id: "mind", name: "Mind & Hobbies", emoji: "🧘", color: "#8338ec",
    tagline: "Yoga, hiking and cooking for a calm and happy mind.",
    items: [
      {
        id: "yoga", title: "Yoga Routine", emoji: "🧘",
        html: `
        <p class="lead">20 minutes a day of yoga lowers stress, improves sleep and flexibility.</p>
        <table class="tbl"><tr><th>Minutes</th><th>Practice</th></tr>
          <tr><td>0–3</td><td>Sit quietly, deep belly breathing</td></tr>
          <tr><td>3–9</td><td>Sun Salutations (Surya Namaskar) × 4 rounds, slowly</td></tr>
          <tr><td>9–14</td><td>Tree, Warrior II, Triangle, Cat-Cow, Child's pose</td></tr>
          <tr><td>14–18</td><td>Anulom Vilom (alternate nostril) &amp; Bhramari breathing</td></tr>
          <tr><td>18–20</td><td>Shavasana – full relaxation</td></tr>
        </table>
        <p class="tip">💡 Do it at the same time daily — habit beats motivation.</p>`
      },
      {
        id: "hike", title: "Hiking", emoji: "🥾",
        html: `
        <p class="lead">Hiking combines cardio, nature, and family time. Plan one hike every weekend.</p>
        <div class="grid-2">
          <div class="card tint-green"><h4>🎒 Packing list</h4><ul><li>Water (0.5 L per hour)</li><li>Fruit, nuts, sandwiches</li><li>Cap, sunscreen, light jacket</li><li>Good shoes, small first-aid kit</li></ul></div>
          <div class="card tint-blue"><h4>📈 Build up</h4><ul><li>Weeks 1–2: 3–5 km flat trail</li><li>Weeks 3–4: 5–7 km with some climb</li><li>Month 2+: longer trails, kids' pace</li><li>Make it a game: spot birds, collect leaves</li></ul></div>
        </div>`
      },
      {
        id: "cooking", title: "Healthy Cooking", emoji: "🍳",
        html: `
        <p class="lead">Cooking is a creative, relaxing hobby — and the best way to control what you eat. Cook with your kids to double the benefit.</p>
        <div class="grid-3">
          <div class="card tint-yellow"><h4>🥣 Masala oats</h4><p>Oats, onion, tomato, peas, carrot, a little olive oil, turmeric. 15 min.</p></div>
          <div class="card tint-orange"><h4>🍲 Rajma / chana bowl</h4><p>Beans, brown rice, salad, lemon. High fibre, high protein.</p></div>
          <div class="card tint-teal"><h4>🐟 Lemon herb fish</h4><p>Baked fish with garlic, lemon, herbs and steamed vegetables.</p></div>
          <div class="card tint-green"><h4>🥗 Sprout salad</h4><p>Moong sprouts, cucumber, tomato, coriander, chaat masala.</p></div>
          <div class="card tint-pink"><h4>🍪 Oat-date bites</h4><p>Oats, dates, peanut butter, flaxseed — no baking. Kids love them.</p></div>
          <div class="card tint-purple"><h4>🥘 Vegetable millet khichdi</h4><p>Millet, moong dal and mixed vegetables in one pot.</p></div>
        </div>`
      }
    ]
  },
  {
    id: "family", name: "Family Time", emoji: "👨‍👩‍👧", color: "#06d6a0",
    tagline: "3 hours of valuable, present time with your kids every day.",
    items: [
      {
        id: "kidsplan", title: "3-Hour Kids Plan", emoji: "⏰",
        html: `
        <p class="lead">Quality time means phone away and full attention. Split the 3 hours into blocks:</p>
        <table class="tbl"><tr><th>Block</th><th>Ideas</th><th>Time</th></tr>
          <tr><td>🎲 Play</td><td>Board games, ball games, building blocks, drawing</td><td>45 min</td></tr>
          <tr><td>📖 Learn</td><td>Homework help, reading stories together, puzzles</td><td>45 min</td></tr>
          <tr><td>🍳 Create</td><td>Cook dinner together, crafts, gardening</td><td>45 min</td></tr>
          <tr><td>💬 Talk</td><td>Dinner without screens, "best part of your day", bedtime story</td><td>45 min</td></tr>
        </table>`
      },
      {
        id: "kidsideas", title: "Activity Ideas", emoji: "🎨",
        html: `
        <div class="grid-3">
          <div class="card tint-pink"><h4>🏃 Active</h4><ul><li>Evening walk / cycling</li><li>Dance party</li><li>Kids' yoga poses</li><li>Weekend hike</li></ul></div>
          <div class="card tint-yellow"><h4>🧠 Learning</h4><ul><li>Library visit</li><li>Science experiments</li><li>Spelling / math games</li><li>Teach them something you are studying</li></ul></div>
          <div class="card tint-blue"><h4>❤️ Bonding</h4><ul><li>Family movie night</li><li>Photo album stories</li><li>Plant and care for a plant</li><li>Gratitude jar</li></ul></div>
        </div>
        <p class="tip">💡 Combine goals: a walk with the kids counts for cardio AND kids time.</p>`
      }
    ]
  },
  {
    id: "career", name: "Career & Study", emoji: "📚", color: "#3a86ff",
    tagline: "3 focused hours of study every day for a better career.",
    items: [
      {
        id: "studyplan", title: "3-Hour Study Plan", emoji: "🎓",
        html: `
        <p class="lead">Break the 3 hours into focused sessions using the Pomodoro method (25 min focus + 5 min break).</p>
        <table class="tbl"><tr><th>Session</th><th>What</th><th>Time</th></tr>
          <tr><td>1</td><td>Review yesterday's notes (spaced repetition)</td><td>30 min</td></tr>
          <tr><td>2</td><td>Learn new material (course / book / video)</td><td>60 min</td></tr>
          <tr><td>3</td><td>Practise — exercises, projects, coding, mock tests</td><td>60 min</td></tr>
          <tr><td>4</td><td>Career building — CV, LinkedIn, networking, portfolio</td><td>30 min</td></tr>
        </table>`
      },
      {
        id: "focus", title: "Focus & Career Tips", emoji: "🚀",
        html: `
        <ul class="checks">
          <li>Write a 90-day career goal (a certificate, a new skill, a job role).</li>
          <li>Break it into weekly milestones and tick them off.</li>
          <li>Study at the same time and place every day.</li>
          <li>Phone in another room during study sessions.</li>
          <li>Teach what you learn — explain it to your kids or write a note.</li>
          <li>Every Sunday: review progress and plan next week.</li>
        </ul>`
      }
    ]
  },
  {
    id: "tracker", name: "Tracker", emoji: "📊", color: "#ffbe0b",
    tagline: "Fill your day, see your score, find your gaps.",
    items: [
      { id: "checkin",  title: "Daily Check-in",  emoji: "✍️", app: "checkin" },
      { id: "progress", title: "My Progress",     emoji: "📈", app: "progress" },
      { id: "weekly",   title: "Weekly Report",   emoji: "🗒️", app: "weekly" },
      { id: "settings", title: "Targets & Data / Excel", emoji: "⚙️", app: "settings" }
    ]
  }
];
