import config from '../config'
import { img, wa } from '../utils'
export default function Info() {
  const pay = config.payment, qris = img('qris')
  return (
    <section id="info">
      <div className="box"><h2>Pembayaran</h2>
        <h3>QRIS</h3>
        {qris ? <><img className="qris" src={qris} alt="Kode QRIS toko" /><p>{pay.qrisNote}</p></>
          : <p className="empty">Gambar QRIS belum tersedia. Minta QRIS ke admin.</p>}
        <h3>ShopeePay (SPay)</h3>
        <p>{pay.shopeepayNumber ? `${pay.shopeepayNumber} ${pay.shopeepayName && `a.n. ${pay.shopeepayName}`}` : 'Minta nomor ShopeePay ke admin.'}</p>
      </div>
      <div className="box"><h2>Garansi</h2>{config.warranty.map((w) => <p key={w}>{w}</p>)}</div>
      <div className="box"><h2>Jam operasional</h2><p>{config.hours}</p>
        <a className="btn" href={wa('Halo kak')} target="_blank" rel="noreferrer">Chat admin</a></div>
    </section>
  )
}
