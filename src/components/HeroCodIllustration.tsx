export function HeroCodIllustration() {
  return (
    <svg
      viewBox="0 0 460 340"
      className="hero-reveal h-auto w-full max-w-[300px] lg:max-w-[420px]"
      role="img"
      aria-label="Ilustrasi dua mahasiswa Universitas Lancang Kuning memakai jas almamater kuning sedang transaksi COD barang di area kampus, salah satunya memakai helm motor"
    >
      <defs>
        <clipPath id="hero-campus-clip">
          <rect x="14" y="14" width="424" height="304" rx="28" />
        </clipPath>
      </defs>

      {/* Neo-brutalist offset card shadow */}
      <rect
        x="20"
        y="20"
        width="424"
        height="304"
        rx="28"
        fill="#111827"
        className="svg-dark-shadow"
      />

      <g clipPath="url(#hero-campus-clip)">
        {/* Sky backdrop */}
        <rect
          x="14"
          y="14"
          width="424"
          height="304"
          fill="#DCFCE7"
          className="svg-hero-halo"
        />

        {/* Sun */}
        <circle
          cx="388"
          cy="56"
          r="18"
          fill="#FDE047"
          stroke="#111827"
          strokeWidth="2.5"
        />

        {/* Minimal clouds */}
        <g opacity="0.92">
          <path
            d="M46 66 H102 C108 66 112 61 112 56 C112 51 107 47 101 48 C99 40 91 36 83 38 C78 33 68 34 64 41 C58 41 53 45 53 51 C47 51 42 55 42 60 C42 64 44 66 46 66 Z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="2"
            className="svg-campus-wall"
          />
          <path
            d="M306 74 H348 C353 74 356 70 356 66 C356 62 352 59 347 60 C345 54 338 52 332 55 C327 51 319 53 317 59 C311 59 306 63 306 68 C306 72 306 74 306 74 Z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="2"
            className="svg-campus-wall"
          />
        </g>

        {/* Background Campus Building (Gedung Kampus Unilak + Selembayung Melayu Riau) */}
        <g>
          {/* Selembayung roof crest */}
          <path
            d="M214 54 C220 60 226 68 238 78 M238 54 C232 60 226 68 214 78"
            fill="none"
            stroke="#FACC15"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M214 54 C220 60 226 68 238 78 M238 54 C232 60 226 68 214 78"
            fill="none"
            stroke="#111827"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Upper pitched Malay roof */}
          <path
            d="M158 104 L226 70 L294 104 Z"
            fill="#15803D"
            stroke="#111827"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M174 101 L226 76 L278 101"
            fill="none"
            stroke="#FACC15"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Lower main roof */}
          <path
            d="M108 134 L138 104 L314 104 L344 134 Z"
            fill="#166534"
            stroke="#111827"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Yellow roof fascia */}
          <rect
            x="114"
            y="130"
            width="224"
            height="8"
            rx="2"
            fill="#FACC15"
            stroke="#111827"
            strokeWidth="2.4"
          />

          {/* Campus main facade */}
          <rect
            x="122"
            y="138"
            width="208"
            height="120"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="2.8"
            className="svg-campus-wall"
          />

          {/* Campus signage plaque */}
          <rect
            x="184"
            y="144"
            width="84"
            height="17"
            rx="4"
            fill="#15803D"
            stroke="#111827"
            strokeWidth="2"
          />
          <text
            x="226"
            y="156"
            textAnchor="middle"
            fill="#FACC15"
            fontSize="9.5"
            fontWeight="800"
            letterSpacing="1"
          >
            UNILAK
          </text>

          {/* Classroom windows (left wing) */}
          <rect x="134" y="168" width="18" height="22" rx="3" fill="#BBF7D0" stroke="#111827" strokeWidth="2" />
          <rect x="158" y="168" width="18" height="22" rx="3" fill="#BBF7D0" stroke="#111827" strokeWidth="2" />
          <rect x="134" y="200" width="18" height="22" rx="3" fill="#BBF7D0" stroke="#111827" strokeWidth="2" />
          <rect x="158" y="200" width="18" height="22" rx="3" fill="#BBF7D0" stroke="#111827" strokeWidth="2" />

          {/* Classroom windows (right wing) */}
          <rect x="276" y="168" width="18" height="22" rx="3" fill="#BBF7D0" stroke="#111827" strokeWidth="2" />
          <rect x="300" y="168" width="18" height="22" rx="3" fill="#BBF7D0" stroke="#111827" strokeWidth="2" />
          <rect x="276" y="200" width="18" height="22" rx="3" fill="#BBF7D0" stroke="#111827" strokeWidth="2" />
          <rect x="300" y="200" width="18" height="22" rx="3" fill="#BBF7D0" stroke="#111827" strokeWidth="2" />

          {/* Center lobby & campus pillars */}
          <rect x="190" y="168" width="72" height="90" fill="#ECFDF5" stroke="#111827" strokeWidth="2" className="svg-campus-ground" />
          <rect x="212" y="198" width="28" height="60" rx="14" fill="#14532D" stroke="#111827" strokeWidth="2" />
          <rect x="194" y="168" width="8" height="90" fill="#F8FAFC" stroke="#111827" strokeWidth="2" className="svg-campus-wall" />
          <rect x="250" y="168" width="8" height="90" fill="#F8FAFC" stroke="#111827" strokeWidth="2" className="svg-campus-wall" />
        </g>

        {/* Campus trees (left & right) */}
        <g>
          {/* Left tree */}
          <rect x="58" y="198" width="12" height="62" rx="4" fill="#92400E" stroke="#111827" strokeWidth="2.5" />
          <circle cx="44" cy="186" r="24" fill="#16A34A" stroke="#111827" strokeWidth="2.5" />
          <circle cx="82" cy="188" r="22" fill="#15803D" stroke="#111827" strokeWidth="2.5" />
          <circle cx="64" cy="162" r="26" fill="#22C55E" stroke="#111827" strokeWidth="2.5" />

          {/* Right tree */}
          <rect x="382" y="198" width="12" height="62" rx="4" fill="#92400E" stroke="#111827" strokeWidth="2.5" />
          <circle cx="370" cy="188" r="22" fill="#15803D" stroke="#111827" strokeWidth="2.5" />
          <circle cx="406" cy="186" r="24" fill="#16A34A" stroke="#111827" strokeWidth="2.5" />
          <circle cx="388" cy="162" r="26" fill="#22C55E" stroke="#111827" strokeWidth="2.5" />

          {/* Low campus bushes */}
          <ellipse cx="96" cy="254" rx="28" ry="15" fill="#15803D" stroke="#111827" strokeWidth="2.5" />
          <ellipse cx="356" cy="254" rx="28" ry="15" fill="#15803D" stroke="#111827" strokeWidth="2.5" />
        </g>

        {/* Campus walkway / plaza */}
        <rect
          x="14"
          y="256"
          width="424"
          height="64"
          fill="#ECFDF5"
          stroke="#111827"
          strokeWidth="2.8"
          className="svg-campus-ground"
        />
        <line x1="14" y1="286" x2="438" y2="286" stroke="#111827" strokeWidth="1.5" strokeOpacity="0.16" />
        <ellipse cx="132" cy="306" rx="52" ry="8" fill="#111827" fillOpacity="0.14" />
        <ellipse cx="318" cy="306" rx="52" ry="8" fill="#111827" fillOpacity="0.14" />

        {/* === MAHASISWA KIRI (Almamater Kuning, Tanpa Helm) === */}
        <g>
          {/* Back sleeve */}
          <path
            d="M158 194 C174 206 184 220 198 228 L188 242 C172 234 158 222 148 208 Z"
            fill="#EAB308"
            stroke="#111827"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Trousers */}
          <rect
            x="96"
            y="272"
            width="68"
            height="48"
            fill="#1E293B"
            stroke="#111827"
            strokeWidth="3"
          />
          <line x1="130" y1="284" x2="130" y2="320" stroke="#111827" strokeWidth="2.5" />

          {/* Yellow Almamater Blazer (Jas Almamater Kuning Unilak) */}
          <path
            d="M90 198 C92 180 108 172 130 172 C152 172 166 180 170 198 L174 276 L86 276 Z"
            fill="#FACC15"
            stroke="#111827"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* White inner shirt */}
          <path
            d="M118 173 L144 173 L137 232 L125 232 Z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Blazer lapels */}
          <path
            d="M116 173 L108 198 L116 204 L111 214 L128 232"
            fill="none"
            stroke="#111827"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M145 173 L154 198 L146 204 L151 214 L134 232"
            fill="none"
            stroke="#111827"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Blazer buttons */}
          <circle cx="131" cy="245" r="2.6" fill="#111827" />
          <circle cx="131" cy="260" r="2.6" fill="#111827" />
          {/* Unilak green crest patch on chest */}
          <path
            d="M148 206 H160 V215 C160 219 154 222 154 222 C154 222 148 219 148 215 Z"
            fill="#15803D"
            stroke="#111827"
            strokeWidth="1.8"
          />
          <circle cx="154" cy="213" r="2" fill="#FACC15" />

          {/* Backpack shoulder strap */}
          <path
            d="M100 176 L94 238"
            fill="none"
            stroke="#1E293B"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M100 176 L94 238"
            fill="none"
            stroke="#111827"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Neck */}
          <rect
            x="121"
            y="158"
            width="20"
            height="20"
            rx="7"
            fill="#FDE2C4"
            stroke="#111827"
            strokeWidth="2.8"
          />

          {/* Head */}
          <circle cx="106" cy="140" r="6" fill="#FDE2C4" stroke="#111827" strokeWidth="2.8" />
          <ellipse
            cx="132"
            cy="137"
            rx="24"
            ry="26"
            fill="#FDE2C4"
            stroke="#111827"
            strokeWidth="3"
          />
          {/* Neat student hair */}
          <path
            d="M106 135 C104 114 118 103 137 105 C151 107 158 117 157 129 C149 121 138 119 125 123 C118 126 113 133 111 140 C108 139 106 137 106 135 Z"
            fill="#111827"
            stroke="#111827"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Eyes, cheeks & friendly smile */}
          <circle cx="129" cy="138" r="2.8" fill="#111827" />
          <circle cx="144" cy="138" r="2.8" fill="#111827" />
          <ellipse cx="123" cy="145" rx="3.5" ry="2" fill="#FDA4AF" fillOpacity="0.65" />
          <ellipse cx="148" cy="145" rx="3.5" ry="2" fill="#FDA4AF" fillOpacity="0.65" />
          <path
            d="M130 148 C134 154 142 154 145 148"
            fill="none"
            stroke="#111827"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Front arm reaching toward COD box */}
          <path
            d="M96 204 C98 228 118 242 156 244 L190 244 L190 227 L154 226 C132 225 118 216 114 202 Z"
            fill="#FACC15"
            stroke="#111827"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>

        {/* === MAHASISWA KANAN (Almamater Kuning + Pakai Helm Motor) === */}
        <g>
          {/* Back sleeve */}
          <path
            d="M292 194 C276 206 266 220 252 228 L262 242 C278 234 292 222 302 208 Z"
            fill="#EAB308"
            stroke="#111827"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Trousers */}
          <rect
            x="286"
            y="272"
            width="68"
            height="48"
            fill="#1E293B"
            stroke="#111827"
            strokeWidth="3"
          />
          <line x1="320" y1="284" x2="320" y2="320" stroke="#111827" strokeWidth="2.5" />

          {/* Yellow Almamater Blazer (Jas Almamater Kuning Unilak) */}
          <path
            d="M280 198 C284 180 298 172 320 172 C342 172 358 180 360 198 L364 276 L276 276 Z"
            fill="#FACC15"
            stroke="#111827"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* White inner shirt */}
          <path
            d="M306 173 L332 173 L325 232 L313 232 Z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Blazer lapels */}
          <path
            d="M305 173 L296 198 L304 204 L299 214 L316 232"
            fill="none"
            stroke="#111827"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M334 173 L342 198 L334 204 L339 214 L322 232"
            fill="none"
            stroke="#111827"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Blazer buttons */}
          <circle cx="319" cy="245" r="2.6" fill="#111827" />
          <circle cx="319" cy="260" r="2.6" fill="#111827" />
          {/* Unilak green crest patch on chest (left chest) */}
          <path
            d="M332 197 H344 V206 C344 210 338 213 338 213 C338 213 332 210 332 206 Z"
            fill="#15803D"
            stroke="#111827"
            strokeWidth="1.8"
          />
          <circle cx="338" cy="204" r="2" fill="#FACC15" />

          {/* Neck */}
          <rect
            x="309"
            y="158"
            width="20"
            height="20"
            rx="7"
            fill="#FDE2C4"
            stroke="#111827"
            strokeWidth="2.8"
          />

          {/* Face under helmet */}
          <ellipse
            cx="316"
            cy="141"
            rx="23"
            ry="24"
            fill="#FDE2C4"
            stroke="#111827"
            strokeWidth="3"
          />
          {/* Eyes, cheeks & happy smile */}
          <circle cx="305" cy="141" r="2.8" fill="#111827" />
          <circle cx="319" cy="141" r="2.8" fill="#111827" />
          <ellipse cx="301" cy="148" rx="3.5" ry="2" fill="#FDA4AF" fillOpacity="0.65" />
          <ellipse cx="324" cy="148" rx="3.5" ry="2" fill="#FDA4AF" fillOpacity="0.65" />
          <path
            d="M304 151 C308 157 316 157 319 151"
            fill="none"
            stroke="#111827"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Chin strap (tali helm) */}
          <path
            d="M333 154 C328 167 316 170 304 164"
            fill="none"
            stroke="#111827"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="317" cy="166" r="2.5" fill="#FACC15" stroke="#111827" strokeWidth="1.4" />

          {/* Half-face Motorcycle Helmet Shell (Helm Motor Kampus) */}
          <path
            d="M291 132 C292 103 314 93 334 98 C353 103 360 123 356 146 C353 160 341 167 331 164 L331 146 C331 134 323 128 308 128 L291 132 Z"
            fill="#15803D"
            stroke="#111827"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Inner helmet dark cheek pad */}
          <path
            d="M331 143 C337 143 341 149 340 158 C337 162 333 163 331 163 Z"
            fill="#1E293B"
            stroke="#111827"
            strokeWidth="2"
          />
          {/* Yellow racing stripe on helmet crown */}
          <path
            d="M302 106 C318 98 338 100 350 118"
            fill="none"
            stroke="#FACC15"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M302 106 C318 98 338 100 350 118"
            fill="none"
            stroke="#111827"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Raised Clear Helmet Visor (Kaca Helm) */}
          <path
            d="M284 127 C286 108 302 102 325 107 L330 127 C313 124 297 125 284 127 Z"
            fill="#BAE6FD"
            fillOpacity="0.78"
            stroke="#111827"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Visor light sheen */}
          <line x1="296" y1="112" x2="291" y2="122" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="305" y1="111" x2="300" y2="121" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          {/* Visor side pivot bolt */}
          <circle cx="330" cy="128" r="5" fill="#FACC15" stroke="#111827" strokeWidth="2.4" />

          {/* Front arm reaching toward COD box */}
          <path
            d="M356 210 C354 231 334 242 294 244 L260 244 L260 227 L296 226 C318 225 333 219 338 208 Z"
            fill="#FACC15"
            stroke="#111827"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>

        {/* === PAKET BARANG COD DI TENGAH === */}
        <g>
          {/* Floating COD badge pill */}
          <rect
            x="178"
            y="174"
            width="96"
            height="22"
            rx="11"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="2.4"
          />
          <circle cx="191" cy="185" r="5.2" fill="#15803D" />
          <path
            d="M188.6 185 L190.4 186.9 L193.6 183.3"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="233"
            y="188.5"
            textAnchor="middle"
            fill="#111827"
            fontSize="8.8"
            fontWeight="800"
          >
            COD KAMPUS
          </text>

          {/* Parcel shadow */}
          <rect
            x="196"
            y="210"
            width="64"
            height="50"
            rx="8"
            fill="#111827"
            fillOpacity="0.22"
          />
          {/* Kraft parcel box */}
          <rect
            x="193"
            y="206"
            width="64"
            height="50"
            rx="8"
            fill="#F3C583"
            stroke="#111827"
            strokeWidth="3"
          />
          {/* Green UnilakMart packing tape */}
          <rect
            x="219"
            y="206"
            width="12"
            height="50"
            fill="#15803D"
            stroke="#111827"
            strokeWidth="2.2"
          />
          {/* Shipping sticker */}
          <rect
            x="199"
            y="216"
            width="15"
            height="12"
            rx="2.5"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="1.8"
          />
          <line x1="202" y1="220" x2="211" y2="220" stroke="#111827" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="202" y1="224" x2="209" y2="224" stroke="#111827" strokeWidth="1.4" strokeLinecap="round" />

          {/* Yellow COD seal badge */}
          <rect
            x="235"
            y="236"
            width="18"
            height="14"
            rx="3"
            fill="#FACC15"
            stroke="#111827"
            strokeWidth="1.8"
          />
          <text
            x="244"
            y="245.5"
            textAnchor="middle"
            fill="#111827"
            fontSize="6.5"
            fontWeight="900"
          >
            UM
          </text>

          {/* Left student's hand gripping box */}
          <rect
            x="184"
            y="226"
            width="15"
            height="19"
            rx="7"
            fill="#FDE2C4"
            stroke="#111827"
            strokeWidth="2.8"
          />
          {/* Right student's hand gripping box */}
          <rect
            x="251"
            y="226"
            width="15"
            height="19"
            rx="7"
            fill="#FDE2C4"
            stroke="#111827"
            strokeWidth="2.8"
          />
        </g>
      </g>

      {/* Crisp outer frame stroke */}
      <rect
        x="14"
        y="14"
        width="424"
        height="304"
        rx="28"
        fill="none"
        stroke="#111827"
        strokeWidth="3.5"
        className="svg-stroke-edge"
      />
    </svg>
  );
}
