'use client';
import {useState} from 'react';
import {ArrowUpRight, MapPin, Minus, Plus} from 'lucide-react';
import shop from '../shop.json';

export default function Visit() {
  const [zoom, setZoom] = useState(1);
  const destination = encodeURIComponent('ZENSKA, ' + shop.address);
  const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + destination;

  return <section id="visite" className="boutique-visit" aria-labelledby="visit-title">
    <div className="visit-info">
      <small>SUDOESTE · BRASÍLIA</small>
      <h2 id="visit-title">Visite a boutique.</h2>
      <p>Conheça a curadoria pessoalmente e experimente suas peças favoritas.</p>
      <address><MapPin size={19} aria-hidden="true"/>{shop.address}</address>
      <a className="pill dark" href={directions} target="_blank" rel="noreferrer">
        Traçar rota <ArrowUpRight size={17} aria-hidden="true"/>
      </a>
    </div>
    <div className="visit-map">
      <div className="visit-map-label"><MapPin size={16} aria-hidden="true"/> ZENSKA · Sudoeste</div>
      <div className="map-diagram">
        <div className="map-plan" style={{scale: Math.pow(1.28,zoom-1)}}>
          <div className="map-neighborhood">SUDOESTE</div>
          <div className="map-block map-block-top"/>
          <div className="map-block map-block-left"/>
          <div className="map-block map-block-right"/>
          <div className="map-block map-block-bottom"/>
          <a className="map-pin" href={shop.maps} target="_blank" rel="noreferrer"
            aria-label="Ver a ZENSKA no Google Maps">
            <MapPin size={23} aria-hidden="true"/><span>ZENSKA<small>CLSW 104 · Bloco B</small></span>
          </a>
        </div>
        <div className="map-zoom" aria-label="Zoom do mapa">
          <button type="button" disabled={zoom===3} onClick={()=>setZoom(zoom+1)} aria-label="Ampliar mapa"><Plus size={19}/></button>
          <button type="button" disabled={zoom===0} onClick={()=>setZoom(zoom-1)} aria-label="Reduzir mapa"><Minus size={19}/></button>
        </div>
      </div>
      <p className="map-disclaimer">Mapa esquemático <a href={shop.maps} target="_blank" rel="noreferrer">Ver no Google Maps</a></p>
    </div>
  </section>;
}
