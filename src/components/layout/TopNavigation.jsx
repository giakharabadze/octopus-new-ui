import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import clsx from 'clsx';
import { fallbackIcon } from '../../data/navigation.js';

function hasActiveChild(item, activePage) {
  return item.children?.some(
    (child) => child.id === activePage || hasActiveChild(child, activePage)
  );
}

function OctopusLogoMark() {
  return (
    <svg
      className="brand-logo"
      aria-label="Logo"
      viewBox="0 0 480 417"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Logo</title>
      <path d="M181 102.25L182 103.25L183.75 106.25L186.25 110L188.5 114L192 120L195 125.5L197.25 129.25L200 134.25L204.25 141.25L207.25 146.75L211.25 153.5L213.75 158L216.5 162.75L220 168.75L223.25 174.25L226.75 180.5L230.75 187.25L233.25 191.75L235.75 196L239.75 203L243.25 209L246.5 214.75L250 220.75L253 226L256.5 232L259 236.5L261.5 240.75L265 246.75L269 253.75L272.75 260.25L275.25 264.75L277.5 268.5L281 274.75L288 286.75L295 299L296.5 301.5L298.5 305L302 311L305 316.5L307 319.75L311 326.75L314.5 333L318 339L321.75 345.5L326 352.75L329.5 358.75L333 365L336.5 371L339.5 376.25L342 380.5L352 398L356 404.75L362.5 415.75L363 417H0.25L2.25 413L5.75 407L8 403L11.25 397.25L13.25 393.75L15.25 390.5L17.5 386.75L19.5 383.25L21.75 379.5L25 373.75L28.25 368.5L30 365L32 361.75L33.75 358.75L35.25 356L38.5 350L40.25 347.5L44 340.75L48 333.75L50.25 329.75L54 323.25L55.5 320.75L56.5 318.75L59 314.75L60.5 312.25L63.75 306.25L66.75 301.5L69.25 296.75L72.75 290.75L75.5 286L77.5 282.75L80.5 277.5L83.25 272.5L85.25 269.25L87.25 265.5L90.25 260.25L93.5 255L97 248.5L99.5 244.25L102.5 239L105 235L108.75 228.25L111.5 223.75L114.25 218.75L117.5 213L119.75 209L121.75 205.75L125.5 199.5L128.5 194L130.5 190.75L132.25 187.75L133.75 185L136 181L138.5 176.75L140.5 173.25L143 169L145 165.5L147.5 161L151.5 154.25L155 148L157 144.75L159 141L161.25 137.25L163.5 133.25L164.25 132.25L164.75 130.75L166.75 127.5L171.75 119L173.5 116L175.75 112.25L178.25 108L180.25 104.25L180.75 102.5L181 102.25ZM181 198L179.5 200.25L177.5 204L175.5 207.25L173 211.5L170 216.75L166 223.5L162.75 229.25L160 234.25L157 239.25L154.75 243.25L151.75 248.25L147.75 255.25L144.25 261.25L141.75 265.75L139.75 269.25L136 275.5L129 287.75L125.5 294L121.25 301.25L118 306.75L115.5 311.25L113.25 315.25L110.25 320.5L106.5 327.25L102.25 334.25L100 338.25L96 345L93.75 349.25L91.25 353.5L84.25 365.5L83 367.5L82.75 369H253.75L280 368.75L279.75 367.5L277.5 363.5L274.5 358.25L271.25 352.5L268.75 348.25L266 343.25L262.25 337L260 333L256.75 327.5L253 320.75L251 317.5L247.5 311.25L243.5 304.5L241 300L237.25 293.5L233.25 286.5L229.75 280.5L225.75 273.5L222.25 267.5L218.75 261.25L215.75 256L212.75 251L210.25 246.75L207.75 242.25L204.5 236.75L202.25 232.75L199 227L192 215L185 202.75L182.75 199.25L181.5 198H181Z" />
      <path d="M239.5 1.25H240.25L243.75 7L246.75 12L250.25 18.25L252.5 22L255 26.5L257.5 30.75L259.75 34.75L262.25 39L266 45.5L270 52.5L272.5 56.75L276 62.75L278.5 67.25L284.5 77.75L286.75 81.5L292.75 92L295.25 96.25L298.5 102L302 108L305.25 113.75L309.25 120.5L311.75 125L314.25 129.25L318 135.75L321.5 142L328.5 154L331.5 159.25L334 163.5L337.25 169.25L339.5 173.25L343 179.25L347.25 186.5L354.25 198.5L358 205.25L361.25 211L365 217.5L367.25 221.25L373.75 232.75L378 240L381.25 245.75L385.25 252.5L388.75 258.75L392.5 265L396 271.25L399.5 277.25L402.75 283L405 286.75L408.5 293L412 299L421 314.75L424.25 320.25L428 327L431.25 332.5L434.75 338.5L438.75 345.5L441.5 350.25L444 354.5L447.75 361.25L451.25 367.25L455 373.75L458 379L461.25 384.5L463.5 388.5L467.25 395L469.75 399.25L473.5 405.75L477.25 412L478.75 415L480 416.25V417H424.75L422.75 413.5L420.75 410.25L418.25 405.75L414.75 399.75L411 393.25L407.5 387.25L404.75 382.5L401.5 376.75L399 372.25L395.75 367L392.75 361.75L385.75 349.75L382 343.25L378.75 337.5L375 331L371.75 325.5L369.5 321.75L365.75 315L362.5 309.5L359.25 303.75L357 300L353.25 293.5L350.75 289.25L348.5 285.25L344.5 278.5L341.75 273.75L338.25 267.75L334.5 261.25L332.5 258L329.5 252.75L325.75 246.25L322.75 241L319.75 236L316.25 229.75L312.75 223.75L309.25 217.5L306.75 213.5L303.25 207.25L301 203.5L297.75 197.75L295.5 194L292 188L288.75 182.25L285.75 177.25L281.75 170.25L279.25 166L271.25 152L267.5 145.75L263.5 138.75L259.75 132.25L256.5 126.75L253.75 122L250.25 116L246.75 109.75L243 103.5L236 91.25L228.75 79L225.75 73.75L221.75 67L219 62.25L216.5 58L213.25 52.25L212.25 50.5L212 49.5V47.75L213.5 45.75L213.75 44.5L215.25 42.75L217.25 39.25L218.5 36.75L220.75 33.25L221.5 32L222.25 30.25L223.75 28L226.25 23.25L228.5 20.25L229 18.75L231 15.5L232.5 12.75L233.25 11.25L234.75 9L236.5 5.75L239 2L239.5 1.25Z" />
    </svg>
  );
}

function DropdownGroup({ item, activePage, onPageChange, onSelect }) {
  if (item.children?.length) {
    return (
      <div className="top-submenu-node">
        <button className="top-dropdown-item has-submenu" type="button">
          <span>{item.label}</span>
          <ChevronDown size={14} aria-hidden="true" />
        </button>

        <div className="top-subdropdown">
          {item.children.map((child) => (
            <DropdownGroup
              activePage={activePage}
              item={child}
              key={child.id}
              onSelect={onSelect}
              onPageChange={onPageChange}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <button
      className={clsx('top-dropdown-item', item.id === activePage && 'is-active')}
      type="button"
      onClick={() => {
        onPageChange(item.id);
        onSelect();
      }}
    >
      {item.label}
    </button>
  );
}

function TopNavigation({ activePage, navItems, onPageChange }) {
  const [suppressedMenuId, setSuppressedMenuId] = useState(null);

  return (
    <div className="top-navigation">
      <div className="top-brand" aria-label="Octopus UI">
        <OctopusLogoMark />
        <span>Octopus</span>
      </div>

      <nav className="top-menu" aria-label="Main navigation">
        {navItems.map((item) => {
          const Icon = item.icon ?? fallbackIcon;
          const hasChildren = Boolean(item.children?.length);
          const isActive = item.id === activePage || hasActiveChild(item, activePage);

          return (
            <div
              className={clsx(
                'top-menu-node',
                suppressedMenuId === item.id && 'is-suppressed'
              )}
              key={item.id}
              onMouseLeave={() => {
                if (suppressedMenuId === item.id) {
                  setSuppressedMenuId(null);
                }
              }}
            >
              <button
                className={clsx('top-menu-button', isActive && 'is-active')}
                type="button"
                onClick={() => {
                  if (!hasChildren) {
                    onPageChange(item.id);
                  }
                }}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{item.label}</span>
                {hasChildren ? <ChevronDown size={15} aria-hidden="true" /> : null}
              </button>

              {hasChildren ? (
                <div className="top-dropdown">
                  {item.children.map((child) => (
                    <DropdownGroup
                      activePage={activePage}
                      item={child}
                      key={child.id}
                      onSelect={() => setSuppressedMenuId(item.id)}
                      onPageChange={onPageChange}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </nav>
    </div>
  );
}

export default TopNavigation;
