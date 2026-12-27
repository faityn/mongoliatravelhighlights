insert into public.tour_categories
  (id, eyebrow, title, subtitle, description, cta, bg, accent, published, sort_order)
values
  ('adventure', 'GO BEYOND THE ORDINARY', 'Adventure & Expeditions', 'Wild landscapes. Real adventure.', 'Track through rugged mountains, cross remote valleys and challenge yourself across Mongolia''s untouched wilderness.', 'Explore Adventures', '/images/adventure-bg.jpg', 'mountains', true, 1),
  ('nomadic', 'LIVE THE AUTHENTIC WAY', 'Nomadic Experiences', 'A life beyond the ordinary.', 'Stay with local nomadic families, learn their traditions, taste authentic food and experience Mongolia''s legendary hospitality.', 'Explore Nomadic Tours', '/images/nomadic-bg.jpg', 'tent', true, 2),
  ('gobi', 'A LAND OF ENDLESS HORIZONS', 'Gobi Desert Tours', 'Silence. Space. Wonder.', 'Explore the towering sand dunes, dramatic rock formations and ancient fossils of the legendary Gobi Desert.', 'Explore Gobi Tours', '/images/gobi-bg.jpg', 'desert', true, 3),
  ('luxury', 'RELAX IN EXTRAORDINARY PLACES', 'Luxury & Wellness', 'Mongolia, beautifully reimagined.', 'Indulge in unique stays, private experiences and rejuvenating wellness retreats in Mongolia''s most breathtaking locations.', 'Explore Luxury Tours', '/images/luxury-bg.jpg', 'wellness', true, 4),
  ('naadam', 'MONGOLIA''S GREATEST CELEBRATION', 'Naadam Festival Tours', 'Tradition, culture & unforgettable spectacle.', 'Witness the legendary Naadam Festival — where wrestling, horse racing and archery come together in a spectacular display of Mongolian heritage.', 'Explore Naadam Tours', '/images/naadam-bg.jpg', 'festival', true, 5),
  ('short', 'BIG EXPERIENCES IN LESS TIME', 'Short Tours', 'Small trips. Big memories.', 'Perfect for travelers with limited time. Discover Mongolia''s highlights with our carefully designed short tours.', 'Explore Short Tours', '/images/short-bg.jpg', 'compass', true, 6)
on conflict (id) do update set
  eyebrow = excluded.eyebrow,
  title = excluded.title,
  subtitle = excluded.subtitle,
  description = excluded.description,
  cta = excluded.cta,
  bg = excluded.bg,
  accent = excluded.accent,
  published = excluded.published,
  sort_order = excluded.sort_order;

insert into public.tours
  (slug, title, days, level, image, price, category_id, description, highlights, included, excluded, route_stops, published, sort_order)
values
  ('altai-mountain-trekking', 'Altai Mountain Trekking', '7 Days', 'Moderate', '/images/adventure-1.jpg', 1450, 'adventure', '', '[]', '[]', '[]', '[]', true, 1),
  ('horseback-expedition', 'Horseback Expedition', '6 Days', 'Moderate', '/images/adventure-2.jpg', 1250, 'adventure', '', '[]', '[]', '[]', '[]', true, 2),
  ('winter-adventure', 'Winter Adventure', '8 Days', 'Challenging', '/images/adventure-3.jpg', 1850, 'adventure', '', '[]', '[]', '[]', '[]', true, 3),
  ('family-stay-in-ger', 'Family Stay in Ger', '3 Days', 'Easy', '/images/nomadic-1.jpg', 650, 'nomadic', '', '[]', '[]', '[]', '[]', true, 1),
  ('traditional-lifestyle', 'Traditional Lifestyle', '5 Days', 'Easy', '/images/nomadic-2.jpg', 950, 'nomadic', '', '[]', '[]', '[]', '[]', true, 2),
  ('meet-the-nomads', 'Meet the Nomads', '4 Days', 'Easy', '/images/nomadic-3.JPG', 800, 'nomadic', '', '[]', '[]', '[]', '[]', true, 3),
  ('khongor-sand-dunes', 'Khongor Sand Dunes', '4 Days', 'Moderate', '/images/gobi-1.jpg', 1050, 'gobi', '', '[]', '[]', '[]', '[]', true, 1),
  ('yolyn-am-canyon', 'Yolyn Am Canyon', '5 Days', 'Moderate', '/images/gobi-2.jpg', 1250, 'gobi', '', '[]', '[]', '[]', '[]', true, 2),
  ('flaming-cliffs', 'Flaming Cliffs', '3 Days', 'Easy', '/images/gobi-3.jpg', 850, 'gobi', '', '[]', '[]', '[]', '[]', true, 3),
  ('luxury-ger-camps', 'Luxury Ger Camps', '4 Days', 'Easy', '/images/luxury-1.jpg', 1950, 'luxury', '', '[]', '[]', '[]', '[]', true, 1),
  ('wellness-retreat', 'Wellness Retreat', '6 Days', 'Easy', '/images/luxury-2.jpg', 2250, 'luxury', '', '[]', '[]', '[]', '[]', true, 2),
  ('private-journey', 'Private Journey', '7 Days', 'Moderate', '/images/luxury-3.JPG', 2850, 'luxury', '', '[]', '[]', '[]', '[]', true, 3),
  ('naadam-festival-july', 'Naadam Festival (July)', '5 Days', 'Moderate', '/images/naadam-1.JPG', 1550, 'naadam', '', '[]', '[]', '[]', '[]', true, 1),
  ('culture-festival', 'Culture & Festival', '7 Days', 'Moderate', '/images/naadam-2.JPG', 1850, 'naadam', '', '[]', '[]', '[]', '[]', true, 2),
  ('festival-adventure', 'Festival + Adventure', '8 Days', 'Challenging', '/images/naadam-3.jpg', 2150, 'naadam', '', '[]', '[]', '[]', '[]', true, 3),
  ('ulaanbaatar-city-tour', 'Ulaanbaatar City Tour', '1 Day', 'Easy', '/images/short-1.jpg', 180, 'short', '',
   '[]', '[]', '[]',
   '[{"name":"Sukhbaatar Square","coordinates":[47.9188,106.9176],"description":"Start in the central square and see the city''s best-known civic landmarks.","image":"/images/short-1.jpg"},{"name":"Gandan Monastery","coordinates":[47.9220,106.8940],"description":"Visit one of Mongolia''s most important Buddhist monasteries.","image":"/images/5-slide-mogolia-erdene0zuu-monastery-pano.jpg"},{"name":"National Museum of Mongolia","coordinates":[47.9195,106.9170],"description":"Explore exhibits covering Mongolia''s history and cultural heritage.","image":"/images/short-1.jpg"},{"name":"Zaisan Memorial","coordinates":[47.8832,106.9169],"description":"Finish with a panoramic view across Ulaanbaatar.","image":"/images/short-1.jpg"}]',
   true, 1),
  ('terelj-national-park', 'Terelj National Park', '2 Days', 'Easy', '/images/short-2.JPG', 350, 'short', '',
   '[]', '[]', '[]',
   '[{"name":"Ulaanbaatar","coordinates":[47.9184,106.9177],"description":"Depart the capital for the open countryside.","image":"/images/short-1.jpg"},{"name":"Gorkhi-Terelj National Park","coordinates":[47.9833,107.4667],"description":"Explore the park''s granite formations, river valleys and open grasslands.","image":"/images/short-2.JPG"},{"name":"Ulaanbaatar","coordinates":[47.9184,106.9177],"description":"Return to the capital after your countryside stay.","image":"/images/short-1.jpg"}]',
   true, 2),
  ('khustai-national-park', 'Khustai National Park', '2 Days', 'Easy', '/images/short-3.jpg', 420, 'short', '',
   '[]', '[]', '[]',
   '[{"name":"Ulaanbaatar","coordinates":[47.9184,106.9177],"description":"Travel west from the capital towards the steppe.","image":"/images/short-1.jpg"},{"name":"Khustai National Park","coordinates":[47.6833,103.7667],"description":"Explore the grasslands and look for the takhi, Mongolia''s wild horse.","image":"/images/short-3.jpg"},{"name":"Ulaanbaatar","coordinates":[47.9184,106.9177],"description":"Return to Ulaanbaatar after your national park visit.","image":"/images/short-1.jpg"}]',
   true, 3)
on conflict (slug) do update set
  title = excluded.title,
  days = excluded.days,
  level = excluded.level,
  image = excluded.image,
  price = excluded.price,
  category_id = excluded.category_id,
  description = excluded.description,
  highlights = excluded.highlights,
  included = excluded.included,
  excluded = excluded.excluded,
  route_stops = excluded.route_stops,
  published = excluded.published,
  sort_order = excluded.sort_order;

insert into public.site_content (key, value, group_name)
values
  ('home.hero.eyebrow', 'DISCOVER MONGOLIA', 'Home'),
  ('home.hero.title', 'Extraordinary Journeys Through Timeless Lands', 'Home'),
  ('home.hero.description', 'From vast steppes to ancient traditions, Mongolia offers unforgettable experiences for every traveler.', 'Home'),
  ('home.hero.image', '/images/2.jpg', 'Home'),
  ('home.hero.primary.label', 'Explore Our Tours', 'Home'),
  ('home.hero.primary.href', '/tours', 'Home'),
  ('home.hero.secondary.label', 'Discover Mongolia', 'Home'),
  ('home.hero.secondary.href', '#adventure', 'Home'),
  ('brand.name', 'Mongolia Travel Highlights', 'Brand'),
  ('brand.tagline', 'WILD • REAL • TIMELESS', 'Brand'),
  ('brand.logo', '', 'Brand'),
  ('brand.description', 'Discover Mongolia''s vast landscapes and living traditions with us.', 'Brand'),
  ('brand.phone', '+976 0000 0000', 'Brand'),
  ('brand.email', 'info@mongoliatravelhighlights.com', 'Brand'),
  ('brand.location', 'Ulaanbaatar, Mongolia', 'Brand'),
  ('seo.title', 'Mongolia Tours & Travel | Mongolia Travel Highlights', 'SEO'),
  ('seo.description', 'Explore Mongolia with private and small-group Gobi, nomadic, adventure and luxury tours.', 'SEO'),
  ('seo.keywords', 'Mongolia tours, Mongolia travel, Gobi Desert tours, nomadic tours Mongolia', 'SEO')
on conflict (key) do update set
  value = excluded.value,
  group_name = excluded.group_name;
