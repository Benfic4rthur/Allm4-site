// Light-theme stages for the product and extension artwork.
// Only the stage behind each scene changes; the app windows and panels inside
// keep their dark interface, like a screenshot of the real app on a light page.
const L = ':root[data-theme=light] .original-artwork';

export const lightArtworkStyles = `
${L} .original-artwork-host{box-shadow:inset 0 0 0 1px rgba(23,33,45,.07)}
${L} .studio-art::before{background-image:radial-gradient(rgba(23,33,45,.12) .6px,transparent .6px)}
${L} .studio-art::after{opacity:.1}
${L} .studio-art--notchficator{background:radial-gradient(ellipse at 50% 76%,#dcefe6 0%,#e8f3ee 47%,#f1f7f4 78%)}
${L} .studio-art--lum4{background:radial-gradient(ellipse at 50% 61%,#fbe1cf 0%,#f8ebe2 46%,#f6f1ee 83%)}
${L} .studio-art--jacopiei{background:radial-gradient(ellipse at 48% 87%,#d6e5f7 0%,#e6eef8 45%,#f0f4f9 82%)}
${L} .studio-art--beira{background:radial-gradient(ellipse at 50% 80%,#e1e8dc,#ecf0e8 55%,#f3f5f0)}
${L} .studio-art--codex-reset{background:radial-gradient(ellipse at 50% 90%,#d3ece4,#e5f2ed 55%,#f0f6f3)}
${L} .studio-art--gelamac{background:radial-gradient(ellipse at 50% 80%,#d3e8f3,#e3f0f7 55%,#eff6fa)}
${L} .studio-art--trio{background:radial-gradient(ellipse at 48% 78%,#dbe5ee,#e8eef4 60%,#f1f4f8)}
${L} .studio-art-brightness{border-color:rgba(150,95,45,.18);background:rgba(255,255,255,.75);color:#a0683a;box-shadow:0 6px 15px rgba(120,70,30,.12)}
${L} .studio-art-brightness-track{background:rgba(150,95,45,.16)}
${L} .studio-art-beira-label{color:#9a6040}
${L} .studio-art-beira-label:last-child{color:#866d2c}
${L} .studio-art-beira-pad{box-shadow:0 16px 24px rgba(60,70,50,.2),inset 0 1px #fff8}
${L} .studio-art-reset-screen{border-color:rgba(40,110,90,.18);background:radial-gradient(ellipse at 20% 85%,#9fd6c480,transparent 65%),linear-gradient(145deg,#e3f2ec,#cfe6dd);box-shadow:0 10px 25px rgba(30,80,65,.16)}
${L} .studio-art-reset-menubar{background:rgba(255,255,255,.55);color:#2f4d43}
${L} .studio-art-reset-caption{color:#2f6b58}
${L} .studio-art-gelamac-ring{border-color:rgba(30,90,130,.14)}
${L} .studio-art-gelamac-ring::after{border-color:rgba(30,90,130,.08)}
${L} .studio-art-gelamac > img{filter:drop-shadow(0 12px 15px rgba(20,70,110,.25))}
${L} .studio-art-gelamac-temperature{border-color:rgba(30,90,130,.16);background:rgba(255,255,255,.8);color:#16374d}
${L} .studio-art-gelamac-temperature > span{border-left-color:rgba(30,90,130,.18);color:#3f6278}
${L} .studio-product.studio-extension-card{background:transparent}
${L} .studio-extension-art{background:radial-gradient(ellipse at 70% 80%,#f6d5c9,transparent 70%),#fbf1ec;border-color:rgba(23,33,45,.06)}
${L} .studio-extension-card--tubeorder .studio-extension-art{background:radial-gradient(ellipse at 70% 80%,#e4d8fb,transparent 70%),#f5f1fc}
${L} .studio-extension-card--alwaysdarkmode .studio-extension-art{background:radial-gradient(ellipse at 70% 70%,#ddd3f7,transparent 70%),#f3f1fb}
${L} .studio-extension-browser,${L} .studio-tubeorder-browser,${L} .studio-alwaysdark-browser{box-shadow:0 18px 30px rgba(30,25,50,.18)}
`;
