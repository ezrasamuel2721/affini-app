const crypto=require("crypto");const {put,get}=require("@vercel/blob");
const PATH="affini/state.enc";const TTL=60*60*24*7;
const CATS=[
["government","Government","Moottimma", "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85"],
["private","Private organizations","Huurate uurrisate", "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85"],
["business","Business","Moottimma", "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85"],
["health","Health","Fayyimma", "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85"],
["education","Education","Barnoota", "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=85"],
["food","Food & restaurants","Maashsha nna restorante", "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85"],
["hotel","Hotels & tourism","Hotela nna turismi", "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85"],
["automotive","Cars & automotive","Oto nna motora", "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85"],
["realestate","Housing & real estate","Mani nna qabeenya", "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=85"],
["agriculture","Agriculture","Hulchimmanna", "https://images.unsplash.com/ph¶»§q«^