export default function ProductImage({ className = "", accentColor, image, name = "", brand = "" }) {
  const color = accentColor || "#c9a227";
  
  // Custom brand SVG renderers for fallback
  const renderBrandSvg = () => {
    const isPuma = brand.toLowerCase() === "puma";
    const isVans = brand.toLowerCase() === "vans";

    if (isPuma) {
      return (
        <svg viewBox="0 0 440 320" style={{ width: "85%", height: "85%", opacity: 0.95 }} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Suede Upper Body */}
          <path d="M50 250 C40 210 50 170 80 160 C105 152 125 155 140 145 C155 135 165 110 190 105 C220 100 270 102 310 120 C345 135 375 160 390 185 C405 210 400 235 385 250 C365 262 320 262 280 260 L70 260 C58 258 52 255 50 250 Z" fill={color} />
          {/* Soles */}
          <path d="M50 250 L385 250 C395 250 400 255 390 262 C370 275 320 275 280 275 L70 275 C58 275 48 268 50 250 Z" fill="#ffffff" stroke="#e0e0e0" strokeWidth="1" />
          {/* White Puma Formstrip */}
          <path d="M120 190 C180 145 280 140 330 180 C360 205 375 228 380 248 C340 235 280 215 220 215 C160 215 130 205 120 190 Z" fill="#ffffff" />
          {/* Gold foil details */}
          <path d="M180 135 L200 130" stroke="#D4AF37" strokeWidth="2.5" />
          {/* Laces */}
          <line x1="170" y1="130" x2="205" y2="115" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          <line x1="180" y1="145" x2="215" y2="130" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    }

    if (isVans) {
      return (
        <svg viewBox="0 0 440 320" style={{ width: "85%", height: "85%", opacity: 0.95 }} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Vans Upper Body */}
          <path d="M48 245 C38 215 48 185 75 178 C98 172 118 175 132 165 C146 155 155 130 180 125 C208 120 255 122 295 138 C332 152 362 172 378 195 C392 215 390 235 375 245 C355 255 315 255 275 252 L70 252 C58 250 50 248 48 245 Z" fill={color} />
          {/* Rubber Midsole */}
          <path d="M48 245 L375 245 C385 245 390 250 380 258 C360 268 315 268 275 268 L70 268 C58 268 48 262 48 245 Z" fill="#ffffff" stroke="#e0e0e0" strokeWidth="1" />
          {/* Rubber Toe Cap */}
          <path d="M340 215 C355 225 370 235 375 245 L345 245 Z" fill="#ffffff" opacity="0.9" />
          {/* Wavy Vans Sidestripe */}
          <path d="M110 195 Q220 145 330 205 Q360 220 370 235 C360 225 340 215 310 215 Q220 215 130 210 Q120 205 110 195 Z" fill="#ffffff" />
          {/* Laces */}
          <line x1="165" y1="150" x2="200" y2="135" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          <line x1="175" y1="165" x2="210" y2="150" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    }

    // Default general sneaker outline
    return (
      <svg viewBox="0 0 440 320" style={{ width: "85%", height: "85%", opacity: 0.7 }} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M48 252 C36 222 42 196 78 188 C100 183 118 187 132 174 C148 158 158 130 184 120 C220 106 272 110 312 126 C354 142 380 162 396 188 C414 220 408 250 392 264 C370 280 328 282 286 280 L66 280 C52 278 46 264 48 252 Z" fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M66 280 C52 278 46 264 48 252 L78 252 C82 264 82 274 84 280 Z" fill={color} stroke="none" opacity="0.3" />
        <path d="M66 280 L286 280 C328 282 370 280 392 264 C400 258 405 250 392 258 C360 274 320 276 280 274 L84 274 C76 274 70 278 66 280 Z" fill={color} stroke="none" />
        <line x1="180" y1="150" x2="226" y2="128" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="190" y1="168" x2="240" y2="148" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="200" y1="186" x2="252" y2="168" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M132 174 C148 158 158 130 184 120 C220 106 272 110 312 126" fill="none" stroke={color} strokeWidth="2" strokeDasharray="6 7" />
      </svg>
    );
  };

  return (
    <div className={className} style={{ background: `linear-gradient(135deg, ${color}22, ${color}08)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {/* Decorative Frame */}
      <div style={{
        width: "92%",
        height: "88%",
        border: `2px solid ${color}44`,
        borderRadius: "12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        boxShadow: `inset 0 0 20px ${color}11, 0 0 15px ${color}15`,
      }}>
        {/* Corner Accents */}
        <div style={{ position: "absolute", top: "-2px", left: "-2px", width: "16px", height: "16px", borderTop: `3px solid ${color}`, borderLeft: `3px solid ${color}`, borderRadius: "12px 0 0 0" }} />
        <div style={{ position: "absolute", top: "-2px", right: "-2px", width: "16px", height: "16px", borderTop: `3px solid ${color}`, borderRight: `3px solid ${color}`, borderRadius: "0 12px 0 0" }} />
        <div style={{ position: "absolute", bottom: "-2px", left: "-2px", width: "16px", height: "16px", borderBottom: `3px solid ${color}`, borderLeft: `3px solid ${color}`, borderRadius: "0 0 0 12px" }} />
        <div style={{ position: "absolute", bottom: "-2px", right: "-2px", width: "16px", height: "16px", borderBottom: `3px solid ${color}`, borderRight: `3px solid ${color}`, borderRadius: "0 0 12px 0" }} />
        
        {/* Sneaker image / SVG */}
        {image ? (
          <img 
            src={image} 
            alt={name || "Sneaker"} 
            style={{ width: "95%", height: "95%", objectFit: "contain", borderRadius: "8px", filter: "drop-shadow(0px 10px 15px rgba(0,0,0,0.35))" }}
          />
        ) : (
          renderBrandSvg()
        )}
      </div>
      {/* Brand Label */}
      <span style={{ position: "absolute", bottom: "10px", color, fontSize: "10px", fontWeight: 700, opacity: 0.3, letterSpacing: "3px", textTransform: "uppercase" }}>{brand || "KICKRIFT"}</span>
    </div>
  );
}

