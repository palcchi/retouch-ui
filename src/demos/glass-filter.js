// Recombine three separately displaced channels of the same decorative scene.
export function glassFilter({id,map,displacement}) {
  const channels = [
    ['red', .78, '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0'],
    ['green', 1, '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0'],
    ['blue', 1.22, '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0']
  ];
  return `<filter id="${id}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
    <feImage ${map} x="0" y="0" width="300" height="180" result="map"/>
    <feGaussianBlur in="map" stdDeviation="3" result="smooth"/>
    ${channels.map(([name,factor,matrix])=>`
    <feDisplacementMap ${name==='green'?displacement:''} data-glass-channel="${factor}" in="SourceGraphic" in2="smooth" scale="${26*factor}" xChannelSelector="R" yChannelSelector="G" result="bend-${name}"/>
    <feColorMatrix in="bend-${name}" type="matrix" values="${matrix}  0 0 0 1 0" result="${name}"/>`).join('')}
    <feComposite in="red" in2="green" operator="arithmetic" k2="1" k3="1" result="red-green"/>
    <feComposite in="red-green" in2="blue" operator="arithmetic" k2="1" k3="1"/>
  </filter>`;
}
