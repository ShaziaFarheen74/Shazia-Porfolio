/* @ds-bundle: {"format":4,"namespace":"UniqBrioDesignSystem_eff8e0","components":[],"sourceHashes":{"ui_kits/mobile-app/Icons.jsx":"6f622e084e03","ui_kits/mobile-app/Primitives.jsx":"a988aea9f1f7","ui_kits/mobile-app/Screens.jsx":"42c9e487a28c","ui_kits/mobile-app/SettingsScreens.jsx":"2ec051f82593","ui_kits/website/Sections.jsx":"999976773db1"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.UniqBrioDesignSystem_eff8e0 = window.UniqBrioDesignSystem_eff8e0 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/mobile-app/Icons.jsx
try { (() => {
// Inline SVG icons — replaces Material Icons font to work reliably
// across preview sandboxes that block Google Fonts.

const ICON_PATHS = {
  // 24x24 Material-style, stroke-based where appropriate
  'arrow_back': 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  'arrow_drop_down': 'M7 10l5 5 5-5H7z',
  'add': 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  'check': 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z',
  'close': 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  'chevron_right': 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  'chevron_left': 'M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z',
  'notifications': 'M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z',
  'home': 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
  'bar_chart': 'M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z',
  'more_horiz': 'M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
  'schedule': 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
  'event': 'M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z',
  'how_to_reg': 'M10 17l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8zm4-15h4V0h-4v2zm0 22h4v-2h-4v2zM4 12c0 4.41 3.59 8 8 8v-2c-3.31 0-6-2.69-6-6s2.69-6 6-6V4c-4.41 0-8 3.59-8 8z',
  'date_range': 'M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z',
  'filter_list': 'M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z',
  'delete': 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  'lightbulb': 'M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z',
  'signal_cellular_alt': 'M17 4h3v16h-3V4zM5 14h3v6H5v-6zm6-5h3v11h-3V9z',
  'wifi': 'M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z',
  'battery_full': 'M17 4h-3V2h-4v2H7c-.55 0-1 .45-1 1v16c0 .55.45 1 1 1h10c.55 0 1-.45 1-1V5c0-.55-.45-1-1-1z',
  'person': 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  'calendar_today': 'M20 3h-1V1h-2v2H7V1H5v2H4c-1.11 0-1.99.9-1.99 2L2 19c0 1.1.89 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H4V8h16v11z',
  'groups': 'M12 12.75c1.63 0 3.07.39 4.24.9 1.08.48 1.76 1.56 1.76 2.73V18H6v-1.61c0-1.18.68-2.26 1.76-2.73 1.17-.52 2.61-.91 4.24-.91zM4 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm1.13 1.1c-.37-.06-.74-.1-1.13-.1-.99 0-1.93.21-2.78.58A2.01 2.01 0 000 16.43V18h4.5v-1.61c0-.83.23-1.61.63-2.29zM20 13c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm4 3.43c0-.81-.48-1.53-1.22-1.85A6.95 6.95 0 0020 14c-.39 0-.76.04-1.13.1.4.68.63 1.46.63 2.29V18H24v-1.57zM12 6c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z',
  'school': 'M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z',
  'payments': 'M20 8H4V6h16v2zm0 2H4v8h16v-8zm-4 5h-4v-1h4v1zM4 4h16V2H4v2z',
  'credit_card': 'M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z',
  'help_outline': 'M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z',
  'description': 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z'
};
function Icon({
  name,
  size = 24,
  color = '#E4E4E7',
  style = {}
}) {
  const d = ICON_PATHS[name];
  if (!d) return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      width: size,
      height: size,
      ...style
    }
  });
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    style: {
      display: 'inline-block',
      flexShrink: 0,
      verticalAlign: 'middle',
      ...style
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: d,
    fill: color === 'inherit' ? 'currentColor' : color
  }));
}
Object.assign(window, {
  Icon,
  ICON_PATHS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-app/Icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-app/Primitives.jsx
try { (() => {
// Primitive components used across UniqBrio mobile screens.
// Each is a small, cosmetic recreation — not production code.

const UB_BRAND = {
  orange: '#DE7D14',
  purple: '#6708C0',
  bg: '#09090B',
  surface: '#18181B',
  card: '#27272A',
  elevated: '#1A1A1A',
  fg: '#FFFFFF',
  fg2: '#E4E4E7',
  fg3: '#A1A1AA',
  fg4: '#71717A',
  border: 'rgba(255,255,255,0.08)',
  borderInput: 'rgba(255,255,255,0.12)',
  success: '#22C55E',
  warning: '#F97316',
  error: '#EF4444'
};

// Icon component provided by ../mobile-app/Icons.jsx (inline SVG version)

function Button({
  children,
  variant = 'primary',
  onClick,
  icon,
  disabled,
  style = {}
}) {
  const styles = {
    primary: {
      background: UB_BRAND.orange,
      color: '#fff'
    },
    gradient: {
      background: 'linear-gradient(135deg,#DE7D14 0%,#6708C0 100%)',
      color: '#fff'
    },
    secondary: {
      background: UB_BRAND.card,
      color: '#fff',
      border: `1px solid ${UB_BRAND.borderInput}`
    },
    ghost: {
      background: 'transparent',
      color: UB_BRAND.orange
    }
  };
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    disabled: disabled,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      border: 'none',
      borderRadius: 12,
      padding: '14px 20px',
      fontWeight: 700,
      fontSize: 15,
      fontFamily: 'inherit',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      minHeight: 48,
      width: '100%',
      transition: 'all 180ms cubic-bezier(0.2,0,0,1)',
      ...styles[variant],
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 18,
    color: "inherit"
  }), children);
}
function Input({
  value,
  onChange,
  placeholder,
  maxLength,
  type = 'text',
  prefix,
  autoFocus
}) {
  const [focused, setFocused] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      background: UB_BRAND.elevated,
      border: `1px solid ${focused ? UB_BRAND.orange : UB_BRAND.borderInput}`,
      borderRadius: 12,
      padding: '0 16px',
      transition: 'border-color 120ms'
    }
  }, prefix && /*#__PURE__*/React.createElement("div", {
    style: {
      color: UB_BRAND.fg3,
      marginRight: 8,
      fontSize: 15,
      fontWeight: 500
    }
  }, prefix), /*#__PURE__*/React.createElement("input", {
    autoFocus: autoFocus,
    type: type,
    value: value,
    onChange: e => onChange?.(e.target.value),
    placeholder: placeholder,
    maxLength: maxLength,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      flex: 1,
      background: 'transparent',
      border: 'none',
      outline: 'none',
      padding: '14px 0',
      fontSize: 15,
      color: '#fff',
      fontFamily: 'inherit'
    }
  }));
}
function Badge({
  children,
  tone = 'neutral',
  dot = true
}) {
  const map = {
    success: {
      c: '#22C55E',
      bg: 'rgba(34,197,94,0.12)',
      bd: 'rgba(34,197,94,0.3)'
    },
    warning: {
      c: '#F97316',
      bg: 'rgba(249,115,22,0.12)',
      bd: 'rgba(249,115,22,0.3)'
    },
    error: {
      c: '#EF4444',
      bg: 'rgba(239,68,68,0.12)',
      bd: 'rgba(239,68,68,0.3)'
    },
    brand: {
      c: '#DE7D14',
      bg: 'rgba(222,125,20,0.12)',
      bd: 'rgba(222,125,20,0.3)'
    },
    neutral: {
      c: UB_BRAND.fg2,
      bg: UB_BRAND.card,
      bd: UB_BRAND.border
    }
  }[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '4px 10px',
      borderRadius: 9999,
      fontSize: 11,
      fontWeight: 600,
      color: map.c,
      background: map.bg,
      border: `1px solid ${map.bd}`
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 5,
      height: 5,
      borderRadius: '50%',
      background: map.c
    }
  }), children);
}
function Avatar({
  name,
  size = 40,
  color = UB_BRAND.purple
}) {
  const initials = name ? name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase() : 'UA';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontWeight: 700,
      fontSize: size * 0.38,
      flexShrink: 0
    }
  }, initials);
}
function Card({
  children,
  style = {},
  elevated = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: elevated ? UB_BRAND.card : UB_BRAND.surface,
      border: `1px solid ${UB_BRAND.border}`,
      borderRadius: 14,
      padding: 16,
      boxShadow: elevated ? '0 8px 20px rgba(103,8,192,0.12)' : '0 4px 12px rgba(222,125,20,0.08)',
      ...style
    }
  }, children);
}
Object.assign(window, {
  UB_BRAND,
  Button,
  Input,
  Badge,
  Avatar,
  Card
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-app/Primitives.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-app/Screens.jsx
try { (() => {
// Screen components for the UniqBrio mobile UI kit.

function Header({
  academy = 'Rhythm Arts Academy',
  branch = 'HSR Layout',
  onNotify
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 20px',
      background: UB_BRAND.surface,
      borderBottom: `1px solid ${UB_BRAND.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: academy,
    size: 44,
    color: UB_BRAND.purple
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: '#fff',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, academy), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 2,
      marginTop: -2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: UB_BRAND.fg3
    }
  }, branch), /*#__PURE__*/React.createElement(Icon, {
    name: "arrow_drop_down",
    size: 18,
    color: UB_BRAND.fg3
  }), /*#__PURE__*/React.createElement("button", {
    style: {
      marginLeft: 4,
      width: 22,
      height: 22,
      borderRadius: 11,
      background: 'transparent',
      border: `1px solid ${UB_BRAND.purple}`,
      color: UB_BRAND.purple,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "add",
    size: 14,
    color: UB_BRAND.purple
  }))))), /*#__PURE__*/React.createElement("button", {
    onClick: onNotify,
    style: {
      width: 42,
      height: 42,
      borderRadius: 21,
      background: UB_BRAND.elevated,
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "notifications",
    size: 24,
    color: "#fff"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 8,
      right: 10,
      width: 9,
      height: 9,
      borderRadius: '50%',
      background: UB_BRAND.error,
      border: `2px solid ${UB_BRAND.elevated}`
    }
  })));
}
function FloatingTabBar({
  tabs,
  active,
  onChange
}) {
  const idx = tabs.findIndex(t => t.key === active);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 20,
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'center',
      pointerEvents: 'none',
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      pointerEvents: 'auto',
      position: 'relative',
      width: 260,
      height: 58,
      borderRadius: 32,
      padding: 4,
      boxSizing: 'border-box',
      background: 'rgba(17,17,17,0.92)',
      backdropFilter: 'blur(10px)',
      border: `1px solid ${UB_BRAND.border}`,
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 4,
      bottom: 4,
      left: 4 + idx * ((260 - 8) / tabs.length),
      width: (260 - 8) / tabs.length,
      borderRadius: 27,
      background: 'rgba(222,125,20,0.15)',
      transition: 'left 300ms cubic-bezier(0.34,1.3,0.64,1)'
    }
  }), tabs.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.key,
    onClick: () => onChange(t.key),
    style: {
      flex: 1,
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      zIndex: 1,
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: t.icon,
    size: 22,
    color: active === t.key ? UB_BRAND.orange : '#5A5A5A'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: active === t.key ? 600 : 500,
      color: active === t.key ? UB_BRAND.orange : '#5A5A5A'
    }
  }, t.label)))));
}
function LoginScreen({
  onLogin
}) {
  const [step, setStep] = React.useState('phone');
  const [phone, setPhone] = React.useState('');
  const [otp, setOtp] = React.useState(['', '', '', '']);
  const [remember, setRemember] = React.useState(true);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      background: UB_BRAND.bg,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 40,
      marginBottom: 36
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-white.png",
    alt: "UniqBrio",
    style: {
      height: 48,
      marginBottom: 10
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: UB_BRAND.fg3
    }
  }, "Your AI-powered digital companion")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 700,
      color: '#fff',
      marginBottom: 8,
      letterSpacing: '-0.02em'
    }
  }, step === 'phone' ? 'Welcome' : 'Verify your number'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: UB_BRAND.fg3,
      lineHeight: 1.5
    }
  }, step === 'phone' ? 'Enter your mobile number to continue' : `Enter the 4-digit code sent to +91 ${phone}`)), step === 'phone' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 4,
      padding: '0 14px',
      background: UB_BRAND.elevated,
      border: `1px solid ${UB_BRAND.borderInput}`,
      borderRadius: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fff',
      fontWeight: 700,
      fontSize: 15
    }
  }, "IN"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fff',
      fontSize: 15
    }
  }, "+91")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(Input, {
    value: phone,
    onChange: setPhone,
    placeholder: "Mobile Number",
    maxLength: 10,
    type: "tel",
    autoFocus: true
  }))), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 22,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => setRemember(!remember),
    style: {
      width: 18,
      height: 18,
      borderRadius: 4,
      border: `2px solid ${remember ? UB_BRAND.orange : 'rgba(255,255,255,0.3)'}`,
      background: remember ? UB_BRAND.orange : 'transparent',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontSize: 11,
      fontWeight: 700
    }
  }, remember && '✓'), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: UB_BRAND.fg3
    }
  }, "Remember me")), /*#__PURE__*/React.createElement(Button, {
    onClick: () => phone.length >= 4 && setStep('otp')
  }, "Get OTP"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      fontSize: 12,
      color: '#5A5A5A',
      marginTop: 12
    }
  }, "By continuing, you agree to our ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: UB_BRAND.orange,
      textDecoration: 'underline'
    }
  }, "Terms of Service"), "\xA0&\xA0", /*#__PURE__*/React.createElement("span", {
    style: {
      color: UB_BRAND.orange,
      textDecoration: 'underline'
    }
  }, "Privacy Policy")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: UB_BRAND.orange,
      fontSize: 13
    }
  }, "Trouble logging in?"))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'center',
      marginBottom: 20
    }
  }, otp.map((d, i) => /*#__PURE__*/React.createElement("input", {
    key: i,
    value: d,
    onChange: e => {
      const n = [...otp];
      n[i] = e.target.value.slice(-1);
      setOtp(n);
    },
    maxLength: 1,
    style: {
      width: 52,
      height: 52,
      borderRadius: 12,
      background: UB_BRAND.elevated,
      border: `1px solid ${d ? UB_BRAND.orange : UB_BRAND.borderInput}`,
      fontSize: 22,
      fontWeight: 600,
      textAlign: 'center',
      color: '#fff',
      outline: 'none'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      color: UB_BRAND.success,
      fontSize: 13,
      marginBottom: 18
    }
  }, "Resend code in 00:47"), /*#__PURE__*/React.createElement(Button, {
    onClick: onLogin
  }, "Verify & Proceed"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => setStep('phone'),
    style: {
      color: UB_BRAND.orange,
      fontSize: 13,
      cursor: 'pointer'
    }
  }, "Change Number")))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      fontSize: 11,
      color: '#5A5A5A',
      marginTop: 20
    }
  }, "Powered by UniqBrio"));
}
function DashboardScreen() {
  const [tab, setTab] = React.useState('Courses');
  const students = [{
    name: 'Aarav Sharma',
    course: 'Bharatanatyam',
    fee: 1200,
    status: 'success',
    statusLabel: 'Paid',
    due: '05 May'
  }, {
    name: 'Priya Iyer',
    course: 'Vocal · Carnatic',
    fee: 1500,
    status: 'warning',
    statusLabel: 'Pending',
    due: '18 Apr'
  }, {
    name: 'Rohan Mehta',
    course: 'Tabla',
    fee: 900,
    status: 'error',
    statusLabel: 'Overdue',
    due: '02 Apr'
  }, {
    name: 'Ananya Reddy',
    course: 'Kathak',
    fee: 1200,
    status: 'success',
    statusLabel: 'Paid',
    due: '11 May'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(Header, null), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '16px 20px 140px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 10,
      marginBottom: 18
    }
  }, [{
    k: 'Students',
    v: '42',
    icon: 'groups'
  }, {
    k: 'Courses',
    v: '7',
    icon: 'school'
  }, {
    k: 'Due today',
    v: '₹8.4k',
    icon: 'payments'
  }].map(s => /*#__PURE__*/React.createElement(Card, {
    key: s.k,
    style: {
      padding: 12
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s.icon,
    size: 18,
    color: UB_BRAND.orange
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 800,
      color: '#fff',
      marginTop: 6
    }
  }, s.v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: UB_BRAND.fg4,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      marginTop: 2
    }
  }, s.k)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      padding: 4,
      background: UB_BRAND.surface,
      border: `1px solid ${UB_BRAND.border}`,
      borderRadius: 12,
      marginBottom: 16
    }
  }, ['Courses', 'Payments', 'Manage'].map(t => /*#__PURE__*/React.createElement("button", {
    key: t,
    onClick: () => setTab(t),
    style: {
      flex: 1,
      padding: '8px 10px',
      border: 'none',
      borderRadius: 9,
      background: tab === t ? UB_BRAND.orange : 'transparent',
      color: tab === t ? '#fff' : UB_BRAND.fg3,
      fontWeight: 600,
      fontSize: 13,
      cursor: 'pointer',
      fontFamily: 'inherit'
    }
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: '#fff'
    }
  }, "Today's students"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: UB_BRAND.fg4,
      fontFamily: 'Space Mono, monospace'
    }
  }, students.length, " total")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, students.map(s => /*#__PURE__*/React.createElement(Card, {
    key: s.name,
    style: {
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: s.name,
    size: 40
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: '#fff'
    }
  }, s.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: UB_BRAND.fg3,
      marginTop: 2
    }
  }, s.course)), /*#__PURE__*/React.createElement(Badge, {
    tone: s.status
  }, s.statusLabel)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 12,
      paddingTop: 10,
      borderTop: `1px solid ${UB_BRAND.border}`
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: UB_BRAND.fg4,
      textTransform: 'uppercase',
      letterSpacing: '0.08em'
    }
  }, "Fee"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: '#fff',
      fontFamily: 'Space Mono, monospace',
      marginTop: 2
    }
  }, "\u20B9", s.fee)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: UB_BRAND.fg4,
      textTransform: 'uppercase',
      letterSpacing: '0.08em'
    }
  }, "Due"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: '#fff',
      marginTop: 2
    }
  }, s.due)), /*#__PURE__*/React.createElement("button", {
    style: {
      background: 'transparent',
      border: `1px solid ${UB_BRAND.border}`,
      color: UB_BRAND.orange,
      borderRadius: 9999,
      padding: '6px 12px',
      fontSize: 11,
      fontWeight: 600,
      cursor: 'pointer',
      fontFamily: 'inherit'
    }
  }, "Remind")))))));
}
function ScheduleScreen() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const selected = 2;
  const classes = [{
    time: '07:00 AM',
    name: 'Morning Bharatanatyam',
    coach: 'Meera K.',
    count: 8
  }, {
    time: '09:30 AM',
    name: 'Beginner Tabla',
    coach: 'Ravi S.',
    count: 5
  }, {
    time: '04:00 PM',
    name: 'Vocal · Carnatic',
    coach: 'Lakshmi V.',
    count: 12
  }, {
    time: '06:30 PM',
    name: 'Kathak · Advanced',
    coach: 'Anita M.',
    count: 6
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(Header, {
    academy: "Rhythm Arts Academy",
    branch: "HSR Layout"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '16px 20px 140px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      color: '#fff',
      marginBottom: 14
    }
  }, "This week"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 22,
      overflowX: 'auto'
    }
  }, days.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: d,
    style: {
      flex: '0 0 42px',
      padding: '10px 0',
      borderRadius: 12,
      textAlign: 'center',
      background: i === selected ? UB_BRAND.orange : UB_BRAND.surface,
      border: `1px solid ${i === selected ? UB_BRAND.orange : UB_BRAND.border}`,
      color: i === selected ? '#fff' : UB_BRAND.fg3,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      opacity: 0.7,
      textTransform: 'uppercase',
      letterSpacing: '0.06em'
    }
  }, d), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      marginTop: 2
    }
  }, 14 + i)))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: UB_BRAND.fg3,
      marginBottom: 10
    }
  }, "4 classes scheduled"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, classes.map(c => /*#__PURE__*/React.createElement(Card, {
    key: c.time,
    style: {
      padding: 14,
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 64,
      padding: '8px 10px',
      textAlign: 'center',
      borderRadius: 10,
      background: 'rgba(222,125,20,0.12)',
      border: '1px solid rgba(222,125,20,0.25)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: UB_BRAND.orange,
      fontFamily: 'Space Mono, monospace'
    }
  }, c.time)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: '#fff'
    }
  }, c.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: UB_BRAND.fg3,
      marginTop: 2
    }
  }, c.coach, " \xB7 ", c.count, " students")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron_right",
    size: 20,
    color: UB_BRAND.fg4
  }))))));
}
function ProfileScreen({
  onLogout
}) {
  const rows = [{
    icon: 'person',
    label: 'Account details'
  }, {
    icon: 'credit_card',
    label: 'Subscription · Pro',
    caption: 'Renews 14 May 2026'
  }, {
    icon: 'notifications',
    label: 'Notifications'
  }, {
    icon: 'help_outline',
    label: 'Help & Support'
  }, {
    icon: 'description',
    label: 'Terms & Privacy'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      height: '100%'
    }
  }, /*#__PURE__*/React.createElement(Header, {
    academy: "Rhythm Arts Academy",
    branch: "HSR Layout"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '20px 20px 140px'
    }
  }, /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 18,
      display: 'flex',
      alignItems: 'center',
      gap: 14
    },
    elevated: true
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Saanvi Rao",
    size: 56,
    color: UB_BRAND.orange
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: '#fff'
    }
  }, "Saanvi Rao"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: UB_BRAND.fg3,
      marginTop: 2,
      fontFamily: 'Space Mono, monospace'
    }
  }, "+91 98765 43210")), /*#__PURE__*/React.createElement(Badge, {
    tone: "brand"
  }, "Owner")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22,
      background: UB_BRAND.surface,
      border: `1px solid ${UB_BRAND.border}`,
      borderRadius: 14,
      overflow: 'hidden'
    }
  }, rows.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: r.label,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 16px',
      borderTop: i ? `1px solid ${UB_BRAND.border}` : 'none',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 10,
      background: UB_BRAND.elevated,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: r.icon,
    size: 18,
    color: UB_BRAND.orange
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: '#fff',
      fontWeight: 500
    }
  }, r.label), r.caption && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: UB_BRAND.fg4,
      marginTop: 2
    }
  }, r.caption)), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron_right",
    size: 18,
    color: UB_BRAND.fg4
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: onLogout
  }, "Log out"))));
}
Object.assign(window, {
  Header,
  FloatingTabBar,
  LoginScreen,
  DashboardScreen,
  ScheduleScreen,
  ProfileScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-app/Screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-app/SettingsScreens.jsx
try { (() => {
// 4 Settings screens for UniqBrio. Uses Primitives from ../mobile-app/Primitives.jsx.

const SB_ = {
  ...UB_BRAND
};

// ---------- shared chrome ----------

function PhoneShell({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 390,
      height: 820,
      background: '#09090B',
      border: '10px solid #1c1c1e',
      borderRadius: 48,
      overflow: 'hidden',
      boxShadow: '0 30px 80px rgba(103,8,192,0.2),0 10px 30px rgba(0,0,0,0.6)',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 8,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 110,
      height: 30,
      background: '#000',
      borderRadius: 20,
      zIndex: 6
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 32,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '8px 28px 0',
      zIndex: 5,
      fontSize: 13,
      fontWeight: 600,
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("span", null, "9:41"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "signal_cellular_alt",
    size: 14,
    color: "#fff"
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "wifi",
    size: 14,
    color: "#fff"
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "battery_full",
    size: 14,
    color: "#fff"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      paddingTop: 32,
      display: 'flex',
      flexDirection: 'column'
    }
  }, children));
}
function TopBar({
  title,
  onBack = true,
  right
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '14px 18px 12px',
      borderBottom: `1px solid ${SB_.border}`,
      background: SB_.surface,
      flexShrink: 0
    }
  }, onBack && /*#__PURE__*/React.createElement("button", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 19,
      background: SB_.elevated,
      border: 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow_back",
    size: 20,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: '#fff',
      flex: 1,
      letterSpacing: '-0.01em'
    }
  }, title), right);
}
function BottomNav({
  active = 'more'
}) {
  const tabs = [{
    key: 'home',
    icon: 'home',
    label: 'Home'
  }, {
    key: 'reports',
    icon: 'bar_chart',
    label: 'Reports'
  }, {
    key: 'more',
    icon: 'more_horiz',
    label: 'More'
  }];
  const idx = tabs.findIndex(t => t.key === active);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 20,
      left: 0,
      right: 0,
      display: 'flex',
      justifyContent: 'center',
      pointerEvents: 'none',
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      pointerEvents: 'auto',
      position: 'relative',
      width: 260,
      height: 58,
      borderRadius: 32,
      padding: 4,
      boxSizing: 'border-box',
      background: 'rgba(17,17,17,0.92)',
      backdropFilter: 'blur(10px)',
      border: `1px solid ${SB_.border}`,
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 4,
      bottom: 4,
      left: 4 + idx * ((260 - 8) / tabs.length),
      width: (260 - 8) / tabs.length,
      borderRadius: 27,
      background: 'rgba(222,125,20,0.15)'
    }
  }), tabs.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.key,
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: t.icon,
    size: 22,
    color: active === t.key ? SB_.orange : '#5A5A5A'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: active === t.key ? 600 : 500,
      color: active === t.key ? SB_.orange : '#5A5A5A'
    }
  }, t.label)))));
}
function SegTabs({
  items,
  active
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      padding: 4,
      background: SB_.surface,
      border: `1px solid ${SB_.border}`,
      borderRadius: 12
    }
  }, items.map(t => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      flex: 1,
      padding: '8px 10px',
      borderRadius: 9,
      textAlign: 'center',
      background: active === t ? SB_.orange : 'transparent',
      color: active === t ? '#fff' : SB_.fg3,
      fontWeight: 600,
      fontSize: 13
    }
  }, t)));
}

// ---------- Screen 1: Manage Hub ----------

function ManageHub() {
  const items = [{
    icon: 'schedule',
    title: 'Business Hours',
    sub: 'Set your academy schedule'
  }, {
    icon: 'event',
    title: 'Holidays',
    sub: 'Mark closures for the year'
  }, {
    icon: 'how_to_reg',
    title: 'Student Leaves',
    sub: 'Guardian-submitted leave requests'
  }];
  return /*#__PURE__*/React.createElement(PhoneShell, null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 18px 10px',
      background: SB_.surface,
      borderBottom: `1px solid ${SB_.border}`
    }
  }, /*#__PURE__*/React.createElement(SegTabs, {
    items: ['Courses', 'Payments', 'Manage'],
    active: "Manage"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 18px 0'
    }
  }, /*#__PURE__*/React.createElement(SegTabs, {
    items: ['Students', 'Courses', 'Staff', 'Settings'],
    active: "Settings"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '20px 18px 140px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: SB_.fg4,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      fontWeight: 600,
      marginBottom: 12
    }
  }, "Academy settings"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, items.map(it => /*#__PURE__*/React.createElement("div", {
    key: it.title,
    style: {
      background: SB_.card,
      border: `1px solid ${SB_.border}`,
      borderRadius: 12,
      padding: '16px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      boxShadow: '0 4px 12px rgba(222,125,20,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: 'rgba(222,125,20,0.12)',
      border: '1px solid rgba(222,125,20,0.25)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: it.icon,
    size: 22,
    color: SB_.orange
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: '#fff'
    }
  }, it.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: SB_.fg3,
      marginTop: 3
    }
  }, it.sub)), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron_right",
    size: 22,
    color: SB_.orange
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22,
      padding: 14,
      borderRadius: 12,
      background: SB_.surface,
      border: `1px solid ${SB_.border}`,
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "lightbulb",
    size: 18,
    color: SB_.orange
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: '#fff'
    }
  }, "Keep hours & holidays up to date"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: SB_.fg3,
      marginTop: 4,
      lineHeight: 1.5
    }
  }, "Parents see your opening hours and academy holidays from their whatsapp.")))), /*#__PURE__*/React.createElement(BottomNav, {
    active: "more"
  }));
}

// ---------- Screen 2: Business Hours ----------

function BusinessHours() {
  const days = [{
    d: 'Monday',
    open: true,
    s: '06:00 AM',
    e: '09:00 PM'
  }, {
    d: 'Tuesday',
    open: true,
    s: '06:00 AM',
    e: '09:00 PM'
  }, {
    d: 'Wednesday',
    open: true,
    s: '06:00 AM',
    e: '09:00 PM'
  }, {
    d: 'Thursday',
    open: true,
    s: '06:00 AM',
    e: '09:00 PM'
  }, {
    d: 'Friday',
    open: true,
    s: '06:00 AM',
    e: '09:00 PM'
  }, {
    d: 'Saturday',
    open: true,
    s: '06:00 AM',
    e: '01:00 PM',
    second: {
      s: '04:00 PM',
      e: '09:00 PM'
    }
  }, {
    d: 'Sunday',
    open: false,
    s: '—',
    e: '—'
  }];
  const Pill = ({
    children,
    active
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 12px',
      borderRadius: 9999,
      fontSize: 12,
      fontWeight: 600,
      border: `1px solid ${active ? SB_.orange : SB_.borderInput}`,
      background: SB_.elevated,
      color: active ? SB_.orange : SB_.fg2,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      whiteSpace: 'nowrap'
    }
  }, children, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow_drop_down",
    size: 16,
    color: active ? SB_.orange : SB_.fg3
  }));
  const Checkbox = ({
    checked
  }) => /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      borderRadius: 4,
      flexShrink: 0,
      border: `2px solid ${checked ? SB_.orange : 'rgba(255,255,255,0.3)'}`,
      background: checked ? SB_.orange : 'transparent',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontSize: 11,
      fontWeight: 700
    }
  }, checked && '✓');
  return /*#__PURE__*/React.createElement(PhoneShell, null, /*#__PURE__*/React.createElement(TopBar, {
    title: "Business Hours"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '16px 18px 160px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '14px 16px',
      background: SB_.surface,
      border: `1px solid ${SB_.border}`,
      borderRadius: 12,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: '#fff'
    }
  }, "Academy is open"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: SB_.fg3,
      marginTop: 2
    }
  }, "Turn off to mark a temporary closure")), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 26,
      borderRadius: 13,
      background: SB_.purple,
      padding: 2,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 22,
      height: 22,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: '0 1px 3px rgba(0,0,0,0.3)'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: SB_.fg4,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      fontWeight: 600,
      marginBottom: 10
    }
  }, "Weekly schedule"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, days.map(day => {
    const off = !day.open;
    return /*#__PURE__*/React.createElement("div", {
      key: day.d,
      style: {
        background: SB_.surface,
        border: `1px solid ${SB_.border}`,
        borderRadius: 12,
        padding: 14,
        opacity: off ? 0.5 : 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(Checkbox, {
      checked: day.open
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontWeight: 700,
        color: '#fff',
        flex: 1
      }
    }, day.d), off && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: SB_.fg4,
        fontStyle: 'italic'
      }
    }, "Closed")), day.open && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginTop: 10,
        paddingLeft: 28
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: SB_.fg4,
        width: 42
      }
    }, "Opens"), /*#__PURE__*/React.createElement(Pill, {
      active: true
    }, day.s), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: SB_.fg4,
        marginLeft: 6
      }
    }, "Closes"), /*#__PURE__*/React.createElement(Pill, {
      active: true
    }, day.e)), day.second ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginTop: 8,
        paddingLeft: 28
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: SB_.fg4,
        width: 42
      }
    }, "Opens"), /*#__PURE__*/React.createElement(Pill, {
      active: true
    }, day.second.s), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: SB_.fg4,
        marginLeft: 6
      }
    }, "Closes"), /*#__PURE__*/React.createElement(Pill, {
      active: true
    }, day.second.e))) : /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8,
        paddingLeft: 28
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        color: SB_.orange,
        fontWeight: 600,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "add",
      size: 14,
      color: SB_.orange
    }), " Add break"))), off && /*#__PURE__*/React.createElement("div", {
      style: {
        paddingLeft: 28,
        marginTop: 6,
        fontSize: 12,
        color: SB_.fg4,
        textDecoration: 'line-through'
      }
    }, "Closed all day"));
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 16,
      right: 16,
      bottom: 28,
      zIndex: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      width: '100%',
      minHeight: 52,
      border: 'none',
      borderRadius: 14,
      background: SB_.purple,
      color: '#fff',
      fontSize: 15,
      fontWeight: 700,
      fontFamily: 'inherit',
      boxShadow: '0 12px 30px rgba(103,8,192,0.35)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 18,
    color: "#fff"
  }), " Save Changes")));
}

// ---------- Screen 3: Holiday Manager ----------

function HolidayManager() {
  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  const active = 'Apr';
  const holidays = [{
    name: 'Ram Navami',
    date: 'Sun · 05 Apr 2026',
    kind: 'national',
    days: 1
  }, {
    name: 'Mahavir Jayanti',
    date: 'Wed · 08 Apr 2026',
    kind: 'national',
    days: 1
  }, {
    name: 'Summer break',
    date: 'Sat 11 Apr – Mon 13 Apr 2026',
    kind: 'academy',
    days: 3,
    consecutive: true
  }, {
    name: 'Good Friday',
    date: 'Fri · 17 Apr 2026',
    kind: 'national',
    days: 1
  }, {
    name: 'Annual Day — rehearsal',
    date: 'Sat · 25 Apr 2026',
    kind: 'academy',
    days: 1
  }];
  return /*#__PURE__*/React.createElement(PhoneShell, null, /*#__PURE__*/React.createElement(TopBar, {
    title: "Holidays 2025\u201326",
    right: /*#__PURE__*/React.createElement("button", {
      style: {
        padding: '8px 12px',
        borderRadius: 9999,
        background: 'transparent',
        border: `1px solid ${SB_.orange}`,
        color: SB_.orange,
        fontSize: 12,
        fontWeight: 700,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        cursor: 'pointer',
        fontFamily: 'inherit'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "add",
      size: 14,
      color: SB_.orange
    }), " Add")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 18px 10px',
      background: SB_.surface,
      borderBottom: `1px solid ${SB_.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      overflowX: 'auto',
      scrollbarWidth: 'none'
    }
  }, months.map(m => /*#__PURE__*/React.createElement("div", {
    key: m,
    style: {
      flex: '0 0 auto',
      padding: '8px 14px',
      borderRadius: 9999,
      fontSize: 13,
      fontWeight: 600,
      background: active === m ? SB_.orange : SB_.elevated,
      color: active === m ? '#fff' : SB_.fg2,
      border: `1px solid ${active === m ? SB_.orange : SB_.border}`,
      whiteSpace: 'nowrap'
    }
  }, m)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '16px 18px 160px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: '#fff'
    }
  }, "April 2026"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: SB_.fg4,
      fontFamily: 'Space Mono, monospace'
    }
  }, holidays.length, " days")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, holidays.map(h => /*#__PURE__*/React.createElement("div", {
    key: h.name,
    style: {
      display: 'flex',
      background: SB_.surface,
      border: `1px solid ${SB_.border}`,
      borderRadius: 12,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 5,
      background: h.kind === 'national' ? SB_.orange : SB_.purple,
      // consecutive multi-day: dashed pattern on the left rail
      backgroundImage: h.consecutive ? `repeating-linear-gradient(to bottom, ${SB_.purple} 0 8px, rgba(103,8,192,0.35) 8px 12px)` : 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 14,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: '#fff'
    }
  }, h.name), h.days > 1 && /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '2px 7px',
      borderRadius: 9999,
      fontSize: 10,
      fontWeight: 700,
      color: '#fff',
      background: 'rgba(255,255,255,0.08)',
      border: `1px solid ${SB_.borderInput}`
    }
  }, h.days, " days")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: SB_.fg3,
      marginTop: 3
    }
  }, h.date), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '3px 8px',
      borderRadius: 9999,
      fontSize: 10,
      fontWeight: 600,
      color: h.kind === 'national' ? SB_.orange : '#fff',
      background: h.kind === 'national' ? 'rgba(222,125,20,0.12)' : 'rgba(103,8,192,0.16)',
      border: `1px solid ${h.kind === 'national' ? 'rgba(222,125,20,0.3)' : 'rgba(103,8,192,0.35)'}`,
      textTransform: 'uppercase',
      letterSpacing: '0.06em'
    }
  }, h.kind === 'national' ? 'National' : 'Academy'))), /*#__PURE__*/React.createElement("button", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 10,
      background: SB_.elevated,
      border: `1px solid ${SB_.border}`,
      cursor: 'pointer',
      padding: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "delete",
    size: 16,
    color: SB_.error
  }))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 18,
      bottom: 100,
      zIndex: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 28,
      border: 'none',
      background: SB_.purple,
      color: '#fff',
      cursor: 'pointer',
      boxShadow: '0 10px 24px rgba(103,8,192,0.4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "add",
    size: 28,
    color: "#fff"
  }))), /*#__PURE__*/React.createElement(BottomNav, {
    active: "more"
  }));
}

// ---------- Screen 4: Student Leave Requests ----------

function LeaveRequests() {
  const chips = ['All', 'Pending', 'Approved', 'Declined'];
  const active = 'Pending';
  const requests = [{
    name: 'Aarav Sharma',
    course: 'Bharatanatyam',
    range: '18 Apr – 22 Apr',
    days: 5,
    reason: 'Family wedding in Chennai',
    status: 'Pending',
    tone: 'warning'
  }, {
    name: 'Priya Iyer',
    course: 'Vocal · Carnatic',
    range: '20 Apr (single day)',
    days: 1,
    reason: 'School annual exam',
    status: 'Pending',
    tone: 'warning'
  }, {
    name: 'Rohan Mehta',
    course: 'Tabla',
    range: '15 Apr – 16 Apr',
    days: 2,
    reason: 'Viral fever — doctor attached',
    status: 'Approved',
    tone: 'success'
  }, {
    name: 'Ananya Reddy',
    course: 'Kathak',
    range: '12 Apr (single day)',
    days: 1,
    reason: 'Inter-school sports meet',
    status: 'Declined',
    tone: 'error'
  }];
  return /*#__PURE__*/React.createElement(PhoneShell, null, /*#__PURE__*/React.createElement(TopBar, {
    title: "Leave Requests",
    right: /*#__PURE__*/React.createElement("button", {
      style: {
        width: 38,
        height: 38,
        borderRadius: 19,
        background: SB_.elevated,
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        padding: 0
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "filter_list",
      size: 18,
      color: "#fff"
    }))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 18px 10px',
      background: SB_.surface,
      borderBottom: `1px solid ${SB_.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      overflowX: 'auto',
      scrollbarWidth: 'none'
    }
  }, chips.map(c => /*#__PURE__*/React.createElement("div", {
    key: c,
    style: {
      flex: '0 0 auto',
      padding: '8px 14px',
      borderRadius: 9999,
      fontSize: 13,
      fontWeight: 600,
      background: active === c ? SB_.orange : SB_.elevated,
      color: active === c ? '#fff' : SB_.fg2,
      border: `1px solid ${active === c ? SB_.orange : SB_.border}`,
      whiteSpace: 'nowrap'
    }
  }, c)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '14px 18px 140px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 14px',
      marginBottom: 14,
      background: SB_.surface,
      border: `1px solid ${SB_.border}`,
      borderLeft: `3px solid ${SB_.purple}`,
      borderRadius: 12,
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "flash_on",
    size: 18,
    color: SB_.purple
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: '#fff'
    }
  }, "Auto-approve leaves"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: SB_.fg3,
      marginTop: 2
    }
  }, "Skip manual approval for all incoming requests")), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 24,
      borderRadius: 12,
      background: SB_.borderInput,
      padding: 2,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 20,
      height: 20,
      borderRadius: 10,
      background: '#fff'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: SB_.fg4,
      fontFamily: 'Space Mono, monospace',
      marginBottom: 10
    }
  }, requests.length, " requests"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, requests.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.name,
    style: {
      background: SB_.surface,
      border: `1px solid ${SB_.border}`,
      borderRadius: 14,
      padding: 14,
      boxShadow: '0 4px 12px rgba(222,125,20,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 22,
      flexShrink: 0,
      background: SB_.purple,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontWeight: 700,
      fontSize: 15
    }
  }, r.name.split(' ').map(w => w[0]).slice(0, 2).join('')), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: '#fff'
    }
  }, r.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: SB_.fg3,
      marginTop: 2
    }
  }, r.course)), /*#__PURE__*/React.createElement(Badge, {
    tone: r.tone
  }, r.status)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      padding: '10px 12px',
      borderRadius: 10,
      background: SB_.elevated,
      border: `1px solid ${SB_.border}`,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "date_range",
    size: 16,
    color: SB_.orange
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: '#fff',
      flex: 1
    }
  }, r.range), /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '3px 9px',
      borderRadius: 9999,
      fontSize: 11,
      fontWeight: 700,
      color: '#fff',
      background: 'rgba(255,255,255,0.08)',
      border: `1px solid ${SB_.borderInput}`
    }
  }, r.days, " ", r.days === 1 ? 'day' : 'days')), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      fontSize: 12,
      color: SB_.fg3,
      lineHeight: 1.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: SB_.fg4
    }
  }, "Reason: "), r.reason), r.status === 'Pending' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      flex: 1,
      padding: '10px 0',
      borderRadius: 10,
      background: 'rgba(34,197,94,0.08)',
      border: `1px solid ${SB_.success}`,
      color: SB_.success,
      fontSize: 13,
      fontWeight: 700,
      fontFamily: 'inherit',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 16,
    color: SB_.success
  }), " Approve"), /*#__PURE__*/React.createElement("button", {
    style: {
      flex: 1,
      padding: '10px 0',
      borderRadius: 10,
      background: 'rgba(239,68,68,0.08)',
      border: `1px solid ${SB_.error}`,
      color: SB_.error,
      fontSize: 13,
      fontWeight: 700,
      fontFamily: 'inherit',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "close",
    size: 16,
    color: SB_.error
  }), " Decline")))))), /*#__PURE__*/React.createElement(BottomNav, {
    active: "more"
  }));
}

// ---------- Screen 5: Add Break (bottom sheet) ----------

function AddBreakSheet() {
  return /*#__PURE__*/React.createElement(PhoneShell, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: SB_.bg,
      zIndex: 0
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Business Hours"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 18,
      opacity: 0.4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: SB_.fg3
    }
  }, "Saturday \xB7 09:00 \u2013 13:00"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      fontSize: 13,
      color: SB_.fg3
    }
  }, "Sunday \xB7 Closed"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,0.55)',
      backdropFilter: 'blur(2px)',
      zIndex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 2,
      background: SB_.card,
      borderTopLeftRadius: 22,
      borderTopRightRadius: 22,
      border: `1px solid ${SB_.border}`,
      borderBottom: 'none',
      padding: '10px 20px 28px',
      boxShadow: '0 -20px 40px rgba(0,0,0,0.4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 4,
      borderRadius: 2,
      background: SB_.borderInput,
      margin: '6px auto 14px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: '#fff'
    }
  }, "Add break"), /*#__PURE__*/React.createElement("button", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 15,
      background: SB_.elevated,
      border: 'none',
      padding: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "close",
    size: 16,
    color: "#fff"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: SB_.fg3,
      marginBottom: 18
    }
  }, "Wednesday \xB7 Lunch, prayer time, anything."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: SB_.fg4,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      fontWeight: 600,
      marginBottom: 6
    }
  }, "Name"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 14px',
      borderRadius: 10,
      background: SB_.elevated,
      border: `1px solid ${SB_.borderInput}`,
      fontSize: 14,
      color: '#fff'
    }
  }, "Lunch break")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: SB_.fg4,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      fontWeight: 600,
      marginBottom: 6
    }
  }, "Time window"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '12px 14px',
      borderRadius: 10,
      background: SB_.elevated,
      border: `1px solid ${SB_.borderInput}`,
      fontSize: 14,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", null, "12:30 PM"), /*#__PURE__*/React.createElement(Icon, {
    name: "expand_more",
    size: 16,
    color: SB_.fg3
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: SB_.fg4
    }
  }, "to"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '12px 14px',
      borderRadius: 10,
      background: SB_.elevated,
      border: `1px solid ${SB_.borderInput}`,
      fontSize: 14,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", null, "01:30 PM"), /*#__PURE__*/React.createElement(Icon, {
    name: "expand_more",
    size: 16,
    color: SB_.fg3
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: SB_.fg4,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      fontWeight: 600,
      marginBottom: 6
    }
  }, "Repeat on"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => {
    const on = i < 5;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        flex: 1,
        height: 38,
        borderRadius: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 13,
        fontWeight: 700,
        background: on ? 'rgba(103,8,192,0.18)' : SB_.elevated,
        color: on ? '#fff' : SB_.fg3,
        border: `1px solid ${on ? SB_.purple : SB_.borderInput}`
      }
    }, d);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      flex: 1,
      padding: '13px 0',
      borderRadius: 12,
      background: SB_.elevated,
      border: `1px solid ${SB_.borderInput}`,
      color: '#fff',
      fontSize: 14,
      fontWeight: 700,
      fontFamily: 'inherit',
      cursor: 'pointer'
    }
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    style: {
      flex: 1.4,
      padding: '13px 0',
      borderRadius: 12,
      border: 'none',
      background: SB_.purple,
      color: '#fff',
      fontSize: 14,
      fontWeight: 700,
      fontFamily: 'inherit',
      cursor: 'pointer',
      boxShadow: '0 6px 18px rgba(103,8,192,0.35)'
    }
  }, "Add break"))));
}

// ---------- Screen 6: Add Holiday (bottom sheet) ----------

function AddHolidaySheet() {
  return /*#__PURE__*/React.createElement(PhoneShell, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: SB_.bg,
      zIndex: 0
    }
  }, /*#__PURE__*/React.createElement(TopBar, {
    title: "Holidays 2025\u201326"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 18,
      opacity: 0.35
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: SB_.fg3
    }
  }, "April 2026 \xB7 5 days"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,0.55)',
      backdropFilter: 'blur(2px)',
      zIndex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 2,
      background: SB_.card,
      borderTopLeftRadius: 22,
      borderTopRightRadius: 22,
      border: `1px solid ${SB_.border}`,
      borderBottom: 'none',
      padding: '10px 20px 26px',
      boxShadow: '0 -20px 40px rgba(0,0,0,0.4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 4,
      borderRadius: 2,
      background: SB_.borderInput,
      margin: '6px auto 14px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: '#fff'
    }
  }, "Add holiday"), /*#__PURE__*/React.createElement("button", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 15,
      background: SB_.elevated,
      border: 'none',
      padding: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "close",
    size: 16,
    color: "#fff"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: SB_.fg3,
      marginBottom: 16
    }
  }, "Shown to parents. Classes auto-cancel on these dates."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: SB_.fg4,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      fontWeight: 600,
      marginBottom: 6
    }
  }, "Type"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      padding: 4,
      background: SB_.elevated,
      borderRadius: 10,
      border: `1px solid ${SB_.borderInput}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '8px 0',
      borderRadius: 7,
      textAlign: 'center',
      fontSize: 13,
      fontWeight: 700,
      color: '#fff',
      background: SB_.purple
    }
  }, "Academy"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '8px 0',
      borderRadius: 7,
      textAlign: 'center',
      fontSize: 13,
      fontWeight: 600,
      color: SB_.fg3
    }
  }, "National"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: SB_.fg4,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      fontWeight: 600,
      marginBottom: 6
    }
  }, "Name"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 14px',
      borderRadius: 10,
      background: SB_.elevated,
      border: `1px solid ${SB_.borderInput}`,
      fontSize: 14,
      color: '#fff'
    }
  }, "Summer break")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: SB_.fg4,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      fontWeight: 600
    }
  }, "Date range"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: '#fff',
      fontWeight: 700
    }
  }, "3 days")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '12px 14px',
      borderRadius: 10,
      background: SB_.elevated,
      border: `1px solid ${SB_.borderInput}`,
      fontSize: 14,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "event",
    size: 15,
    color: SB_.orange
  }), /*#__PURE__*/React.createElement("span", null, "11 Apr")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: SB_.fg4
    }
  }, "\u2192"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '12px 14px',
      borderRadius: 10,
      background: SB_.elevated,
      border: `1px solid ${SB_.borderInput}`,
      fontSize: 14,
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "event",
    size: 15,
    color: SB_.orange
  }), /*#__PURE__*/React.createElement("span", null, "13 Apr")))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20,
      padding: '12px 14px',
      borderRadius: 10,
      background: SB_.elevated,
      border: `1px solid ${SB_.borderInput}`,
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "notifications",
    size: 18,
    color: SB_.purple
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: '#fff'
    }
  }, "Notify parents on WhatsApp"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: SB_.fg3,
      marginTop: 2
    }
  }, "Sends message to all enrolled guardians")), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 24,
      borderRadius: 12,
      background: SB_.purple,
      padding: 2,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 20,
      height: 20,
      borderRadius: 10,
      background: '#fff'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      flex: 1,
      padding: '13px 0',
      borderRadius: 12,
      background: SB_.elevated,
      border: `1px solid ${SB_.borderInput}`,
      color: '#fff',
      fontSize: 14,
      fontWeight: 700,
      fontFamily: 'inherit',
      cursor: 'pointer'
    }
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    style: {
      flex: 1.4,
      padding: '13px 0',
      borderRadius: 12,
      border: 'none',
      background: SB_.purple,
      color: '#fff',
      fontSize: 14,
      fontWeight: 700,
      fontFamily: 'inherit',
      cursor: 'pointer',
      boxShadow: '0 6px 18px rgba(103,8,192,0.35)'
    }
  }, "Add holiday"))));
}
Object.assign(window, {
  ManageHub,
  BusinessHours,
  HolidayManager,
  LeaveRequests,
  AddBreakSheet,
  AddHolidaySheet
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-app/SettingsScreens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Sections.jsx
try { (() => {
const WB = {
  orange: '#DE7D14',
  purple: '#6708C0',
  bg: '#09090B',
  surface: '#18181B',
  card: '#27272A',
  elevated: '#1A1A1A',
  fg: '#FFFFFF',
  fg2: '#E4E4E7',
  fg3: '#A1A1AA',
  fg4: '#71717A',
  border: 'rgba(255,255,255,0.08)'
};
function WIcon({
  name,
  size = 20,
  color = 'inherit'
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: size,
      color,
      lineHeight: 1,
      verticalAlign: 'middle'
    }
  }, name);
}
function Nav() {
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(9,9,11,0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: `1px solid ${WB.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      padding: '18px 32px',
      display: 'flex',
      alignItems: 'center',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-white.png",
    alt: "UniqBrio",
    style: {
      height: 28
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24,
      flex: 1
    }
  }, ['Product', 'Features', 'Pricing', 'About'].map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: `#${l.toLowerCase()}`,
    style: {
      color: WB.fg3,
      textDecoration: 'none',
      fontSize: 14,
      fontWeight: 500
    }
  }, l))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: WB.fg2,
      textDecoration: 'none',
      fontSize: 14,
      fontWeight: 500
    }
  }, "Sign in"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      background: 'linear-gradient(135deg,#DE7D14,#6708C0)',
      color: '#fff',
      padding: '10px 18px',
      borderRadius: 10,
      fontSize: 14,
      fontWeight: 600,
      textDecoration: 'none'
    }
  }, "Start free")));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '96px 32px 80px',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '-10%',
      left: '-10%',
      width: 600,
      height: 600,
      background: 'radial-gradient(circle, rgba(222,125,20,0.18) 0%, transparent 60%)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: '-20%',
      right: '-10%',
      width: 600,
      height: 600,
      background: 'radial-gradient(circle, rgba(103,8,192,0.22) 0%, transparent 60%)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1.1fr 0.9fr',
      gap: 56,
      alignItems: 'center',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '6px 12px',
      borderRadius: 9999,
      background: 'rgba(222,125,20,0.12)',
      border: '1px solid rgba(222,125,20,0.3)',
      color: WB.orange,
      fontSize: 12,
      fontWeight: 600,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: WB.orange
    }
  }), " Built for arts & sports academies"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "'Plus Jakarta Sans',sans-serif",
      fontSize: 62,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      lineHeight: 1.02,
      margin: '0 0 20px',
      color: '#fff'
    }
  }, "Run your academy, ", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'linear-gradient(135deg,#DE7D14 0%,#6708C0 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    }
  }, "without the paperwork.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: WB.fg3,
      lineHeight: 1.55,
      maxWidth: 520,
      margin: '0 0 30px'
    }
  }, "UniqBrio handles attendance, fees, WhatsApp reminders and parent communication \u2014 so you can spend your time teaching, not chasing."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      background: WB.orange,
      color: '#fff',
      padding: '14px 22px',
      borderRadius: 12,
      fontSize: 15,
      fontWeight: 700,
      textDecoration: 'none'
    }
  }, "Start free for 30 days"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      background: WB.card,
      color: WB.fg,
      padding: '14px 22px',
      borderRadius: 12,
      fontSize: 15,
      fontWeight: 600,
      textDecoration: 'none',
      border: `1px solid ${WB.border}`
    }
  }, "Watch a demo")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      fontSize: 13,
      color: WB.fg4
    }
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(WIcon, {
    name: "check_circle",
    size: 16,
    color: WB.orange
  }), " \xA0No card required"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(WIcon, {
    name: "check_circle",
    size: 16,
    color: WB.orange
  }), " \xA0India-first \xB7 \u20B9 pricing"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 280,
      height: 560,
      background: WB.bg,
      border: '8px solid #1c1c1e',
      borderRadius: 40,
      boxShadow: '0 30px 80px rgba(103,8,192,0.3)',
      overflow: 'hidden',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      padding: 20,
      paddingTop: 60
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-white.png",
    alt: "",
    style: {
      height: 32,
      marginBottom: 14
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: '#fff',
      letterSpacing: '-0.02em',
      marginBottom: 10
    }
  }, "Welcome"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: WB.fg3,
      marginBottom: 20
    }
  }, "Enter your mobile number to continue"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 12px',
      background: WB.elevated,
      border: `1px solid rgba(255,255,255,0.12)`,
      borderRadius: 10,
      display: 'flex',
      alignItems: 'center',
      fontSize: 13,
      color: '#fff',
      fontWeight: 600
    }
  }, "IN +91"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '12px 14px',
      background: WB.elevated,
      border: `1px solid ${WB.orange}`,
      borderRadius: 10,
      fontSize: 13,
      color: '#fff'
    }
  }, "98765 43210")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: WB.orange,
      color: '#fff',
      padding: '14px',
      borderRadius: 10,
      fontSize: 14,
      fontWeight: 700,
      textAlign: 'center'
    }
  }, "Get OTP"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: '#5A5A5A',
      textAlign: 'center',
      marginTop: 16
    }
  }, "Powered by UniqBrio"))))));
}
function Features() {
  const feats = [{
    icon: 'groups',
    t: 'Students & staff',
    d: 'Enroll students in one tap. Bulk import from contacts or CSV. Track joining dates, courses, and guardians.'
  }, {
    icon: 'payments',
    t: 'Payments & reminders',
    d: 'Monthly fee cycles, automatic WhatsApp reminders for due and overdue payments. No more awkward follow-ups.'
  }, {
    icon: 'event_available',
    t: 'Attendance',
    d: 'Mark present, absent or leave in seconds. Parents get an instant WhatsApp notification when their child misses a class.'
  }, {
    icon: 'insights',
    t: 'Reports that matter',
    d: 'See revenue, enrollment trends, and attendance rates per branch. Export to Excel when you need to.'
  }, {
    icon: 'store',
    t: 'Multi-branch',
    d: 'Add as many branches as you need. Switch between them with one tap. Each branch gets its own roster and reports.'
  }, {
    icon: 'smart_toy',
    t: 'AI-powered',
    d: 'Smart suggestions for fee reminders, parent messages, and class scheduling. Your digital companion.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "features",
    style: {
      padding: '80px 32px',
      background: WB.surface,
      borderTop: `1px solid ${WB.border}`,
      borderBottom: `1px solid ${WB.border}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: WB.orange,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      marginBottom: 12
    }
  }, "Everything in one app"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "'Plus Jakarta Sans',sans-serif",
      fontSize: 44,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      margin: 0,
      color: '#fff'
    }
  }, "One app for your whole academy")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 18
    }
  }, feats.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.t,
    style: {
      background: WB.bg,
      border: `1px solid ${WB.border}`,
      borderRadius: 16,
      padding: 26,
      boxShadow: '0 4px 12px rgba(222,125,20,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 12,
      background: 'rgba(222,125,20,0.12)',
      border: '1px solid rgba(222,125,20,0.25)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(WIcon, {
    name: f.icon,
    size: 24,
    color: WB.orange
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: '#fff',
      marginBottom: 8
    }
  }, f.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: WB.fg3,
      lineHeight: 1.55
    }
  }, f.d))))));
}
function Pricing() {
  const plans = [{
    name: 'Starter',
    price: '₹0',
    caption: 'For your first 30 days',
    cta: 'Start free',
    items: ['Up to 25 students', '1 branch', 'WhatsApp reminders', 'Basic reports'],
    featured: false
  }, {
    name: 'Pro',
    price: '₹999',
    caption: 'per month, per branch',
    cta: 'Upgrade',
    items: ['Unlimited students', 'Unlimited branches', 'WhatsApp automation', 'Full reports & Excel export', 'Priority support'],
    featured: true
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "pricing",
    style: {
      padding: '80px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 920,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 48
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "'Plus Jakarta Sans',sans-serif",
      fontSize: 44,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      margin: 0,
      color: '#fff'
    }
  }, "Simple, academy-friendly pricing"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      color: WB.fg3,
      marginTop: 14
    }
  }, "Start free. Upgrade when you need to. Cancel anytime.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 18
    }
  }, plans.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.name,
    style: {
      background: p.featured ? 'linear-gradient(135deg, rgba(222,125,20,0.14) 0%, rgba(103,8,192,0.14) 100%)' : WB.surface,
      border: `1px solid ${p.featured ? 'rgba(222,125,20,0.4)' : WB.border}`,
      borderRadius: 20,
      padding: 32,
      boxShadow: p.featured ? '0 20px 60px rgba(103,8,192,0.2)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: '#fff'
    }
  }, p.name), p.featured && /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '4px 10px',
      borderRadius: 9999,
      background: WB.orange,
      fontSize: 10,
      color: '#fff',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.08em'
    }
  }, "Popular")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "'Plus Jakarta Sans',sans-serif",
      fontSize: 44,
      fontWeight: 800,
      color: '#fff',
      letterSpacing: '-0.02em'
    }
  }, p.price)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: WB.fg3,
      marginBottom: 22
    }
  }, p.caption), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginBottom: 24
    }
  }, p.items.map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 14,
      color: WB.fg2
    }
  }, /*#__PURE__*/React.createElement(WIcon, {
    name: "check",
    size: 18,
    color: WB.orange
  }), " ", i))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: 'block',
      textAlign: 'center',
      padding: '14px',
      borderRadius: 12,
      background: p.featured ? 'linear-gradient(135deg,#DE7D14,#6708C0)' : WB.card,
      color: '#fff',
      fontSize: 14,
      fontWeight: 700,
      textDecoration: 'none',
      border: p.featured ? 'none' : `1px solid ${WB.border}`
    }
  }, p.cta))))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      padding: '56px 32px 32px',
      borderTop: `1px solid ${WB.border}`,
      background: WB.bg
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
      gap: 32,
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-white.png",
    alt: "UniqBrio",
    style: {
      height: 28,
      marginBottom: 14
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: WB.fg3,
      lineHeight: 1.55,
      maxWidth: 280
    }
  }, "Your AI-powered digital companion for arts & sports academies. From UniqBotz Infotech.")), [{
    h: 'Product',
    l: ['Features', 'Pricing', 'What\'s new', 'Roadmap']
  }, {
    h: 'Company',
    l: ['About', 'Contact', 'Careers', 'Press']
  }, {
    h: 'Legal',
    l: ['Terms of Service', 'Privacy Policy', 'Data deletion']
  }].map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: WB.fg4,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      marginBottom: 14
    }
  }, c.h), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, c.l.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    style: {
      color: WB.fg2,
      textDecoration: 'none',
      fontSize: 13
    }
  }, i)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      paddingTop: 20,
      borderTop: `1px solid ${WB.border}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: 12,
      color: WB.fg4
    }
  }, /*#__PURE__*/React.createElement("div", null, "\xA9 2026 UniqBotz Infotech. All rights reserved."), /*#__PURE__*/React.createElement("div", null, "support@uniqbrio.com \xB7 +91 80563 29742")));
}
Object.assign(window, {
  WB,
  WIcon,
  Nav,
  Hero,
  Features,
  Pricing,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Sections.jsx", error: String((e && e.message) || e) }); }

})();
