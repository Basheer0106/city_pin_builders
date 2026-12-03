-- City Pin Builders: copies the 11 listings that are on the website today into the database.
-- Run this ONCE, after schema.sql, in Supabase -> SQL Editor. Running it twice would add them twice.
-- Their photos stay in the website's own folder (/media/listings/...), so nothing needs uploading.

insert into public.properties (title, type, status, sold, area, price, band, detail, image_url, post_url, published, sort) values
  ('Plots from ₹10 Lakhs', 'plot', 'sale', false, 'Pennagaram', '₹10 Lakhs', 'lakh', 'Plots', '/media/listings/1.jpg', 'https://www.instagram.com/citypinbuilders/reel/DgRFXMkzl-2/', true, 0),
  ('40 Cent Agricultural Land', 'farm', 'sale', false, null, 'On request', 'request', '40 Cents', '/media/listings/2.jpg', 'https://www.instagram.com/citypinbuilders/reel/DgL7bOBMa4k/', true, 1),
  ('2 BHK Ground Floor House', 'house', 'rent', false, 'Nelli Nagar', '₹10,000 / month', 'rent', 'Opp. Dharmapuri Railway Station', '/media/listings/3.jpg', 'https://www.instagram.com/citypinbuilders/p/DgJh4eBTz8q/', true, 2),
  ('Commercial Land For Sale', 'commercial', 'sale', false, null, 'On request', 'request', 'Road access · Clear documents', '/media/listings/4.jpg', 'https://www.instagram.com/citypinbuilders/reel/DgGx1afBZpK/', true, 3),
  ('22 Cent Land at ₹300 / sq ft', 'plot', 'sale', false, null, '₹300 / sq ft', 'sqft', '22 Cents', '/media/listings/5.jpg', 'https://www.instagram.com/citypinbuilders/reel/DgBoPv2Brkr/', true, 4),
  ('1,144 sq ft Land For Sale', 'plot', 'sale', false, null, 'On request', 'request', '1,144 sq ft', '/media/listings/6.jpg', 'https://www.instagram.com/citypinbuilders/reel/Df8erkUh0mh/', true, 5),
  ('Plots from ₹9 Lakhs', 'plot', 'sale', false, null, '₹9 Lakhs', 'lakh', 'Plots', '/media/listings/7.jpg', 'https://www.instagram.com/citypinbuilders/reel/Df3VHNshnWH/', true, 6),
  ('Budget-Friendly House For Sale', 'house', 'sale', false, null, 'Low price', 'request', 'Ready house', '/media/listings/8.jpg', 'https://www.instagram.com/citypinbuilders/reel/DfyLjUzBwiq/', true, 7),
  ('Plots in the VIP Area', 'plot', 'sale', false, null, 'On request', 'request', 'Plots', '/media/listings/9.jpg', 'https://www.instagram.com/citypinbuilders/reel/DftB4p8B87V/', true, 8),
  ('North-Facing Plot near Bus Stand', 'plot', 'sale', false, null, 'On request', 'request', '150 ft from bus stand', '/media/listings/10.jpg', 'https://www.instagram.com/citypinbuilders/reel/Dfn4XxIBY0j/', true, 9),
  ('North-Facing Plot, Pennagaram Bypass', 'plot', 'sale', false, 'Chinnathadangam', '₹2,200 / sq ft', 'sqft', '1,500 sq ft', '/media/listings/11.jpg', 'https://www.instagram.com/citypinbuilders/p/DfmDZW_TtBR/', true, 10),
  ('Plot For Sale in Krishnagiri', 'plot', 'sale', false, 'Krishnagiri', 'On request', 'request', 'Plot', '/media/listings/12.jpg', 'https://www.instagram.com/citypinbuilders/reel/DgbYMryMOu5/', true, 11),
  ('House For Rent near Pattalamman Koil', 'house', 'rent', false, 'Dharmapuri', 'On request', 'rent', 'Near Pattalamman Koil', '/media/listings/13.jpg', 'https://www.instagram.com/citypinbuilders/p/DgY6T8YzOmG/', true, 12),
  ('2 East-Facing Plots near Collector Bungalow', 'plot', 'sale', false, 'Dharmapuri', 'On request', 'request', '2 plots, east facing', '/media/listings/14.jpg', 'https://www.instagram.com/citypinbuilders/reel/DgWTkORTA6T/', true, 13),
  ('Budget-Friendly House For Sale', 'house', 'sale', false, 'Dharmapuri', 'Low price', 'request', 'Ready house', '/media/listings/15.jpg', 'https://www.instagram.com/citypinbuilders/p/DfxVFSzT0im/', true, 14),
  ('Commercial Land For Sale', 'commercial', 'sale', false, 'Dharmapuri', 'On request', 'request', 'Road access', '/media/listings/16.jpg', 'https://www.instagram.com/citypinbuilders/reel/Dfiuy0FsTkw/', true, 15),
  ('Shop For Rent in Pennagaram', 'commercial', 'rent', false, 'Pennagaram', 'On request', 'rent', 'Commercial shop', '/media/listings/17.jpg', 'https://www.instagram.com/citypinbuilders/reel/DfbAUvYMh6c/', true, 16),
  ('1,000 sq ft Plot near New Bus Stand', 'plot', 'sale', false, 'Dharmapuri', 'On request', 'request', '1,000 sq ft', '/media/listings/18.jpg', 'https://www.instagram.com/citypinbuilders/reel/DfYbjkaMQKn/', true, 17),
  ('House For Sale at ₹25 Lakhs (DTCP / RERA)', 'house', 'sale', false, 'Dharmapuri', '₹25 Lakhs', 'lakh', 'DTCP & RERA approved', '/media/listings/19.jpg', 'https://www.instagram.com/citypinbuilders/reel/DfV20Wlsluc/', true, 18);
