// UBAH HARGA & PAKET DI SINI. Format: ['durasi', harga]
const p = (name, items, device) => ({ name, items, device })

export default [
  { id: 'netflix', name: 'Netflix', category: 'Streaming', variants: [
    p('1U', [['1 hari',7000],['3 hari',14000],['7 hari',18000],['1 bulan',43000]]),
    p('2U', [['1 bulan',28000]]),
    p('Semi Private', [['1 bulan',49000]])] },
  { id: 'disney', name: 'Disney', category: 'Streaming', variants: [
    p('Sharing', [['1 hari',5000],['3 hari',12000],['7 hari',20000],['1 bulan',35000]])] },
  { id: 'primevideo', name: 'Prime Video', category: 'Streaming', variants: [
    p('Sharing', [['1 hari',4000],['3 hari',8000],['7 hari',12000]]),
    p('Anlim', [['1 bulan',20000]]), p('Private', [['1 bulan',35000]])] },
  { id: 'vidio', name: 'Vidio Platinum', category: 'Streaming', variants: [
    p('Private', [['1 hari',10000],['3 hari',15000],['7 hari',20000],['1 bulan',38000]], 'Mobile'),
    p('Sharing 2U', [['1 bulan',28000]], 'Mobile'),
    p('Private', [['1 hari',14000],['3 hari',21000],['7 hari',32000],['1 bulan',56000]], 'All Device'),
    p('Sharing 2U', [['1 bulan',35000]], 'All Device')] },
  { id: 'viu', name: 'Viu', category: 'Streaming', variants: [
    p('Anlim', [['1 hari',3000],['3 hari',6000],['7 hari',10000],['1 bulan',15000]])] },
  { id: 'wetv', name: 'WeTV', category: 'Streaming', variants: [
    p('Sharing', [['1 hari',5000],['3 hari',7000],['7 hari',10000],['1 bulan',15000]]),
    p('Anlim', [['1 bulan',25000]]), p('Standard', [['1 bulan',40000]])] },
  { id: 'iqiyi', name: 'iQIYI', category: 'Streaming', variants: [
    p('Sharing', [['1 hari',4000],['3 hari',8000],['7 hari',10000],['1 bulan',15000]]),
    p('Anlim', [['1 bulan',25000]]), p('Private', [['1 bulan',45000]])] },
  { id: 'loklok', name: 'Loklok', category: 'Streaming', variants: [
    p('Basic', [['1 bulan',25000]]), p('Standard', [['1 bulan',30000]])] },
  { id: 'youku', name: 'Youku', category: 'Streaming', variants: [p('Sharing', [['1 bulan',15000]])] },
  { id: 'bstation', name: 'Bstation', category: 'Streaming', variants: [
    p('Sharing', [['1 bulan',15000]]), p('Private', [['1 bulan',43000]])] },
  { id: 'viki', name: 'Viki', category: 'Streaming', variants: [
    p('Sharing Plus', [['1 bulan',20000]]), p('Private Plus', [['1 bulan',43000]])] },
  { id: 'youtube', name: 'YouTube', category: 'Streaming', variants: [
    p('Famplan', [['1 bulan',12000],['2 bulan',20000]]), p('Indplan', [['1 bulan',20000]])] },
  { id: 'spotify', name: 'Spotify', category: 'Musik', variants: [p('Famplan', [['1 bulan',25000]])] },
  { id: 'applemusic', name: 'Apple Music', category: 'Musik', variants: [p('Famplan', [['1 bulan',23000]])] },
  { id: 'canva', name: 'Canva', category: 'Editing', needsEmail: true, variants: [
    p('Desainer', [['1 hari',2000],['3 hari',4000],['7 hari',5000],['1 bulan',10000],['2 bulan',12000],['3 bulan',15000],['4 bulan',18000]])] },
  { id: 'capcut', name: 'CapCut', category: 'Editing', variants: [
    p('Sharing', [['7 hari',18000],['1 bulan',35000]]), p('Private', [['7 hari',26000],['1 bulan',48000]])] },
  { id: 'picsart', name: 'Picsart', category: 'Editing', variants: [
    p('Sharing', [['1 bulan',15000]]), p('Private', [['1 bulan',25000]])] },
  { id: 'gpt', name: 'GPT Plus', category: 'Produktivitas', variants: [
    p('Sharing 5U', [['1 hari',15000],['3 hari',20000],['7 hari',30000],['1 bulan',55000]])] },
  { id: 'ms365', name: 'MS 365', category: 'Produktivitas', variants: [p('Famplan', [['1 bulan',15000]])] },
  { id: 'camscanner', name: 'CamScanner', category: 'Produktivitas', variants: [p('Sharing', [['1 bulan',20000]])] },
  { id: 'duolingo', name: 'Duolingo Super', category: 'Belajar & Baca', variants: [
    p('Famplan', [['1 bulan',20000]]), p('Indplan', [['1 bulan',30000]])] },
  { id: 'wattpad', name: 'Wattpad', category: 'Belajar & Baca', variants: [p('Sharing', [['1 bulan',15000]])] },
]
