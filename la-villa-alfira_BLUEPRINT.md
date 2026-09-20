# Blueprint visuel multi-pages : https://www.gucciosteria.com/en

## 1. Styles & palette globale (:root)
```css
:root {
  --bar-height: calc(calc(100/32)*1vw);
  --header-height: 115.90625px;
  --vh: 9px;
  --grid-val: calc(100/32);
  --breakpoints: "d";
  --grid-unit: 32;
}
```

## 2. Bibliotheques d'animation detectees
| Bibliotheque | Detecte |
|---|---|
| gsap | Oui |
| scrollTrigger | Oui |
| three | Non |
| lenis | Non |
| framerMotion | Non |

## 3. Timelines d'animations centralisees (@keyframes)
```css
@-webkit-keyframes bottom-line-anim { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes infiniteRotation { 
  0% { transform: rotate(0deg); }
  100% { transform: rotate(1turn); }
}

@keyframes infiniteRotation { 
  0% { transform: rotate(0deg); }
  100% { transform: rotate(1turn); }
}

@-webkit-keyframes bottom-line-anim-data-v-a9854894 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-a9854894 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-6ee46f9c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-6ee46f9c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-05719f0a { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-05719f0a { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-5fce2a26 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-5fce2a26 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-1e6af1ee { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-1e6af1ee { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-6b511077 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-6b511077 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-667cbfce { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-667cbfce { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes marquee-data-v-667cbfce { 
  0% { transform: translateZ(0px); }
  100% { transform: translate3d(-50%, 0px, 0px); }
}

@keyframes marquee-data-v-667cbfce { 
  0% { transform: translateZ(0px); }
  100% { transform: translate3d(-50%, 0px, 0px); }
}

@-webkit-keyframes bottom-line-anim-data-v-7caf15e1 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-7caf15e1 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-45fc2e1e { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-45fc2e1e { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-6022fd58 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-6022fd58 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-33de7164 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-33de7164 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-eb5ca492 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-eb5ca492 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-6dd7bbb0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-6dd7bbb0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-2967d6b0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-2967d6b0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-0c807b2c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-0c807b2c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-65c018ff { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-65c018ff { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-58f94ea0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-58f94ea0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-512c3570 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-512c3570 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-053249c6 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-053249c6 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-620c20fc { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-620c20fc { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-e5e90c48 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-e5e90c48 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-5dbaa43e { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-5dbaa43e { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-dd8b1c20 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-dd8b1c20 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-ca4506d6 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-ca4506d6 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-484583cc { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-484583cc { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-219f193f { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-219f193f { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-19ce707b { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-19ce707b { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-d57c14e4 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-d57c14e4 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-6da8510d { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-6da8510d { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-6dcb8c7a { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-6dcb8c7a { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-80c8cd00 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-80c8cd00 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-1124f840 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-1124f840 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-6b830c06 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-6b830c06 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-70a9c3f3 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-70a9c3f3 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-6fa8f91c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-6fa8f91c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-1f0c94c0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-1f0c94c0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-170a9acd { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-170a9acd { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-31d47145 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-31d47145 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes marquee-data-v-31d47145 { 
  0% { transform: translate3d(var(--move-initial),0,0); }
  100% { transform: translate3d(var(--move-final),0,0); }
}

@keyframes marquee-data-v-31d47145 { 
  0% { transform: translate3d(var(--move-initial),0,0); }
  100% { transform: translate3d(var(--move-final),0,0); }
}

@-webkit-keyframes bottom-line-anim-data-v-ce9bd52c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-ce9bd52c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-7f2778b4 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-7f2778b4 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-7a423eda { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-7a423eda { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-b29f51f4 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-b29f51f4 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-3d4fd69b { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-3d4fd69b { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-28c2ef00 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-28c2ef00 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-1d45b52f { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-1d45b52f { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-402a232b { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-402a232b { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-25df286d { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-25df286d { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-72a5eb7c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-72a5eb7c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-60089f7a { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-60089f7a { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-c6e05a66 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-c6e05a66 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-75a928a0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-75a928a0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-5daee1ea { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-5daee1ea { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-6df59cdd { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-6df59cdd { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-c1d35116 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-c1d35116 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-81348c72 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-81348c72 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-374438ef { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-374438ef { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-96e7d6a0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-96e7d6a0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-0aa00964 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-0aa00964 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes marquee-data-v-0aa00964 { 
  0% { transform: translate3d(var(--move-initial),0,0); }
  100% { transform: translate3d(var(--move-final),0,0); }
}

@keyframes marquee-data-v-0aa00964 { 
  0% { transform: translate3d(var(--move-initial),0,0); }
  100% { transform: translate3d(var(--move-final),0,0); }
}

@-webkit-keyframes bottom-line-anim-data-v-f6169012 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-f6169012 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-6c0f8768 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-6c0f8768 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes plyr-progress { 
  100% { background-position: var(--plyr-progress-loading-size,25px) 0; }
}

@keyframes plyr-progress { 
  100% { background-position: var(--plyr-progress-loading-size,25px) 0; }
}

@-webkit-keyframes plyr-popup { 
  0% { opacity: 0.5; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0px); }
}

@keyframes plyr-popup { 
  0% { opacity: 0.5; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0px); }
}

@-webkit-keyframes plyr-fade-in { 
  0% { opacity: 0; }
  100% { opacity: 1; }
}

@keyframes plyr-fade-in { 
  0% { opacity: 0; }
  100% { opacity: 1; }
}

@-webkit-keyframes bottom-line-anim-data-v-1a76f978 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-1a76f978 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-1a807801 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-1a807801 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-533cf20a { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-533cf20a { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-1ea53c44 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-1ea53c44 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-6b3bfc61 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-6b3bfc61 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-f210b790 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-f210b790 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-1c369a2e { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-1c369a2e { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-7a982d88 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-7a982d88 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-053b9a12 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-053b9a12 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-aebc6e48 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-aebc6e48 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-bad9ac0c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-bad9ac0c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-1e58715a { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-1e58715a { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-efaff7a6 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-efaff7a6 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-3b7e451e { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-3b7e451e { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-bf84050e { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-bf84050e { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-29cbf2d7 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-29cbf2d7 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-51d047e1 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-51d047e1 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-732ed342 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-732ed342 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-4827a7d3 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-4827a7d3 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes marquee-data-v-4827a7d3 { 
  0% { transform: translate3d(var(--move-initial),0,0); }
  100% { transform: translate3d(var(--move-final),0,0); }
}

@keyframes marquee-data-v-4827a7d3 { 
  0% { transform: translate3d(var(--move-initial),0,0); }
  100% { transform: translate3d(var(--move-final),0,0); }
}

@-webkit-keyframes bottom-line-anim-data-v-7953fa3c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-7953fa3c { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-2ca6b502 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-2ca6b502 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-4eca055f { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-4eca055f { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-3a308b1f { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-3a308b1f { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-64aef4a0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-64aef4a0 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-04f00e36 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-04f00e36 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-135b81ec { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-135b81ec { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@-webkit-keyframes bottom-line-anim-data-v-2ac53365 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes bottom-line-anim-data-v-2ac53365 { 
  0% { transform-origin: right center; transform: scaleX(1); }
  40% { transform-origin: right center; transform: scaleX(0); }
  60% { transform-origin: left center; transform: scaleX(0); }
  100% { transform-origin: left center; transform: scaleX(1); }
}

@keyframes onetrust-fade-in { 
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

## 4. Regles de transition & rendu UI
```css
@media (max-width: 47.99em) {
  #onetrust-banner-sdk.otCenterRounded { transform: none !important; bottom: 20px !important; top: auto !important; }
}

.fade-line-enter-active, .fade-line-leave-active { transition: opacity 0.1s cubic-bezier(0.215, 0.61, 0.355, 1) 1s; }

@media (min-width: 64em) {
  .header[data-v-a9854894] { transition: transform 1s cubic-bezier(0.215, 0.61, 0.355, 1); }
  .header.hidden[data-v-a9854894] { transform: translateY(-100%); }
}

.header__route .route__container[data-v-a9854894] { position: relative; text-transform: capitalize; display: flex; align-items: baseline; justify-content: center; }

.header__burger[data-v-a9854894] { flex-flow: column; transition: opacity 0.1s 1s; }

.header__burger span[data-v-a9854894] { flex: 0 0 1px; width: 50%; height: 1px; background-color: rgba(46, 46, 46, 0.75); transition: transform 0.5s cubic-bezier(0.215, 0.61, 0.355, 1); }

.header__burger.burger--active span[data-v-a9854894]:first-child { transform: translateY(5px) scaleX(1); }

.header__burger.burger--active span[data-v-a9854894]:last-child { transform: translateY(-6px) scaleX(1); }

@media (pointer: fine) and (hover: hover) {
  .header__burger:hover span[data-v-a9854894] { transform: scaleX(0.8); }
}

.fade-delayed-enter-active[data-v-a9854894], .fade-delayed-leave-active[data-v-a9854894] { transition: opacity 0.1s cubic-bezier(0.215, 0.61, 0.355, 1) 0.8s; }

.navigator-item .navigator-item__link[data-v-6ee46f9c] { position: relative; color: rgb(0, 0, 0); text-transform: uppercase; }

.navigator-item svg[data-v-6ee46f9c] { position: absolute; top: 50%; left: 50%; width: calc(100% + 40px); height: calc(100% + 30px); fill: none; stroke: rgb(20, 63, 43); stroke-width: 1px; transform: translate(-50%, -50%); pointer-events: none; overflow: visible; }

.navigator-item svg path[data-v-6ee46f9c] { transition: stroke-dashoffset 1.6s cubic-bezier(0.215, 0.61, 0.355, 1); }

.header-submenu[data-v-05719f0a] { position: fixed; top: var(--header-height); left: 0px; right: 0px; width: 100vw; height: var(--bar-height); border-bottom: 1px solid rgba(0, 0, 0, 0.2); background-color: rgb(241, 241, 241); z-index: -1; transform: translateY(-100%); transition: 0.3s; }

.navigator-item.open .header-submenu[data-v-05719f0a] { transform: translateY(0px); }

.header-submenu-item[data-v-5fce2a26] { position: relative; font-family: "Nitti Grotesk", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"; text-transform: uppercase; cursor: pointer; }

.header-submenu-item__link[data-v-5fce2a26]::before { content: ""; position: absolute; width: 100%; height: 1px; background: currentcolor; top: 100%; left: 0px; pointer-events: none; transform-origin: 100% 50%; transform: scaleX(0); transition: transform 0.3s; }

.header-submenu-item__link.nuxt-link-active[data-v-5fce2a26]::before, .header-submenu-item__link[data-v-5fce2a26]:hover::before { transform-origin: 0px 50%; transform: scaleX(1); }

.location__link p[data-v-1e6af1ee] { margin-top: calc(var(--grid-val)*1vw); font-size: max(14px, 6.66667vw); line-height: 1; text-transform: uppercase; font-family: var(--font-family-h); }

@media (pointer: fine) and (hover: hover) {
  .location__link .app-picture[data-v-1e6af1ee] .picture__container { transition: transform 1s cubic-bezier(0.215, 0.61, 0.355, 1); }
  .location__link:hover .picture[data-v-1e6af1ee] .picture__container { transform: scale(1.2); }
}

.location__button[data-v-1e6af1ee] { display: inline-block; position: relative; padding: 0.2em; margin-top: calc(var(--grid-val)*2vw); overflow: hidden; cursor: pointer; transition: color 0.5s ease-out; font-size: max(14px, 4vw); line-height: 1; font-family: var(--font-family-h); }

.location__button[data-v-1e6af1ee]:hover::before { transform: translate3d(102%, 0px, 0px); transition-delay: 0s; }

.location__button[data-v-1e6af1ee]:hover::after { transform: translateZ(0px); transition-delay: 0.4s; }

.location__button[data-v-1e6af1ee]::after, .location__button[data-v-1e6af1ee]::before { content: ""; position: absolute; bottom: 0px; left: 0px; width: 100%; height: 2px; background-color: rgb(20, 63, 43); transition: transform 0.8s cubic-bezier(0.19, 1, 0.22, 1); }

.location__button[data-v-1e6af1ee]::before { transform: translateZ(0px); transition-delay: 0.4s; }

.location__button[data-v-1e6af1ee]::after { transform: translate3d(-102%, 0px, 0px); }

.header-banner__inner[data-v-667cbfce] { display: flex; justify-content: flex-start; align-items: center; flex-wrap: nowrap; position: relative; width: max-content; animation: 25s linear 0s infinite normal none running marquee-data-v-667cbfce; }

.translateY-enter-active[data-v-667cbfce], .translateY-leave-active[data-v-667cbfce] { transition: transform 1s cubic-bezier(0.215, 0.61, 0.355, 1); }

.translateY-enter[data-v-667cbfce], .translateY-leave-to[data-v-667cbfce] { transform: translateY(-100%); }

.navigator__languages[data-v-7caf15e1] { position: relative; bottom: 0px; width: 100%; padding-right: calc(var(--grid-val)*2vw); transform: translateY(-100%); display: flex; align-items: center; justify-content: space-between; }

.navigator__languages__title[data-v-7caf15e1] { font-size: max(14px, 3.2vw); line-height: 1.16667; text-transform: uppercase; }

.translateY-enter-active[data-v-45fc2e1e], .translateY-leave-active[data-v-45fc2e1e] { transition: transform 1s cubic-bezier(0.215, 0.61, 0.355, 1); }

.translateY-enter[data-v-45fc2e1e], .translateY-leave-to[data-v-45fc2e1e] { transform: translateY(-100%); }

@media (pointer: fine) and (hover: hover) {
  .reserve__bg:hover .reserve__close[data-v-6022fd58] { transform: translate(-50%, -50%); opacity: 1; }
}

.reserve__close[data-v-6022fd58] { position: absolute; top: calc(var(--grid-val)*2.5vw); left: 50%; transform: translateX(-50%); color: rgb(255, 255, 255); text-align: center; font-size: 14px; cursor: pointer; }

@media (pointer: fine) and (hover: hover) {
  .reserve__close[data-v-6022fd58] { opacity: 0; transform: translate(-50%, 50%); transition: transform 0.7s cubic-bezier(0.215, 0.61, 0.355, 1), opacity 0.7s cubic-bezier(0.215, 0.61, 0.355, 1); }
}

.modal-news__item--cta[data-v-33de7164] .cta__content::after { content: ""; position: absolute; bottom: -2px; left: 0px; width: 100%; height: 1px; background-color: rgb(20, 63, 43); transform: scaleX(0); transform-origin: 0px 50%; transition: transform 0.3s cubic-bezier(0.645, 0.045, 0.355, 1) 0.3s; }

.modal-news__item--cta[data-v-33de7164] .cta__content::before { content: ""; position: absolute; bottom: -2px; left: 0px; width: 100%; height: 1px; background-color: rgb(20, 63, 43); transform: scaleX(1); transform-origin: 100% 50%; transition: transform 0.3s cubic-bezier(0.215, 0.61, 0.355, 1); }

@media (pointer: fine) and (hover: hover) {
  .modal-news__item--cta[data-v-33de7164] .cta__content:hover::before { animation: 0.5s cubic-bezier(0.215, 0.61, 0.355, 1) 0s 1 normal none running bottom-line-anim-data-v-33de7164; }
}

.modal-news__close span[data-v-33de7164] { position: absolute; top: 50%; left: 50%; width: 50%; height: 1px; background-color: rgba(255, 255, 255, 0.25); transform: translate(-50%, -50%) rotate(-40deg); }

.wall-block__eyelet[data-v-5daee1ea] { font-weight: 300; margin-bottom: calc(var(--grid-val)*1.5vw); font-size: max(14px, 3.73333vw); line-height: 1.42857; color: rgb(0, 0, 0); text-transform: uppercase; }

.wall-block__paragraph-container svg[data-v-5daee1ea] { position: absolute; top: 50%; left: 50%; width: calc(100% + 20px); height: calc(100% + 10px); fill: none; stroke: rgb(46, 46, 46); stroke-width: 1px; transform: translate(-50%, -50%); pointer-events: none; overflow: visible; }

.wall-block__button[data-v-5daee1ea]::after { transform: scaleX(0); transform-origin: 0px 50%; transition: transform 0.3s cubic-bezier(0.645, 0.045, 0.355, 1) 0.3s; }

.wall-block__button[data-v-5daee1ea]::before { transform: scaleX(1); transform-origin: 100% 50%; transition: transform 0.3s cubic-bezier(0.215, 0.61, 0.355, 1); }

@media (pointer: fine) and (hover: hover) {
  .wall-block__button[data-v-5daee1ea]:hover::before { animation: 0.5s cubic-bezier(0.215, 0.61, 0.355, 1) 0s 1 normal none running bottom-line-anim-data-v-5daee1ea; }
}

.footer__vertical-line[data-v-51d047e1] { position: absolute; top: calc(var(--grid-val)*2vw); left: 50%; width: 1px; height: calc(100% - var(--grid-val)*3.75vw); background-color: rgba(0, 0, 0, 0.2); transform: translateX(-50%); }

.footer .footer-section__item--lang .footer-item__content .accordion__arrow[data-v-51d047e1] { position: absolute; top: 50%; left: 100%; height: 4px; margin-top: -2px; transform: rotate(-180deg); transition: transform 0.25s ease-in-out 0.25s; }

.footer .footer-section__item--lang .footer-item__content .accordion__arrow--active[data-v-51d047e1] { transform: rotate(0deg); transition: transform 0.25s ease-in-out; }

.footer__pine-cone[data-v-51d047e1] { position: absolute; width: calc(var(--grid-val)*0.85vw); top: 0px; left: 50%; transform: translate(-50%, -50%); }

@media (max-width: 47.99em) {
  .footer__pine-cone[data-v-51d047e1] { width: calc(var(--grid-val)*2vw); transform: translate(-50%, -65%); }
}

@media (max-width: 63.99em) {
  .footer .footer-section__accordion[data-v-51d047e1] { border-top: 1px solid rgba(0, 0, 0, 0.2); padding: calc(var(--grid-val)*1vw) calc(var(--grid-val)*2vw); }
  .footer .footer-section__accordion .footer-item__title[data-v-51d047e1] { padding-bottom: 0px; margin-bottom: 0px; transition: margin 0.5s cubic-bezier(0.215, 0.61, 0.355, 1) 0.25s; }
  .footer .footer-section__accordion .accordion__arrow[data-v-51d047e1] { display: block; position: absolute; top: 50%; right: 0px; width: calc(var(--grid-val)*1vw); transform: translateY(-50%) rotate(-180deg); transition: transform 0.25s ease-in-out 0.5s; }
}

@media (max-width: 63.99em) {
  .footer .footer-section__accordion .accordion__content[data-v-51d047e1] { max-height: 0px; transition: max-height 0.5s cubic-bezier(0.215, 0.61, 0.355, 1); overflow: hidden; }
}

@media (max-width: 63.99em) {
  .footer .footer-section__accordion.footer-section__accordion--open .footer-item__title[data-v-51d047e1] { margin-bottom: calc(var(--grid-val)*1vw); transition: margin 0.25s cubic-bezier(0.215, 0.61, 0.355, 1); }
  .footer .footer-section__accordion.footer-section__accordion--open .accordion__content[data-v-51d047e1] { max-height: 100vh; }
  .footer .footer-section__accordion.footer-section__accordion--open .accordion__arrow[data-v-51d047e1] { transform: translateY(-50%) rotate(0deg); transition: transform 0.5s ease-in-out; }
}
```

## 5. Structures architecturales des pages
### Route analysee : /accueil
```html
<div id="usntA42Toggle" data-nosnippet="" style="display:none;" class="usntA42bottom-right"><button id="usntA42Link"><div id="usntA42Txt">Enable accessibility</div><i style="background-image:url('https://a42cdn.usablenet.com/a42/lib/img/toggleOffL.svg')" id="usntA42Icon"></i></button></div>
    <div id="__nuxt"><div id="__layout"><div class="app app--base"><a href="#main-content" class="skip-to-main-content">Skip to Content</a> <header class="app-header header" data-v-a9854894=""><!----> <div class="header__wrapper" data-v-a9854894=""><div class="header__route" style="display:none;" data-v-a9854894=""><span role="button" aria-haspopup="dialog" aria-controls="app-location" aria-label="Select Language or Location" tabindex="0" class="route__container .route__container--location" data-v-a9854894=""><img src="/assets/svg/pin.svg" aria-hidden="true" data-v-a9854894=""> <span data-v-a9854894="">&nbsp;</span> <p data-v-a9854894=""></p></span> <!----></div> <div class="header__navigator" data-v-a9854894=""><ul mode="out-in" class="navigator__list navigator__list--left" style="display:none;" data-v-a9854894=""><li data-index="0" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><div tabindex="0" to="/en/florence/shop/" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c=""></path></svg>

    Shop
  </div> <div class="c-app-header-submenu header-submenu" data-v-05719f0a="" data-v-6ee46f9c=""><div class="header-submenu__content" data-v-05719f0a=""><ul class="header-submenu__list" data-v-05719f0a=""><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/shop/" class="header-submenu-item__link" data-v-5fce2a26="">
    View All
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/shop/food-and-spirits/" class="header-submenu-item__link" data-v-5fce2a26="">
    Food&amp;Spirits
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/shop/experiences/" class="header-submenu-item__link" data-v-5fce2a26="">
    Experiences
  </a></li></ul></div></div></li><li data-index="1" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/gift-cards/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c=""></path></svg>

    Gift Cards
  </a> <!----></li><li data-index="2" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/menu/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c=""></path></svg>

    Menu
  </a> <!----></li><li data-index="3" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/reservation/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c=""></path></svg>

    Reservation
  </a> <!----></li></ul> <div class="navigator__logo" data-v-a9854894=""><div to="/en/florence/" aria-label="Gucci Osteria da Massimo Bottura" data-v-a9854894=""><img src="/assets/svg/logo.svg" aria-label="Gucci Osteria da Massimo Bottura" data-v-a9854894=""></div></div> <ul mode="out-in" class="navigator__list navigator__list--right" style="display:none;" data-v-a9854894=""><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/about/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c=""></path></svg>

    About
  </a> <!----></li><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/chef/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c=""></path></svg>

    Chef
  </a> <!----></li><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><div tabindex="0" to="/en/florence/giardino/" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c=""></path></svg>

    Giardino
  </div> <div class="c-app-header-submenu header-submenu" data-v-05719f0a="" data-v-6ee46f9c=""><div class="header-submenu__content" data-v-05719f0a=""><ul class="header-submenu__list" data-v-05719f0a=""><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/" class="header-submenu-item__link" data-v-5fce2a26="">
    About
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/menu/" class="header-submenu-item__link" data-v-5fce2a26="">
    Menu
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/gift-cards/" class="header-submenu-item__link" data-v-5fce2a26="">
    Gift Cards
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/experiences/" class="header-submenu-item__link" data-v-5fce2a26="">
    Experiences
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/contact-giardino/" class="header-submenu-item__link" data-v-5fce2a26="">
    Contact
  </a></li></ul></div></div></li><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/contact/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c=""></path></svg>

    Contact
  </a> <!----></li></ul></div> <button aria-label="Toggle Mobile Menu" aria-disabled="true" class="header__burger burger" style="pointer-events:none;" data-v-a9854894=""><span data-v-a9854894=""></span> <span data-v-a9854894=""></span></button> <!----></div></header> <div id="main-content" aria-live="polite" class="view-container" style="backface-visibility: hidden;"><div class="index app-view"><ul id="app-location" data-enter="ChoicesPage" data-items="3" role="dialog" aria-modal="true" class="location index__location location--index" data-v-1e6af1ee="" style="transform: translate(0px, 0px);"><div data-v-1e6af1ee=""><span class="location__bg" data-v-1e6af1ee=""></span></div> <li class="location__item" data-v-1e6af1ee=""><a href="/en/florence" class="location__link" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Florence&lt;br&gt;Italy" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee="" style="transform: translate(0px, 0px);"><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_florence.jpeg" alt="" class="picture__image" style="" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077="" style=""></span> <!----></figure> <p data-v-1e6af1ee="">Florence<br>Italy</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li><li class="location__item" data-v-1e6af1ee=""><a href="/en/tokyo" class="location__link" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Tokyo&lt;br&gt;Japan" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee="" style="transform: translate(0px, 0px);"><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_tokyo.jpeg" alt="" class="picture__image" style="" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077="" style=""></span> <!----></figure> <p data-v-1e6af1ee="">Tokyo<br>Japan</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li><li class="location__item" data-v-1e6af1ee=""><a href="/en/seoul" class="location__link" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Seoul&lt;br&gt;Korea" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee="" style="transform: translate(0px, 0px);"><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_seoul.jpeg" alt="" class="picture__image" style="" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077="" style=""></span> <!----></figure> <p data-v-1e6af1ee="">Seoul<br>Korea</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li></ul></div></div> <div class="header-banner" data-v-667cbfce=""><div class="header-banner__wrapper" data-v-667cbfce=""><div class="header-banner__inner" data-v-667cbfce=""><div class="header-banner__item" data-v-667cbfce=""><span data-v-667cbfce="">Gucci Osteria da Massimo Bottura: a series of Italian, contemporary restaurants, found in world cities with varied and different identities.</span> <img src="/assets/svg/star.svg" alt="" data-v-667cbfce=""></div><div class="header-banner__item" data-v-667cbfce=""><span data-v-667cbfce="">Gucci Osteria da Massimo Bottura: a series of Italian, contemporary restaurants, found in world cities with varied and different identities.</span> <img src="/assets/svg/star.svg" alt="" data-v-667cbfce=""></div><div class="header-banner__item" data-v-667cbfce=""><span data-v-667cbfce="">Gucci Osteria da Massimo Bottura: a series of Italian, contemporary restaurants, found in world cities with varied and different identities.</span> <img src="/assets/svg/star.svg" alt="" data-v-667cbfce=""></div><div class="header-banner__item" data-v-667cbfce=""><span data-v-667cbfce="">Gucci Osteria da Massimo Bottura: a series of Italian, contemporary restaurants, found in world cities with varied and different identities.</span> <img src="/assets/svg/star.svg" alt="" data-v-667cbfce=""></div></div></div></div> <!----> <div><div role="dialog" aria-modal="true" class="header-languages" data-v-45fc2e1e=""><!----></div> <ul id="app-location" data-enter="ChoicesPage" data-items="3" role="dialog" aria-modal="true" class="location" style="display:none;" data-v-1e6af1ee=""><div data-v-1e6af1ee=""><span class="location__bg" data-v-1e6af1ee=""></span></div> <li class="location__item" data-v-1e6af1ee=""><a href="/en/florence" class="location__link" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Florence&lt;br&gt;Italy" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee=""><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_florence.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure> <p data-v-1e6af1ee="">Florence<br>Italy</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li><li class="location__item" data-v-1e6af1ee=""><a href="/en/tokyo" class="location__link" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Tokyo&lt;br&gt;Japan" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee=""><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_tokyo.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure> <p data-v-1e6af1ee="">Tokyo<br>Japan</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li><li class="location__item" data-v-1e6af1ee=""><a href="/en/seoul" class="location__link" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Seoul&lt;br&gt;Korea" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee=""><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_seoul.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure> <p data-v-1e6af1ee="">Seoul<br>Korea</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li></ul></div> <!----> <!----> <!----> <!----> <div class="vue-portal-target"></div> <!----> <!----> <div class="cursor-container" data-v-6dd7bbb0=""><div class="cursor" data-v-6dd7bbb0="" style="transform: translateX(-15px) translateY(-15px) translateZ(0px);"><span class="cursor__img" data-v-6dd7bbb0=""></span></div></div> <div class="app__cover" style="pointer-events: none; transform: translate(0%, -100.2%);"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1366 768" preserveAspectRatio="none" aria-hidden="true"><path d="M1366 0 C1366 256 1366 512 1366 768 910.66 768 455.33 768 0 768 0 512 0 256 0 0 0 0 0 0 0 0 683 0 683 0 1366 0 1366 0 1366 0 1366 0 " class="cover__bg" data-original="M0 0L0 0c683 0 683 0 1366 0l0 0v768H0V0z"></path> <path d="M1366,768L1366,768C1040.2,660.1,348.6,657.8,0,768l0,0V0h1366V768z" class="cover__morph-leave"></path> <path d="M0.5,82.1L0.5,82.1c353-103.9,1015-114.8,1366,0l0,0l0,685.9H0.5L0.5,82.1z" class="cover__morph-enter"></path></svg> <!----></div></div></div></div>
  
  

<div style="display: none; visibility: hidden;">



</div>
<div style="display: none; visibility: hidden;"></div><div id="onetrust-consent-sdk" data-nosnippet="true"><div class="onetrust-pc-dark-filter ot-fade-in" style="z-index:2147483645;"></div><div id="onetrust-banner-sdk" class="otCenterRounded default ot-close-btn-link vertical-align-content" tabindex="0"><div class="ot-sdk-container" role="dialog" aria-modal="true" aria-label="Nous utilisons des cookies"><div class="ot-sdk-row"><div id="onetrust-group-container" class="ot-sdk-twelve ot-sdk-columns"><div id="onetrust-policy"><div class="banner-header"><div class="banner_logo"></div></div><h2 id="onetrust-policy-title">Nous utilisons des cookies</h2><div id="onetrust-policy-text">En plus des cookies qui sont strictement nécessaires au fonctionnement de ce site web, GUCCI utilise des cookies et d'autres outils de suivi pour en mesurer et en améliorer les performances. <br>
<br>
Vous pouvez cliquer sur "Autoriser tous les cookies" pour consentir aux utilisations mentionnées ci-dessus, cliquer sur "Paramètres des cookies" pour configurer vos choix, ou cliquer sur "Continuer sans accepter" pour refuser tous les cookies facultatifs. Vous pouvez modifier vos préférences, et en particulier retirer votre consentement, à tout moment, sur notre site web.<br>
<br>
Pour plus d'informations sur ces technologies et leur utilisation sur ce site web, veuillez consulter notre <a class="custom-one-trust-cookie-policy-link" href="https://www.gucciosteria.com/en/florence/cookies/" data-one-trust-cookie-policy-link-fixed="">Politique en matière de cookies</a>.</div></div></div><div id="onetrust-button-group-parent" class="ot-sdk-twelve ot-sdk-columns"><div id="onetrust-button-group"><button id="onetrust-pc-btn-handler" aria-label="PARAMÈTRES DES COOKIES, Ouvre la boîte de dialogue du centre de préférences" class="cookie-setting-link">PARAMÈTRES DES COOKIES</button><div class="banner-actions-container"> <button id="onetrust-accept-btn-handler">ACCEPTER TOUS LES COOKIES</button></div></div></div><!-- Close Button --><div id="onetrust-close-btn-container"><button class="onetrust-close-btn-handler banner-close-button ot-close-link">Continuer sans accepter</button></div><!-- Close Button END--></div></div></div><div id="onetrust-pc-sdk" class="otPcCenter ot-hide ot-fade-in ot-addtl-vendors" lang="fr"><div role="dialog" aria-modal="true" style="height: 100%;" aria-label="Centre de préférences de la confidentialité"><!-- Close Button --><div class="ot-pc-header"><!-- Logo Tag --><div class="ot-pc-logo"><img alt="GUCCI" src="https://cdn.cookielaw.org/logos/72e2ae3c-b320-4c9d-b3cd-ef7c6019f984/751f4e9d-a656-475e-b59f-3d04bda48543/76da5e01-1010-48a8-a4ec-b76d593e9dc4/gucci_logo.png"></div><button id="close-pc-btn-handler" class="ot-close-icon" aria-label="Fermer le centre de préférences" style="background-image: url(&quot;https://cdn.cookielaw.org/logos/static/ot_close.svg&quot;);"></button></div><!-- Close Button --><div id="ot-pc-content" class="ot-pc-scrollbar"><div class="ot-optout-signal ot-hide"><div class="ot-optout-icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path class="ot-floating-button__svg-fill" d="M14.588 0l.445.328c1.807 1.303 3.961 2.533 6.461 3.688 2.015.93 4.576 1.746 7.682 2.446 0 14.178-4.73 24.133-14.19 29.864l-.398.236C4.863 30.87 0 20.837 0 6.462c3.107-.7 5.668-1.516 7.682-2.446 2.709-1.251 5.01-2.59 6.906-4.016zm5.87 13.88a.75.75 0 00-.974.159l-5.475 6.625-3.005-2.997-.077-.067a.75.75 0 00-.983 1.13l4.172 4.16 6.525-7.895.06-.083a.75.75 0 00-.16-.973z" fill="#FFF" fill-rule="evenodd"></path></svg></div><span id="ot-pc-gpc-txt"></span></div><h2 id="ot-pc-title">Centre de préférences de la confidentialité</h2><div id="ot-pc-desc">Lorsque vous consultez un site Web, des données peuvent être stockées dans votre navigateur ou récupérées à partir de celui-ci, généralement sous la forme de cookies. Ces informations peuvent porter sur vous, sur vos préférences ou sur votre appareil et sont principalement utilisées pour s'assurer que le site Web fonctionne correctement. Les informations ne permettent généralement pas de vous identifier directement, mais peuvent vous permettre de bénéficier d'une expérience Web personnalisée. Parce que nous respectons votre droit à la vie privée, nous vous donnons la possibilité de ne pas autoriser certains types de cookies. Cliquez sur les différentes catégories pour obtenir plus de détails sur chacune d'entre elles, et modifier les paramètres par défaut. Toutefois, si vous bloquez certains types de cookies, votre expérience de navigation et les services que nous sommes en mesure de vous offrir peuvent être impactés.<br>
<a class="privacy-notice-link custom-one-trust-cookie-policy-link" href="https://www.gucciosteria.com/en/florence/cookies/" aria-label="Pour en savoir plus sur la protection de votre vie privée" data-one-trust-cookie-policy-link-fixed="">Plus d’informations</a></div><button id="accept-recommended-btn-handler" ot-button-order="0">Tout autoriser</button><section class="ot-sdk-row ot-cat-grp"><h3 id="ot-category-title">Gérer les préférences de consentement</h3><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0001"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0001" aria-labelledby="ot-header-id-C0001 ot-status-id-C0001"></button><!-- Accordion header --><div class="ot-acc-hdr ot-always-active-group"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0001">Cookies strictement nécessaires</h4><div id="ot-status-id-C0001" class="ot-always-active">Toujours actif</div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0001">Ces cookies sont nécessaires au fonctionnement du site Web et ne peuvent pas être désactivés dans nos systèmes. Ils sont généralement établis en tant que réponse à des actions que vous avez effectuées et qui constituent une demande de services, telles que la définition de vos préférences en matière de confidentialité, la connexion ou le remplissage de formulaires. Vous pouvez configurer votre navigateur afin de bloquer ou être informé de l'existence de ces cookies, mais certaines parties du site Web peuvent être affectées. Ces cookies ne stockent aucune information d’identification personnelle.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies strictement nécessaires - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0001">Détails du fournisseur</button></div></div></div><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0002"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0002" aria-labelledby="ot-header-id-C0002"></button><!-- Accordion header --><div class="ot-acc-hdr"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0002">Cookies de performance</h4><div class="ot-tgl"><input type="checkbox" name="ot-group-id-C0002" id="ot-group-id-C0002" class="category-switch-handler" data-optanongroupid="C0002" aria-labelledby="ot-header-id-C0002"> <label class="ot-switch" for="ot-group-id-C0002"><span class="ot-switch-nob"></span> <span class="ot-label-txt">Cookies de performance</span></label> </div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0002">Ces cookies nous permettent de déterminer le nombre de visites et les sources du trafic, afin de mesurer et d’améliorer les performances de notre site Web. Ils nous aident également à identifier les pages les plus / moins visitées et d’évaluer comment les visiteurs naviguent sur le site Web. Toutes les informations collectées par ces cookies sont agrégées et donc anonymisées. Si vous n'acceptez pas ces cookies, nous ne serons pas informé de votre visite sur notre site. Afin d'obtenir des analyses précises tout en vous permettant de faire votre choix concernant l'utilisation des cookies et autres outils de suivi, nous avons mis en place une solution dédiée nous permettant d'enregistrer et de compter vos préférences. Si vous préférez ne pas être suivi, ce système nous aidera à compléter nos analyses et rapports en examinant d'autres utilisateurs similaires à vous. Ces informations ne nous permettent pas de savoir qui vous êtes ou de continuer à suivre votre navigation sur notre site Web.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies de performance - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0002">Détails du fournisseur</button></div></div></div><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0003"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0003" aria-labelledby="ot-header-id-C0003"></button><!-- Accordion header --><div class="ot-acc-hdr"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0003">Cookies de fonctionnalité</h4><div class="ot-tgl"><input type="checkbox" name="ot-group-id-C0003" id="ot-group-id-C0003" class="category-switch-handler" data-optanongroupid="C0003" aria-labelledby="ot-header-id-C0003"> <label class="ot-switch" for="ot-group-id-C0003"><span class="ot-switch-nob"></span> <span class="ot-label-txt">Cookies de fonctionnalité</span></label> </div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0003">Ces cookies permettent d’améliorer et de personnaliser les fonctionnalités du site Web. Ils peuvent être activés par nos équipes, ou par des tiers dont les services sont utilisés sur les pages de notre site Web. Si vous n'acceptez pas ces cookies, une partie ou la totalité de ces services risquent de ne pas fonctionner correctement.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies de fonctionnalité - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0003">Détails du fournisseur</button></div></div></div><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0004"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0004" aria-labelledby="ot-header-id-C0004"></button><!-- Accordion header --><div class="ot-acc-hdr"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0004">Cookies pour une publicité ciblée</h4><div class="ot-tgl"><input type="checkbox" name="ot-group-id-C0004" id="ot-group-id-C0004" class="category-switch-handler" data-optanongroupid="C0004" aria-labelledby="ot-header-id-C0004"> <label class="ot-switch" for="ot-group-id-C0004"><span class="ot-switch-nob"></span> <span class="ot-label-txt">Cookies pour une publicité ciblée</span></label> </div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0004">Ces cookies peuvent être mis en place au sein de notre site Web par nos partenaires publicitaires. Ils peuvent être utilisés par ces sociétés pour établir un profil de vos intérêts et vous proposer des publicités pertinentes sur d'autres sites Web. Ils ne stockent pas directement des données personnelles, mais sont basés sur l'identification unique de votre navigateur et de votre appareil Internet. Si vous n'autorisez pas ces cookies, votre publicité sera moins ciblée.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies pour une publicité ciblée - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0004">Détails du fournisseur</button></div></div></div><!-- Groups sections starts --><!-- Group section ends --><!-- Accordion Group section starts --><!-- Accordion Group section ends --></section></div><section id="ot-pc-lst" class="ot-hide ot-hosts-ui ot-pc-scrollbar"><div id="ot-pc-hdr"><div id="ot-lst-title"><button class="ot-link-btn back-btn-handler" aria-label="Back"><svg id="ot-back-arw" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 444.531 444.531" xml:space="preserve"><title>Back Button</title><g><path fill="#656565" d="M213.13,222.409L351.88,83.653c7.05-7.043,10.567-15.657,10.567-25.841c0-10.183-3.518-18.793-10.567-25.835
                    l-21.409-21.416C323.432,3.521,314.817,0,304.637,0s-18.791,3.521-25.841,10.561L92.649,196.425
                    c-7.044,7.043-10.566,15.656-10.566,25.841s3.521,18.791,10.566,25.837l186.146,185.864c7.05,7.043,15.66,10.564,25.841,10.564
                    s18.795-3.521,25.834-10.564l21.409-21.412c7.05-7.039,10.567-15.604,10.567-25.697c0-10.085-3.518-18.746-10.567-25.978
                    L213.13,222.409z"></path></g></svg></button><h3>Liste des fournisseurs</h3></div><div class="ot-lst-subhdr"><div class="ot-search-cntr"><p role="status" class="ot-scrn-rdr"></p><input id="vendor-search-handler" type="text" name="vendor-search-handler" placeholder="Rechercher des fournisseurs" aria-label="Recherche dans la liste des fournisseurs"> <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 -30 110 110" aria-hidden="true"><title>Search Icon</title><path fill="#2e3644" d="M55.146,51.887L41.588,37.786c3.486-4.144,5.396-9.358,5.396-14.786c0-12.682-10.318-23-23-23s-23,10.318-23,23
            s10.318,23,23,23c4.761,0,9.298-1.436,13.177-4.162l13.661,14.208c0.571,0.593,1.339,0.92,2.162,0.92
            c0.779,0,1.518-0.297,2.079-0.837C56.255,54.982,56.293,53.08,55.146,51.887z M23.984,6c9.374,0,17,7.626,17,17s-7.626,17-17,17
            s-17-7.626-17-17S14.61,6,23.984,6z"></path></svg></div><div class="ot-fltr-cntr"><button id="filter-btn-handler" aria-label="Filtre Liste des fournisseurs" aria-haspopup="true" aria-expanded="false"><svg role="presentation" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 402.577 402.577" xml:space="preserve"><title>Filter Icon</title><g><path fill="#fff" d="M400.858,11.427c-3.241-7.421-8.85-11.132-16.854-11.136H18.564c-7.993,0-13.61,3.715-16.846,11.136
      c-3.234,7.801-1.903,14.467,3.999,19.985l140.757,140.753v138.755c0,4.955,1.809,9.232,5.424,12.854l73.085,73.083
      c3.429,3.614,7.71,5.428,12.851,5.428c2.282,0,4.66-0.479,7.135-1.43c7.426-3.238,11.14-8.851,11.14-16.845V172.166L396.861,31.413
      C402.765,25.895,404.093,19.231,400.858,11.427z"></path></g></svg></button></div><div id="ot-anchor"></div><section id="ot-fltr-modal"><div id="ot-fltr-cnt"><button id="clear-filters-handler">Clear</button><fieldset class="ot-fltr-scrlcnt ot-pc-scrollbar"><legend id="ot-filter-list-header"></legend><ul class="ot-fltr-opts"><li class="ot-fltr-opt"><div class="ot-chkbox"><input id="chkbox-id" type="checkbox" class="category-filter-handler"> <label for="chkbox-id"><span class="ot-label-txt">checkbox label</span></label> <span class="ot-label-status">label</span></div></li></ul><div class="ot-fltr-btns"><button id="filter-apply-handler">Apply</button> <button id="filter-cancel-handler">Cancel</button></div></fieldset></div></section></div></div><section id="ot-lst-cnt" class="ot-host-cnt ot-pc-scrollbar"><div id="ot-sel-blk"><div class="ot-sel-all"><div class="ot-sel-all-hdr"><span class="ot-consent-hdr">Consent</span> <span class="ot-li-hdr">Leg.Interest</span></div><div class="ot-sel-all-chkbox"><div class="ot-chkbox" id="ot-selall-hostcntr"><input id="select-all-hosts-groups-handler" type="checkbox"> <label for="select-all-hosts-groups-handler"><span class="ot-label-txt">checkbox label</span></label> <span class="ot-label-status">label</span></div><div class="ot-chkbox" id="ot-selall-vencntr"><input id="select-all-vendor-groups-handler" type="checkbox"> <label for="select-all-vendor-groups-handler"><span class="ot-label-txt">checkbox label</span></label> <span class="ot-label-status">label</span></div><div class="ot-chkbox" id="ot-selall-licntr"><input id="select-all-vendor-leg-handler" type="checkbox"> <label for="select-all-vendor-leg-handler"><span class="ot-label-txt">checkbox label</span></label> <span class="ot-label-status">label</span></div></div></div></div><div class="ot-sdk-row"><div class="ot-sdk-column"><ul id="ot-host-lst"></ul></div></div></section></section><div class="ot-pc-footer ot-pc-scrollbar"><div class="ot-btn-container"><button class="ot-pc-refuse-all-handler" ot-button-order="1">Refuser tous les cookies</button> <button class="save-preference-btn-handler onetrust-close-btn-handler" ot-button-order="2">Confirmer la sélection</button></div><!-- Footer logo --><div class="ot-pc-footer-logo"><a href="https://www.onetrust.com/solutions/consent-and-preferences/?utm_source=cmp&amp;utm_medium=cmpbanner" target="_blank" rel="noopener noreferrer" aria-label="Powered by OneTrust S'ouvre dans un nouvel onglet"><img alt="Powered by Onetrust" src="https://cdn.cookielaw.org/logos/static/powered_by_logo.svg" title="Powered by OneTrust S'ouvre dans un nouvel onglet"></a></div></div><!-- Cookie subgroup container --><!-- Vendor list link --><!-- Cookie lost link --><!-- Toggle HTML element --><!-- Checkbox HTML --><!-- plus minus--><!-- Arrow SVG element --><!-- Accordion basic element --><span class="ot-scrn-rdr" aria-atomic="true" aria-live="polite"></span><!-- Vendor Service container and item template --></div></div></div>
```

### Route analysee : /florence/shop
```html
<div id="usntA42Toggle" data-nosnippet="" style="display:none;" class="usntA42bottom-right"><button id="usntA42Link"><div id="usntA42Txt">Enable accessibility</div><i style="background-image:url('https://a42cdn.usablenet.com/a42/lib/img/toggleOffL.svg')" id="usntA42Icon"></i></button></div>
    <div id="__nuxt"><div id="__layout"><div class="app"><a href="#main-content" class="skip-to-main-content">Skip to Content</a> <header class="app-header header" data-v-a9854894=""><!----> <div class="header__wrapper" data-v-a9854894=""><div class="header__route" data-v-a9854894=""><span role="button" aria-haspopup="dialog" aria-controls="app-location" aria-label="Select Language or Location" tabindex="0" class="route__container .route__container--location" data-v-a9854894=""><img src="/assets/svg/pin.svg" aria-hidden="true" data-v-a9854894=""> <span data-v-a9854894="">&nbsp;</span> <p data-v-a9854894="">It</p></span> <span role="button" aria-haspopup="dialog" aria-controls="app-cart" aria-label="Toggle Cart" tabindex="0" class="route__container route__container--cart" data-v-a9854894=""><img src="/assets/svg/cart.svg" alt="Open Cart" data-v-a9854894=""> <!----></span></div> <nav class="header__navigator" data-v-a9854894=""><ul mode="out-in" class="navigator__list navigator__list--left" data-v-a9854894=""><li data-index="0" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><div tabindex="0" to="/en/florence/shop/" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 221.106; stroke-dashoffset: 221.106;"></path></svg>

    Shop
  </div> <div class="c-app-header-submenu header-submenu" data-v-05719f0a="" data-v-6ee46f9c=""><div class="header-submenu__content" data-v-05719f0a=""><ul class="header-submenu__list" data-v-05719f0a=""><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/shop/" aria-current="page" class="header-submenu-item__link nuxt-link-exact-active nuxt-link-active" data-v-5fce2a26="">
    View All
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/shop/food-and-spirits/" class="header-submenu-item__link" data-v-5fce2a26="">
    Food&amp;Spirits
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/shop/experiences/" class="header-submenu-item__link" data-v-5fce2a26="">
    Experiences
  </a></li></ul></div></div></li><li data-index="1" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/gift-cards/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 340.387; stroke-dashoffset: 340.387;"></path></svg>

    Gift Cards
  </a> <!----></li><li data-index="2" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/menu/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 226.925; stroke-dashoffset: 226.925;"></path></svg>

    Menu
  </a> <!----></li><li data-index="3" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/reservation/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 381.117; stroke-dashoffset: 381.117;"></path></svg>

    Reservation
  </a> <!----></li></ul> <div class="navigator__logo" data-v-a9854894=""><a href="/en/florence/" aria-label="Gucci Osteria da Massimo Bottura - florence" class="nuxt-link-active" data-v-a9854894=""><img src="/assets/svg/logo.svg" aria-label="Gucci Osteria da Massimo Bottura - florence" data-v-a9854894=""></a></div> <ul mode="out-in" class="navigator__list navigator__list--right" data-v-a9854894=""><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/about/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 244.38; stroke-dashoffset: 244.38;"></path></svg>

    About
  </a> <!----></li><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/chef/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 218.197; stroke-dashoffset: 218.197;"></path></svg>

    Chef
  </a> <!----></li><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><div tabindex="0" to="/en/florence/giardino/" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 311.294; stroke-dashoffset: 311.294;"></path></svg>

    Giardino
  </div> <div class="c-app-header-submenu header-submenu" data-v-05719f0a="" data-v-6ee46f9c=""><div class="header-submenu__content" data-v-05719f0a=""><ul class="header-submenu__list" data-v-05719f0a=""><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/" class="header-submenu-item__link" data-v-5fce2a26="">
    About
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/menu/" class="header-submenu-item__link" data-v-5fce2a26="">
    Menu
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/gift-cards/" class="header-submenu-item__link" data-v-5fce2a26="">
    Gift Cards
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/experiences/" class="header-submenu-item__link" data-v-5fce2a26="">
    Experiences
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/contact-giardino/" class="header-submenu-item__link" data-v-5fce2a26="">
    Contact
  </a></li></ul></div></div></li><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/contact/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 293.838; stroke-dashoffset: 293.838;"></path></svg>

    Contact
  </a> <!----></li></ul></nav> <button aria-label="Toggle Mobile Menu" class="header__burger burger" style="pointer-events:auto;" data-v-a9854894=""><span data-v-a9854894=""></span> <span data-v-a9854894=""></span></button> <div role="button" aria-haspopup="dialog" aria-controls="app-cart" aria-label="Toggle Cart" tabindex="0" class="header__lang header__lang--cart" data-v-a9854894=""><img width="15" height="15" src="/assets/svg/cart.svg" alt="Open Cart" data-v-a9854894=""> <!----></div></div></header> <div id="main-content" aria-live="polite" class="view-container" style="backface-visibility: hidden;"><div class="page app-view" data-v-2ac53365=""><section data-enter="ProductList" data-fetch-key="0" class="c-product-list product-list page-section page-section--padding page-section--line in-view" data-v-4eca055f="" data-v-2ac53365=""><ul class="product-list__wrapper" data-v-4eca055f=""><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/the-flora-cookie-collection/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="The Flora Cookie Collection " class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/04/GO-Latta-Tonda-Verde-1080x1440px-2.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/the-flora-cookie-collection/" aria-label="The Flora Cookie Collection " tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">The Flora Cookie Collection </div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">35 €</div></div> <a href="/en/florence/shop/food-and-spirits/the-flora-cookie-collection/" aria-label="The Flora Cookie Collection " data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/mixed-fruit-jellies/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Mixed Fruit Jellies" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/06/GO-Latta-Verde-1080x1440px-2.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/mixed-fruit-jellies/" aria-label="Mixed Fruit Jellies" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Mixed Fruit Jellies</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">37 €</div></div> <a href="/en/florence/shop/food-and-spirits/mixed-fruit-jellies/" aria-label="Mixed Fruit Jellies" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/rose-and-raspberry-chocolates/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Rose and Raspberry Chocolates" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/06/GO-Mothers-day-1080x1920px-4.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/rose-and-raspberry-chocolates/" aria-label="Rose and Raspberry Chocolates" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Rose and Raspberry Chocolates</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">55€</div></div> <a href="/en/florence/shop/food-and-spirits/rose-and-raspberry-chocolates/" aria-label="Rose and Raspberry Chocolates" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/chocolate-cookies/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Chocolate Cookies" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/04/GO-Latta-Tonda-Blu-1080x1440px-2.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/chocolate-cookies/" aria-label="Chocolate Cookies" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Food &amp; Spirits
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Chocolate Cookies</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">35 €</div></div> <a href="/en/florence/shop/food-and-spirits/chocolate-cookies/" aria-label="Chocolate Cookies" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/caramel-cookies/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Caramel Cookies" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/04/GO-Latta-Tonda-Rossa-1080x1440px-2.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/caramel-cookies/" aria-label="Caramel Cookies" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Food &amp; Spirits
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Caramel Cookies</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">35 €</div></div> <a href="/en/florence/shop/food-and-spirits/caramel-cookies/" aria-label="Caramel Cookies" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/blood-orange-jelly/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Blood Orange Jellies" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/04/GO-Latta-Rossa-1080x1440px-2.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/blood-orange-jelly/" aria-label="Blood Orange Jellies" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Blood Orange Jellies</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">35 €</div></div> <a href="/en/florence/shop/food-and-spirits/blood-orange-jelly/" aria-label="Blood Orange Jellies" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/clementine-jelly/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Clementine Jellies" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/04/GO-Latta-Blu-1080x1440px-2.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/clementine-jelly/" aria-label="Clementine Jellies" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Food &amp; Spirits
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Clementine Jellies</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">35 €</div></div> <a href="/en/florence/shop/food-and-spirits/clementine-jelly/" aria-label="Clementine Jellies" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/salted-chocolate-cantucci/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Salted Chocolate Cantucci" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/04/Gucci_Osteria_Florence-Festive_Cookies-Hero.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/salted-chocolate-cantucci/" aria-label="Salted Chocolate Cantucci" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Salted Chocolate Cantucci</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">40€</div></div> <a href="/en/florence/shop/food-and-spirits/salted-chocolate-cantucci/" aria-label="Salted Chocolate Cantucci" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/the-heritage-cookie-selection/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="The Heritage Cookie Selection" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/09/GO-Cookies-New-Logo-1080x1920px-3.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/the-heritage-cookie-selection/" aria-label="The Heritage Cookie Selection" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">The Heritage Cookie Selection</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">35€</div></div> <a href="/en/florence/shop/food-and-spirits/the-heritage-cookie-selection/" aria-label="The Heritage Cookie Selection" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/dark-chocolate-and-espresso-vegan-cantucci/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Dark Chocolate and Espresso Vegan Cantucci" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/04/Gucci_Osteria_Florence-Espresso_Vegan_Cantucci-Hero-1.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/dark-chocolate-and-espresso-vegan-cantucci/" aria-label="Dark Chocolate and Espresso Vegan Cantucci" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Dark Chocolate and Espresso Vegan Cantucci</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">40 €</div></div> <a href="/en/florence/shop/food-and-spirits/dark-chocolate-and-espresso-vegan-cantucci/" aria-label="Dark Chocolate and Espresso Vegan Cantucci" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/pumpkin-and-pecan-vegan-cantucci/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Pumpkin and Pecan Vegan Cantucci " class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/04/Gucci_Osteria_Florence-Pumpkin_Vegan_Cantucci-Hero.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/pumpkin-and-pecan-vegan-cantucci/" aria-label="Pumpkin and Pecan Vegan Cantucci " tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Pumpkin and Pecan Vegan Cantucci </div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">45 €</div></div> <a href="/en/florence/shop/food-and-spirits/pumpkin-and-pecan-vegan-cantucci/" aria-label="Pumpkin and Pecan Vegan Cantucci " data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/mixed-jelly-set/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Fruit Jellies Duo" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/05/Gucci_Osteria_Florence-Shop-Mixed_Jelly_Set-1.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/mixed-jelly-set/" aria-label="Fruit Jellies Duo" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Fruit Jellies Duo</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">50 €</div></div> <a href="/en/florence/shop/food-and-spirits/mixed-jelly-set/" aria-label="Fruit Jellies Duo" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/the-gucci-osteria-gift-box/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="The Gucci Osteria Gift Box" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/09/GO-Groupage-1080x1440px.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/the-gucci-osteria-gift-box/" aria-label="The Gucci Osteria Gift Box" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">The Gucci Osteria Gift Box</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">140€</div></div> <a href="/en/florence/shop/food-and-spirits/the-gucci-osteria-gift-box/" aria-label="The Gucci Osteria Gift Box" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/red-praline-set/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Classic Praline Trio " class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/04/Gucci_Osteria-Firenze-Shop-Red_Pralines-Hero-1.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/red-praline-set/" aria-label="Classic Praline Trio " tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Classic Praline Trio </div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">65€</div></div> <a href="/en/florence/shop/food-and-spirits/red-praline-set/" aria-label="Classic Praline Trio " data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/green-praline-set/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Vegan Hazelnut Praline Trio" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/04/Gucci_Osteria-Firenze-Shop-Green_Pralines-Hero-1.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/green-praline-set/" aria-label="Vegan Hazelnut Praline Trio" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Vegan Hazelnut Praline Trio</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">65€</div></div> <a href="/en/florence/shop/food-and-spirits/green-praline-set/" aria-label="Vegan Hazelnut Praline Trio" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/blue-praline-set/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Gianduia Praline Trio " class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/04/Gucci_Osteria-Firenze-Shop-Blue_Pralines-Hero-1.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/blue-praline-set/" aria-label="Gianduia Praline Trio " tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Gianduia Praline Trio </div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">65€</div></div> <a href="/en/florence/shop/food-and-spirits/blue-praline-set/" aria-label="Gianduia Praline Trio " data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/pistachio-spread/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Pistachio Spread" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/03/Gucci_Osteria_Florence-Shop-Pistachio_Spread-Hero.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/pistachio-spread/" aria-label="Pistachio Spread" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Food &amp; Spirits
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Pistachio Spread</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">27€</div></div> <a href="/en/florence/shop/food-and-spirits/pistachio-spread/" aria-label="Pistachio Spread" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/hazelnut-spread/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Hazelnut Spread" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/03/Gucci_Osteria_Florence-Shop-Pistachio_Spread-Hero-1.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/hazelnut-spread/" aria-label="Hazelnut Spread" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Food &amp; Spirits
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Hazelnut Spread</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">25 €</div></div> <a href="/en/florence/shop/food-and-spirits/hazelnut-spread/" aria-label="Hazelnut Spread" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/extra-virgin-olive-oil/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Extra Virgin Olive Oil" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/01/GO-Olio-1080x1350px-4.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/extra-virgin-olive-oil/" aria-label="Extra Virgin Olive Oil" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Extra Virgin Olive Oil</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">60 €</div></div> <a href="/en/florence/shop/food-and-spirits/extra-virgin-olive-oil/" aria-label="Extra Virgin Olive Oil" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/ginepro/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Ginepro" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2023/08/Gucci_Osteria_Florence-Ginepro-Hero-e1691077158654.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/ginepro/" aria-label="Ginepro" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Ginepro</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">250 €</div></div> <a href="/en/florence/shop/food-and-spirits/ginepro/" aria-label="Ginepro" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li></ul></section><footer data="[object Object]" class="app-footer footer" data-v-51d047e1="" data-v-2ac53365=""><section class="footer__section" data-v-51d047e1=""><div class="footer-section__item footer-section__item--business-info" data-v-51d047e1=""><div class="footer-item__title" data-v-51d047e1="">
        Gucci Osteria
        <span data-v-51d047e1=""><img src="/assets/svg/MichelinStar.svg" alt="Michelin Star" height="15px" data-v-51d047e1=""></span></div> <div class="business-info__container" data-v-51d047e1=""><a href="https://www.google.com/maps/place/Gucci+Osteria+da+Massimo+Bottura/@43.7698097,11.2545547,17z/data=!3m1!4b1!4m5!3m4!1s0x132a5400dfa5685d:0x56f8c8a3dc20d908!8m2!3d43.7698097!4d11.2567434" target="_blank" rel="noopener noreferrer" aria-label="Open address in a new window on Google Maps" data-v-51d047e1=""><p>Piazza Della Signoria, 10<br>
50122 . Firenze . Italy</p>
</a> <ul data-v-51d047e1=""><li data-v-51d047e1="">
            T. <a target="_blank" href="tel:+39 055 0621744" aria-label="Start a phone call in a new window" data-v-51d047e1="">+39 055 0621744</a></li> <li data-v-51d047e1="">
            M. <a target="_blank" href="mailto:gucciosteria.mb@gucci.com" aria-label="Write an email opening email client" data-v-51d047e1="">gucciosteria.mb@gucci.com</a></li></ul></div></div> <span class="footer__vertical-line" data-v-51d047e1=""></span> <div class="footer-section__item footer-section__item--places footer-section__accordion" data-v-51d047e1=""><div class="footer-item__title" data-v-51d047e1="">
        Places
        <img src="/assets/svg/footer-arrow.svg" alt="Accordion expand/close icon" aria-disabled="true" class="accordion__arrow" data-v-51d047e1=""></div> <ul class="footer-item__content accordion__content" data-v-51d047e1=""><li data-v-51d047e1=""><a href="/florence" data-v-51d047e1="">
            Florence – Italy
          </a></li><li data-v-51d047e1=""><a href="/tokyo" data-v-51d047e1="">
            Tokyo – Japan
          </a></li><li data-v-51d047e1=""><a href="/seoul" data-v-51d047e1="">
            Seoul - South Korea
          </a></li></ul></div> <button class="footer-section__item footer-section__item--social" data-v-51d047e1=""><div class="footer-item__title" data-v-51d047e1="">
        Follow us
      </div> <ul class="footer-item__content" data-v-51d047e1=""><li data-v-51d047e1=""><a href="https://www.instagram.com/gucciosteria/" target="_blank" rel="noopener noreferrer" aria-label="Open Instagram page in a new window" data-v-51d047e1="">Instagram</a></li> <li data-v-51d047e1=""><a href="https://www.facebook.com/Gucci-Osteria-da-Massimo-Bottura-587232975104567/" target="_blank" rel="noopener noreferrer" aria-label="Open Facebook page in a new window" data-v-51d047e1="">Facebook</a></li></ul></button> <div class="footer-section__item footer-section__item--lang footer-section__accordion" data-v-51d047e1=""><button class="footer-item__title" data-v-51d047e1="">
        Languages
        <img src="/assets/svg/footer-arrow.svg" alt="Accordion expand/close icon" aria-disabled="true" class="accordion__arrow" data-v-51d047e1=""></button> <ul class="footer-item__content accordion__content" data-v-51d047e1=""><li class="accordion__current" style="pointer-events:auto;" data-v-51d047e1="">
          English
          <img src="/assets/svg/footer-arrow.svg" alt="Accordion expand/close icon" class="accordion__arrow" data-v-51d047e1=""></li> <li data-v-51d047e1=""><div class="accordion__submenu" data-v-51d047e1=""><div data-v-51d047e1=""><a href="/it/florence" data-v-51d047e1="">
                Italian
              </a></div></div></li></ul></div></section> <section class="footer__section footer__section--bottom" data-v-51d047e1=""><span class="footer__horizontal-line" data-v-51d047e1=""></span> <span class="footer__horizontal-line" data-v-51d047e1=""></span> <p class="footer-section__item footer-section__item--credit" data-v-51d047e1="">© Gucci Osteria 2023 . <span>IT02339430486</span></p> <img src="/assets/img/pine-cone.png" alt="" class="footer__pine-cone" data-v-51d047e1=""> <ul class="footer-section__item footer-section__item--privacy" data-v-51d047e1=""><li data-v-51d047e1=""><a href="/en/florence/terms-conditions/" rel="noopener noreferrer" data-v-51d047e1="" class="">
          Terms
        </a></li> <span data-v-51d047e1="">&nbsp;.&nbsp;</span> <li data-v-51d047e1=""><a href="/en/florence/accessibility/" rel="noopener" data-v-51d047e1="" class="">
          Accessibility Statement
        </a></li> <span data-v-51d047e1="">&nbsp;.&nbsp;</span> <li data-v-51d047e1=""><a href="/en/florence/privacy-policy/" rel="noopener noreferrer" data-v-51d047e1="" class="">
          Privacy
        </a></li> <span data-v-51d047e1="">&nbsp;.&nbsp;</span> <li data-v-51d047e1=""><a href="/en/florence/cookies/" rel="noopener" data-v-51d047e1="" class="">
          Cookies
        </a></li></ul></section></footer></div></div> <div class="header-banner" data-v-667cbfce=""><!----></div> <!----> <div><div role="dialog" aria-modal="true" class="header-languages" data-v-45fc2e1e=""><!----></div> <ul id="app-location" data-enter="ChoicesPage" data-items="3" role="dialog" aria-modal="true" class="location" style="display:none;" data-v-1e6af1ee=""><div data-v-1e6af1ee=""><span class="location__bg" data-v-1e6af1ee=""></span></div> <li class="location__item" data-v-1e6af1ee=""><a href="/en/florence" class="location__link nuxt-link-active" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Florence&lt;br&gt;Italy" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee=""><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_florence.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure> <p data-v-1e6af1ee="">Florence<br>Italy</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li><li class="location__item" data-v-1e6af1ee=""><a href="/en/tokyo" class="location__link" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Tokyo&lt;br&gt;Japan" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee=""><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_tokyo.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure> <p data-v-1e6af1ee="">Tokyo<br>Japan</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li><li class="location__item" data-v-1e6af1ee=""><a href="/en/seoul" class="location__link" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Seoul&lt;br&gt;Korea" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee=""><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_seoul.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure> <p data-v-1e6af1ee="">Seoul<br>Korea</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li></ul></div> <div id="app-cart" role="dialog" aria-modal="true" aria-label="Cart" class="cart" style="display:none;" data-v-6b830c06=""><div class="cart__background" data-v-6b830c06=""></div> <div class="cart__content" data-v-6b830c06=""><div class="cart__header" data-v-6b830c06=""><span class="cart__cart" data-v-6b830c06="">CART <span data-v-6b830c06="">(00)</span></span> <div aria-label="Close cart" class="cart__close" data-v-6b830c06=""><button name="Close Cart" class="close" data-v-6b830c06=""><span class="close__line" data-v-6b830c06=""></span> <span class="close__line" data-v-6b830c06=""></span></button></div></div> <div class="cart__body" data-v-6b830c06=""><div class="cart-empty" data-v-1124f840="" data-v-6b830c06=""><div data-v-1124f840="">There are no delicacies and exclusive experiences in your basket.<br></div> <br data-v-1124f840=""> <br data-v-1124f840=""> <a href="/en/florence/shop" aria-current="page" class="nuxt-link-exact-active nuxt-link-active" data-v-1124f840=""><span data-v-1124f840="">Discover it in our e-Shop!</span></a></div> <!----></div> <div class="cart__checkout" data-v-6b830c06=""><div class="cart__checkout-disclaimer" data-v-6b830c06="">
          Shipping fees calculated at check out.
        </div> <div tabindex="0" role="button" class="circular-button" data-v-70a9c3f3="" data-v-6b830c06=""><p data-v-70a9c3f3="">CHECK OUT</p> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-70a9c3f3=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-70a9c3f3=""></path></svg></div></div></div> <!----></div> <!----> <!----> <!----> <div class="vue-portal-target"></div> <span class="app__vertical-line app__vertical-line--left"></span> <span class="app__vertical-line app__vertical-line--right"></span> <div class="cursor-container" data-v-6dd7bbb0=""><div class="cursor" data-v-6dd7bbb0="" style="transform: translateX(-15px) translateY(-15px) translateZ(0px);"><span class="cursor__img" data-v-6dd7bbb0=""></span></div></div> <div class="app__cover" style="pointer-events: none; transform: translate(0%, -100.2%);"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1366 768" preserveAspectRatio="none" aria-hidden="true"><path d="M1366 0 C1366 256 1366 512 1366 768 910.66 768 455.33 768 0 768 0 512 0 256 0 0 0 0 0 0 0 0 683 0 683 0 1366 0 1366 0 1366 0 1366 0 " class="cover__bg" data-original="M0 0L0 0c683 0 683 0 1366 0l0 0v768H0V0z"></path> <path d="M1366,768L1366,768C1040.2,660.1,348.6,657.8,0,768l0,0V0h1366V768z" class="cover__morph-leave"></path> <path d="M0.5,82.1L0.5,82.1c353-103.9,1015-114.8,1366,0l0,0l0,685.9H0.5L0.5,82.1z" class="cover__morph-enter"></path></svg> <!----></div></div></div></div>
  
  

<div style="display: none; visibility: hidden;">



</div>
<div style="display: none; visibility: hidden;"></div><div id="onetrust-consent-sdk" data-nosnippet="true"><div class="onetrust-pc-dark-filter ot-fade-in" style="z-index:2147483645;"></div><div id="onetrust-banner-sdk" class="otCenterRounded default ot-close-btn-link vertical-align-content" tabindex="0"><div class="ot-sdk-container" role="dialog" aria-modal="true" aria-label="Nous utilisons des cookies"><div class="ot-sdk-row"><div id="onetrust-group-container" class="ot-sdk-twelve ot-sdk-columns"><div id="onetrust-policy"><div class="banner-header"><div class="banner_logo"></div></div><h2 id="onetrust-policy-title">Nous utilisons des cookies</h2><div id="onetrust-policy-text">En plus des cookies qui sont strictement nécessaires au fonctionnement de ce site web, GUCCI utilise des cookies et d'autres outils de suivi pour en mesurer et en améliorer les performances. <br>
<br>
Vous pouvez cliquer sur "Autoriser tous les cookies" pour consentir aux utilisations mentionnées ci-dessus, cliquer sur "Paramètres des cookies" pour configurer vos choix, ou cliquer sur "Continuer sans accepter" pour refuser tous les cookies facultatifs. Vous pouvez modifier vos préférences, et en particulier retirer votre consentement, à tout moment, sur notre site web.<br>
<br>
Pour plus d'informations sur ces technologies et leur utilisation sur ce site web, veuillez consulter notre <a class="custom-one-trust-cookie-policy-link" href="https://www.gucciosteria.com/en/florence/cookies/" data-one-trust-cookie-policy-link-fixed="">Politique en matière de cookies</a>.</div></div></div><div id="onetrust-button-group-parent" class="ot-sdk-twelve ot-sdk-columns"><div id="onetrust-button-group"><button id="onetrust-pc-btn-handler" aria-label="PARAMÈTRES DES COOKIES, Ouvre la boîte de dialogue du centre de préférences" class="cookie-setting-link">PARAMÈTRES DES COOKIES</button><div class="banner-actions-container"> <button id="onetrust-accept-btn-handler">ACCEPTER TOUS LES COOKIES</button></div></div></div><!-- Close Button --><div id="onetrust-close-btn-container"><button class="onetrust-close-btn-handler banner-close-button ot-close-link">Continuer sans accepter</button></div><!-- Close Button END--></div></div></div><div id="onetrust-pc-sdk" class="otPcCenter ot-hide ot-fade-in ot-addtl-vendors" lang="fr"><div role="dialog" aria-modal="true" style="height: 100%;" aria-label="Centre de préférences de la confidentialité"><!-- Close Button --><div class="ot-pc-header"><!-- Logo Tag --><div class="ot-pc-logo"><img alt="GUCCI" src="https://cdn.cookielaw.org/logos/72e2ae3c-b320-4c9d-b3cd-ef7c6019f984/751f4e9d-a656-475e-b59f-3d04bda48543/76da5e01-1010-48a8-a4ec-b76d593e9dc4/gucci_logo.png"></div><button id="close-pc-btn-handler" class="ot-close-icon" aria-label="Fermer le centre de préférences" style="background-image: url(&quot;https://cdn.cookielaw.org/logos/static/ot_close.svg&quot;);"></button></div><!-- Close Button --><div id="ot-pc-content" class="ot-pc-scrollbar"><div class="ot-optout-signal ot-hide"><div class="ot-optout-icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path class="ot-floating-button__svg-fill" d="M14.588 0l.445.328c1.807 1.303 3.961 2.533 6.461 3.688 2.015.93 4.576 1.746 7.682 2.446 0 14.178-4.73 24.133-14.19 29.864l-.398.236C4.863 30.87 0 20.837 0 6.462c3.107-.7 5.668-1.516 7.682-2.446 2.709-1.251 5.01-2.59 6.906-4.016zm5.87 13.88a.75.75 0 00-.974.159l-5.475 6.625-3.005-2.997-.077-.067a.75.75 0 00-.983 1.13l4.172 4.16 6.525-7.895.06-.083a.75.75 0 00-.16-.973z" fill="#FFF" fill-rule="evenodd"></path></svg></div><span id="ot-pc-gpc-txt"></span></div><h2 id="ot-pc-title">Centre de préférences de la confidentialité</h2><div id="ot-pc-desc">Lorsque vous consultez un site Web, des données peuvent être stockées dans votre navigateur ou récupérées à partir de celui-ci, généralement sous la forme de cookies. Ces informations peuvent porter sur vous, sur vos préférences ou sur votre appareil et sont principalement utilisées pour s'assurer que le site Web fonctionne correctement. Les informations ne permettent généralement pas de vous identifier directement, mais peuvent vous permettre de bénéficier d'une expérience Web personnalisée. Parce que nous respectons votre droit à la vie privée, nous vous donnons la possibilité de ne pas autoriser certains types de cookies. Cliquez sur les différentes catégories pour obtenir plus de détails sur chacune d'entre elles, et modifier les paramètres par défaut. Toutefois, si vous bloquez certains types de cookies, votre expérience de navigation et les services que nous sommes en mesure de vous offrir peuvent être impactés.<br>
<a class="privacy-notice-link custom-one-trust-cookie-policy-link" href="https://www.gucciosteria.com/en/florence/cookies/" aria-label="Pour en savoir plus sur la protection de votre vie privée" data-one-trust-cookie-policy-link-fixed="">Plus d’informations</a></div><button id="accept-recommended-btn-handler" ot-button-order="0">Tout autoriser</button><section class="ot-sdk-row ot-cat-grp"><h3 id="ot-category-title">Gérer les préférences de consentement</h3><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0001"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0001" aria-labelledby="ot-header-id-C0001 ot-status-id-C0001"></button><!-- Accordion header --><div class="ot-acc-hdr ot-always-active-group"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0001">Cookies strictement nécessaires</h4><div id="ot-status-id-C0001" class="ot-always-active">Toujours actif</div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0001">Ces cookies sont nécessaires au fonctionnement du site Web et ne peuvent pas être désactivés dans nos systèmes. Ils sont généralement établis en tant que réponse à des actions que vous avez effectuées et qui constituent une demande de services, telles que la définition de vos préférences en matière de confidentialité, la connexion ou le remplissage de formulaires. Vous pouvez configurer votre navigateur afin de bloquer ou être informé de l'existence de ces cookies, mais certaines parties du site Web peuvent être affectées. Ces cookies ne stockent aucune information d’identification personnelle.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies strictement nécessaires - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0001">Détails du fournisseur</button></div></div></div><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0002"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0002" aria-labelledby="ot-header-id-C0002"></button><!-- Accordion header --><div class="ot-acc-hdr"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0002">Cookies de performance</h4><div class="ot-tgl"><input type="checkbox" name="ot-group-id-C0002" id="ot-group-id-C0002" class="category-switch-handler" data-optanongroupid="C0002" aria-labelledby="ot-header-id-C0002"> <label class="ot-switch" for="ot-group-id-C0002"><span class="ot-switch-nob"></span> <span class="ot-label-txt">Cookies de performance</span></label> </div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0002">Ces cookies nous permettent de déterminer le nombre de visites et les sources du trafic, afin de mesurer et d’améliorer les performances de notre site Web. Ils nous aident également à identifier les pages les plus / moins visitées et d’évaluer comment les visiteurs naviguent sur le site Web. Toutes les informations collectées par ces cookies sont agrégées et donc anonymisées. Si vous n'acceptez pas ces cookies, nous ne serons pas informé de votre visite sur notre site. Afin d'obtenir des analyses précises tout en vous permettant de faire votre choix concernant l'utilisation des cookies et autres outils de suivi, nous avons mis en place une solution dédiée nous permettant d'enregistrer et de compter vos préférences. Si vous préférez ne pas être suivi, ce système nous aidera à compléter nos analyses et rapports en examinant d'autres utilisateurs similaires à vous. Ces informations ne nous permettent pas de savoir qui vous êtes ou de continuer à suivre votre navigation sur notre site Web.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies de performance - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0002">Détails du fournisseur</button></div></div></div><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0003"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0003" aria-labelledby="ot-header-id-C0003"></button><!-- Accordion header --><div class="ot-acc-hdr"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0003">Cookies de fonctionnalité</h4><div class="ot-tgl"><input type="checkbox" name="ot-group-id-C0003" id="ot-group-id-C0003" class="category-switch-handler" data-optanongroupid="C0003" aria-labelledby="ot-header-id-C0003"> <label class="ot-switch" for="ot-group-id-C0003"><span class="ot-switch-nob"></span> <span class="ot-label-txt">Cookies de fonctionnalité</span></label> </div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0003">Ces cookies permettent d’améliorer et de personnaliser les fonctionnalités du site Web. Ils peuvent être activés par nos équipes, ou par des tiers dont les services sont utilisés sur les pages de notre site Web. Si vous n'acceptez pas ces cookies, une partie ou la totalité de ces services risquent de ne pas fonctionner correctement.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies de fonctionnalité - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0003">Détails du fournisseur</button></div></div></div><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0004"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0004" aria-labelledby="ot-header-id-C0004"></button><!-- Accordion header --><div class="ot-acc-hdr"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0004">Cookies pour une publicité ciblée</h4><div class="ot-tgl"><input type="checkbox" name="ot-group-id-C0004" id="ot-group-id-C0004" class="category-switch-handler" data-optanongroupid="C0004" aria-labelledby="ot-header-id-C0004"> <label class="ot-switch" for="ot-group-id-C0004"><span class="ot-switch-nob"></span> <span class="ot-label-txt">Cookies pour une publicité ciblée</span></label> </div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0004">Ces cookies peuvent être mis en place au sein de notre site Web par nos partenaires publicitaires. Ils peuvent être utilisés par ces sociétés pour établir un profil de vos intérêts et vous proposer des publicités pertinentes sur d'autres sites Web. Ils ne stockent pas directement des données personnelles, mais sont basés sur l'identification unique de votre navigateur et de votre appareil Internet. Si vous n'autorisez pas ces cookies, votre publicité sera moins ciblée.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies pour une publicité ciblée - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0004">Détails du fournisseur</button></div></div></div><!-- Groups sections starts --><!-- Group section ends --><!-- Accordion Group section starts --><!-- Accordion Group section ends --></section></div><section id="ot-pc-lst" class="ot-hide ot-hosts-ui ot-pc-scrollbar"><div id="ot-pc-hdr"><div id="ot-lst-title"><button class="ot-link-btn back-btn-handler" aria-label="Back"><svg id="ot-back-arw" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 444.531 444.531" xml:space="preserve"><title>Back Button</title><g><path fill="#656565" d="M213.13,222.409L351.88,83.653c7.05-7.043,10.567-15.657,10.567-25.841c0-10.183-3.518-18.793-10.567-25.835
                    l-21.409-21.416C323.432,3.521,314.817,0,304.637,0s-18.791,3.521-25.841,10.561L92.649,196.425
                    c-7.044,7.043-10.566,15.656-10.566,25.841s3.521,18.791,10.566,25.837l186.146,185.864c7.05,7.043,15.66,10.564,25.841,10.564
                    s18.795-3.521,25.834-10.564l21.409-21.412c7.05-7.039,10.567-15.604,10.567-25.697c0-10.085-3.518-18.746-10.567-25
```

### Route analysee : /florence/shop/food-and-spirits
```html
<div id="usntA42Toggle" data-nosnippet="" style="display:none;" class="usntA42bottom-right"><button id="usntA42Link"><div id="usntA42Txt">Enable accessibility</div><i style="background-image:url('https://a42cdn.usablenet.com/a42/lib/img/toggleOffL.svg')" id="usntA42Icon"></i></button></div>
    <div id="__nuxt"><div id="__layout"><div class="app"><a href="#main-content" class="skip-to-main-content">Skip to Content</a> <header class="app-header header" data-v-a9854894=""><!----> <div class="header__wrapper" data-v-a9854894=""><div class="header__route" data-v-a9854894=""><span role="button" aria-haspopup="dialog" aria-controls="app-location" aria-label="Select Language or Location" tabindex="0" class="route__container .route__container--location" data-v-a9854894=""><img src="/assets/svg/pin.svg" aria-hidden="true" data-v-a9854894=""> <span data-v-a9854894="">&nbsp;</span> <p data-v-a9854894="">It</p></span> <span role="button" aria-haspopup="dialog" aria-controls="app-cart" aria-label="Toggle Cart" tabindex="0" class="route__container route__container--cart" data-v-a9854894=""><img src="/assets/svg/cart.svg" alt="Open Cart" data-v-a9854894=""> <!----></span></div> <nav class="header__navigator" data-v-a9854894=""><ul mode="out-in" class="navigator__list navigator__list--left" data-v-a9854894=""><li data-index="0" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><div tabindex="0" to="/en/florence/shop/" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 221.106; stroke-dashoffset: 221.106;"></path></svg>

    Shop
  </div> <div class="c-app-header-submenu header-submenu" data-v-05719f0a="" data-v-6ee46f9c=""><div class="header-submenu__content" data-v-05719f0a=""><ul class="header-submenu__list" data-v-05719f0a=""><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/shop/" class="header-submenu-item__link nuxt-link-active" data-v-5fce2a26="">
    View All
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/shop/food-and-spirits/" aria-current="page" class="header-submenu-item__link nuxt-link-exact-active nuxt-link-active" data-v-5fce2a26="">
    Food&amp;Spirits
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/shop/experiences/" class="header-submenu-item__link" data-v-5fce2a26="">
    Experiences
  </a></li></ul></div></div></li><li data-index="1" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/gift-cards/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 340.387; stroke-dashoffset: 340.387;"></path></svg>

    Gift Cards
  </a> <!----></li><li data-index="2" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/menu/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 226.925; stroke-dashoffset: 226.925;"></path></svg>

    Menu
  </a> <!----></li><li data-index="3" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/reservation/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 381.117; stroke-dashoffset: 381.117;"></path></svg>

    Reservation
  </a> <!----></li></ul> <div class="navigator__logo" data-v-a9854894=""><a href="/en/florence/" aria-label="Gucci Osteria da Massimo Bottura - florence" class="nuxt-link-active" data-v-a9854894=""><img src="/assets/svg/logo.svg" aria-label="Gucci Osteria da Massimo Bottura - florence" data-v-a9854894=""></a></div> <ul mode="out-in" class="navigator__list navigator__list--right" data-v-a9854894=""><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/about/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 244.38; stroke-dashoffset: 244.38;"></path></svg>

    About
  </a> <!----></li><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/chef/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 218.197; stroke-dashoffset: 218.197;"></path></svg>

    Chef
  </a> <!----></li><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><div tabindex="0" to="/en/florence/giardino/" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 311.294; stroke-dashoffset: 311.294;"></path></svg>

    Giardino
  </div> <div class="c-app-header-submenu header-submenu" data-v-05719f0a="" data-v-6ee46f9c=""><div class="header-submenu__content" data-v-05719f0a=""><ul class="header-submenu__list" data-v-05719f0a=""><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/" class="header-submenu-item__link" data-v-5fce2a26="">
    About
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/menu/" class="header-submenu-item__link" data-v-5fce2a26="">
    Menu
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/gift-cards/" class="header-submenu-item__link" data-v-5fce2a26="">
    Gift Cards
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/experiences/" class="header-submenu-item__link" data-v-5fce2a26="">
    Experiences
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/contact-giardino/" class="header-submenu-item__link" data-v-5fce2a26="">
    Contact
  </a></li></ul></div></div></li><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/contact/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 293.838; stroke-dashoffset: 293.838;"></path></svg>

    Contact
  </a> <!----></li></ul></nav> <button aria-label="Toggle Mobile Menu" class="header__burger burger" style="pointer-events:auto;" data-v-a9854894=""><span data-v-a9854894=""></span> <span data-v-a9854894=""></span></button> <div role="button" aria-haspopup="dialog" aria-controls="app-cart" aria-label="Toggle Cart" tabindex="0" class="header__lang header__lang--cart" data-v-a9854894=""><img width="15" height="15" src="/assets/svg/cart.svg" alt="Open Cart" data-v-a9854894=""> <!----></div></div></header> <div id="main-content" aria-live="polite" class="view-container" style="backface-visibility: hidden;"><div class="page app-view" data-v-2ac53365=""><section data-enter="ProductList" data-fetch-key="0" class="c-product-list product-list page-section page-section--padding page-section--line in-view" data-v-4eca055f="" data-v-2ac53365=""><ul class="product-list__wrapper" data-v-4eca055f=""><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/the-flora-cookie-collection/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="The Flora Cookie Collection " class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/04/GO-Latta-Tonda-Verde-1080x1440px-2.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/the-flora-cookie-collection/" aria-label="The Flora Cookie Collection " tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">The Flora Cookie Collection </div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">35 €</div></div> <a href="/en/florence/shop/food-and-spirits/the-flora-cookie-collection/" aria-label="The Flora Cookie Collection " data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/mixed-fruit-jellies/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Mixed Fruit Jellies" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/06/GO-Latta-Verde-1080x1440px-2.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/mixed-fruit-jellies/" aria-label="Mixed Fruit Jellies" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Mixed Fruit Jellies</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">37 €</div></div> <a href="/en/florence/shop/food-and-spirits/mixed-fruit-jellies/" aria-label="Mixed Fruit Jellies" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/rose-and-raspberry-chocolates/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Rose and Raspberry Chocolates" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/06/GO-Mothers-day-1080x1920px-4.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/rose-and-raspberry-chocolates/" aria-label="Rose and Raspberry Chocolates" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Rose and Raspberry Chocolates</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">55€</div></div> <a href="/en/florence/shop/food-and-spirits/rose-and-raspberry-chocolates/" aria-label="Rose and Raspberry Chocolates" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/chocolate-cookies/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Chocolate Cookies" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/04/GO-Latta-Tonda-Blu-1080x1440px-2.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/chocolate-cookies/" aria-label="Chocolate Cookies" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Food &amp; Spirits
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Chocolate Cookies</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">35 €</div></div> <a href="/en/florence/shop/food-and-spirits/chocolate-cookies/" aria-label="Chocolate Cookies" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/caramel-cookies/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Caramel Cookies" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/04/GO-Latta-Tonda-Rossa-1080x1440px-2.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/caramel-cookies/" aria-label="Caramel Cookies" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Food &amp; Spirits
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Caramel Cookies</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">35 €</div></div> <a href="/en/florence/shop/food-and-spirits/caramel-cookies/" aria-label="Caramel Cookies" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/blood-orange-jelly/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Blood Orange Jellies" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/04/GO-Latta-Rossa-1080x1440px-2.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/blood-orange-jelly/" aria-label="Blood Orange Jellies" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Blood Orange Jellies</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">35 €</div></div> <a href="/en/florence/shop/food-and-spirits/blood-orange-jelly/" aria-label="Blood Orange Jellies" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/clementine-jelly/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Clementine Jellies" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/04/GO-Latta-Blu-1080x1440px-2.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/clementine-jelly/" aria-label="Clementine Jellies" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Food &amp; Spirits
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Clementine Jellies</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">35 €</div></div> <a href="/en/florence/shop/food-and-spirits/clementine-jelly/" aria-label="Clementine Jellies" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/salted-chocolate-cantucci/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Salted Chocolate Cantucci" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/04/Gucci_Osteria_Florence-Festive_Cookies-Hero.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/salted-chocolate-cantucci/" aria-label="Salted Chocolate Cantucci" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Salted Chocolate Cantucci</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">40€</div></div> <a href="/en/florence/shop/food-and-spirits/salted-chocolate-cantucci/" aria-label="Salted Chocolate Cantucci" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/the-heritage-cookie-selection/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="The Heritage Cookie Selection" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/09/GO-Cookies-New-Logo-1080x1920px-3.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/the-heritage-cookie-selection/" aria-label="The Heritage Cookie Selection" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">The Heritage Cookie Selection</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">35€</div></div> <a href="/en/florence/shop/food-and-spirits/the-heritage-cookie-selection/" aria-label="The Heritage Cookie Selection" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/the-gucci-osteria-gift-box/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="The Gucci Osteria Gift Box" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2026/09/GO-Groupage-1080x1440px.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/the-gucci-osteria-gift-box/" aria-label="The Gucci Osteria Gift Box" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">The Gucci Osteria Gift Box</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">140€</div></div> <a href="/en/florence/shop/food-and-spirits/the-gucci-osteria-gift-box/" aria-label="The Gucci Osteria Gift Box" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/dark-chocolate-and-espresso-vegan-cantucci/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Dark Chocolate and Espresso Vegan Cantucci" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/04/Gucci_Osteria_Florence-Espresso_Vegan_Cantucci-Hero-1.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/dark-chocolate-and-espresso-vegan-cantucci/" aria-label="Dark Chocolate and Espresso Vegan Cantucci" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Dark Chocolate and Espresso Vegan Cantucci</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">40 €</div></div> <a href="/en/florence/shop/food-and-spirits/dark-chocolate-and-espresso-vegan-cantucci/" aria-label="Dark Chocolate and Espresso Vegan Cantucci" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/pumpkin-and-pecan-vegan-cantucci/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Pumpkin and Pecan Vegan Cantucci " class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/04/Gucci_Osteria_Florence-Pumpkin_Vegan_Cantucci-Hero.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/pumpkin-and-pecan-vegan-cantucci/" aria-label="Pumpkin and Pecan Vegan Cantucci " tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Pumpkin and Pecan Vegan Cantucci </div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">45 €</div></div> <a href="/en/florence/shop/food-and-spirits/pumpkin-and-pecan-vegan-cantucci/" aria-label="Pumpkin and Pecan Vegan Cantucci " data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/mixed-jelly-set/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Fruit Jellies Duo" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/05/Gucci_Osteria_Florence-Shop-Mixed_Jelly_Set-1.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/mixed-jelly-set/" aria-label="Fruit Jellies Duo" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Fruit Jellies Duo</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">50 €</div></div> <a href="/en/florence/shop/food-and-spirits/mixed-jelly-set/" aria-label="Fruit Jellies Duo" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/red-praline-set/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Classic Praline Trio " class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/04/Gucci_Osteria-Firenze-Shop-Red_Pralines-Hero-1.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/red-praline-set/" aria-label="Classic Praline Trio " tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Classic Praline Trio </div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">65€</div></div> <a href="/en/florence/shop/food-and-spirits/red-praline-set/" aria-label="Classic Praline Trio " data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/green-praline-set/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Vegan Hazelnut Praline Trio" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/04/Gucci_Osteria-Firenze-Shop-Green_Pralines-Hero-1.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/green-praline-set/" aria-label="Vegan Hazelnut Praline Trio" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Vegan Hazelnut Praline Trio</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">65€</div></div> <a href="/en/florence/shop/food-and-spirits/green-praline-set/" aria-label="Vegan Hazelnut Praline Trio" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/blue-praline-set/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Gianduia Praline Trio " class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/04/Gucci_Osteria-Firenze-Shop-Blue_Pralines-Hero-1.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/blue-praline-set/" aria-label="Gianduia Praline Trio " tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Gianduia Praline Trio </div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">65€</div></div> <a href="/en/florence/shop/food-and-spirits/blue-praline-set/" aria-label="Gianduia Praline Trio " data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/pistachio-spread/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Pistachio Spread" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/03/Gucci_Osteria_Florence-Shop-Pistachio_Spread-Hero.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/pistachio-spread/" aria-label="Pistachio Spread" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Food &amp; Spirits
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Pistachio Spread</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">27€</div></div> <a href="/en/florence/shop/food-and-spirits/pistachio-spread/" aria-label="Pistachio Spread" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/hazelnut-spread/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Hazelnut Spread" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/03/Gucci_Osteria_Florence-Shop-Pistachio_Spread-Hero-1.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/hazelnut-spread/" aria-label="Hazelnut Spread" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Food &amp; Spirits
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Hazelnut Spread</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">25 €</div></div> <a href="/en/florence/shop/food-and-spirits/hazelnut-spread/" aria-label="Hazelnut Spread" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/extra-virgin-olive-oil/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Extra Virgin Olive Oil" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/01/GO-Olio-1080x1350px-4.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/extra-virgin-olive-oil/" aria-label="Extra Virgin Olive Oil" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Extra Virgin Olive Oil</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">60 €</div></div> <a href="/en/florence/shop/food-and-spirits/extra-virgin-olive-oil/" aria-label="Extra Virgin Olive Oil" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/food-and-spirits/ginepro/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Ginepro" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2023/08/Gucci_Osteria_Florence-Ginepro-Hero-e1691077158654.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/food-and-spirits/ginepro/" aria-label="Ginepro" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Ginepro</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">250 €</div></div> <a href="/en/florence/shop/food-and-spirits/ginepro/" aria-label="Ginepro" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li></ul></section><footer data="[object Object]" class="app-footer footer" data-v-51d047e1="" data-v-2ac53365=""><section class="footer__section" data-v-51d047e1=""><div class="footer-section__item footer-section__item--business-info" data-v-51d047e1=""><div class="footer-item__title" data-v-51d047e1="">
        Gucci Osteria
        <span data-v-51d047e1=""><img src="/assets/svg/MichelinStar.svg" alt="Michelin Star" height="15px" data-v-51d047e1=""></span></div> <div class="business-info__container" data-v-51d047e1=""><a href="https://www.google.com/maps/place/Gucci+Osteria+da+Massimo+Bottura/@43.7698097,11.2545547,17z/data=!3m1!4b1!4m5!3m4!1s0x132a5400dfa5685d:0x56f8c8a3dc20d908!8m2!3d43.7698097!4d11.2567434" target="_blank" rel="noopener noreferrer" aria-label="Open address in a new window on Google Maps" data-v-51d047e1=""><p>Piazza Della Signoria, 10<br>
50122 . Firenze . Italy</p>
</a> <ul data-v-51d047e1=""><li data-v-51d047e1="">
            T. <a target="_blank" href="tel:+39 055 0621744" aria-label="Start a phone call in a new window" data-v-51d047e1="">+39 055 0621744</a></li> <li data-v-51d047e1="">
            M. <a target="_blank" href="mailto:gucciosteria.mb@gucci.com" aria-label="Write an email opening email client" data-v-51d047e1="">gucciosteria.mb@gucci.com</a></li></ul></div></div> <span class="footer__vertical-line" data-v-51d047e1=""></span> <div class="footer-section__item footer-section__item--places footer-section__accordion" data-v-51d047e1=""><div class="footer-item__title" data-v-51d047e1="">
        Places
        <img src="/assets/svg/footer-arrow.svg" alt="Accordion expand/close icon" aria-disabled="true" class="accordion__arrow" data-v-51d047e1=""></div> <ul class="footer-item__content accordion__content" data-v-51d047e1=""><li data-v-51d047e1=""><a href="/florence" data-v-51d047e1="">
            Florence – Italy
          </a></li><li data-v-51d047e1=""><a href="/tokyo" data-v-51d047e1="">
            Tokyo – Japan
          </a></li><li data-v-51d047e1=""><a href="/seoul" data-v-51d047e1="">
            Seoul - South Korea
          </a></li></ul></div> <button class="footer-section__item footer-section__item--social" data-v-51d047e1=""><div class="footer-item__title" data-v-51d047e1="">
        Follow us
      </div> <ul class="footer-item__content" data-v-51d047e1=""><li data-v-51d047e1=""><a href="https://www.instagram.com/gucciosteria/" target="_blank" rel="noopener noreferrer" aria-label="Open Instagram page in a new window" data-v-51d047e1="">Instagram</a></li> <li data-v-51d047e1=""><a href="https://www.facebook.com/Gucci-Osteria-da-Massimo-Bottura-587232975104567/" target="_blank" rel="noopener noreferrer" aria-label="Open Facebook page in a new window" data-v-51d047e1="">Facebook</a></li></ul></button> <div class="footer-section__item footer-section__item--lang footer-section__accordion" data-v-51d047e1=""><button class="footer-item__title" data-v-51d047e1="">
        Languages
        <img src="/assets/svg/footer-arrow.svg" alt="Accordion expand/close icon" aria-disabled="true" class="accordion__arrow" data-v-51d047e1=""></button> <ul class="footer-item__content accordion__content" data-v-51d047e1=""><li class="accordion__current" style="pointer-events:auto;" data-v-51d047e1="">
          English
          <img src="/assets/svg/footer-arrow.svg" alt="Accordion expand/close icon" class="accordion__arrow" data-v-51d047e1=""></li> <li data-v-51d047e1=""><div class="accordion__submenu" data-v-51d047e1=""><div data-v-51d047e1=""><a href="/it/florence" data-v-51d047e1="">
                Italian
              </a></div></div></li></ul></div></section> <section class="footer__section footer__section--bottom" data-v-51d047e1=""><span class="footer__horizontal-line" data-v-51d047e1=""></span> <span class="footer__horizontal-line" data-v-51d047e1=""></span> <p class="footer-section__item footer-section__item--credit" data-v-51d047e1="">© Gucci Osteria 2023 . <span>IT02339430486</span></p> <img src="/assets/img/pine-cone.png" alt="" class="footer__pine-cone" data-v-51d047e1=""> <ul class="footer-section__item footer-section__item--privacy" data-v-51d047e1=""><li data-v-51d047e1=""><a href="/en/florence/terms-conditions/" rel="noopener noreferrer" data-v-51d047e1="" class="">
          Terms
        </a></li> <span data-v-51d047e1="">&nbsp;.&nbsp;</span> <li data-v-51d047e1=""><a href="/en/florence/accessibility/" rel="noopener" data-v-51d047e1="" class="">
          Accessibility Statement
        </a></li> <span data-v-51d047e1="">&nbsp;.&nbsp;</span> <li data-v-51d047e1=""><a href="/en/florence/privacy-policy/" rel="noopener noreferrer" data-v-51d047e1="" class="">
          Privacy
        </a></li> <span data-v-51d047e1="">&nbsp;.&nbsp;</span> <li data-v-51d047e1=""><a href="/en/florence/cookies/" rel="noopener" data-v-51d047e1="" class="">
          Cookies
        </a></li></ul></section></footer></div></div> <div class="header-banner" data-v-667cbfce=""><!----></div> <!----> <div><div role="dialog" aria-modal="true" class="header-languages" data-v-45fc2e1e=""><!----></div> <ul id="app-location" data-enter="ChoicesPage" data-items="3" role="dialog" aria-modal="true" class="location" style="display:none;" data-v-1e6af1ee=""><div data-v-1e6af1ee=""><span class="location__bg" data-v-1e6af1ee=""></span></div> <li class="location__item" data-v-1e6af1ee=""><a href="/en/florence" class="location__link nuxt-link-active" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Florence&lt;br&gt;Italy" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee=""><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_florence.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure> <p data-v-1e6af1ee="">Florence<br>Italy</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li><li class="location__item" data-v-1e6af1ee=""><a href="/en/tokyo" class="location__link" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Tokyo&lt;br&gt;Japan" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee=""><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_tokyo.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure> <p data-v-1e6af1ee="">Tokyo<br>Japan</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li><li class="location__item" data-v-1e6af1ee=""><a href="/en/seoul" class="location__link" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Seoul&lt;br&gt;Korea" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee=""><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_seoul.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure> <p data-v-1e6af1ee="">Seoul<br>Korea</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li></ul></div> <div id="app-cart" role="dialog" aria-modal="true" aria-label="Cart" class="cart" style="display:none;" data-v-6b830c06=""><div class="cart__background" data-v-6b830c06=""></div> <div class="cart__content" data-v-6b830c06=""><div class="cart__header" data-v-6b830c06=""><span class="cart__cart" data-v-6b830c06="">CART <span data-v-6b830c06="">(00)</span></span> <div aria-label="Close cart" class="cart__close" data-v-6b830c06=""><button name="Close Cart" class="close" data-v-6b830c06=""><span class="close__line" data-v-6b830c06=""></span> <span class="close__line" data-v-6b830c06=""></span></button></div></div> <div class="cart__body" data-v-6b830c06=""><div class="cart-empty" data-v-1124f840="" data-v-6b830c06=""><div data-v-1124f840="">There are no delicacies and exclusive experiences in your basket.<br></div> <br data-v-1124f840=""> <br data-v-1124f840=""> <a href="/en/florence/shop" class="nuxt-link-active" data-v-1124f840=""><span data-v-1124f840="">Discover it in our e-Shop!</span></a></div> <!----></div> <div class="cart__checkout" data-v-6b830c06=""><div class="cart__checkout-disclaimer" data-v-6b830c06="">
          Shipping fees calculated at check out.
        </div> <div tabindex="0" role="button" class="circular-button" data-v-70a9c3f3="" data-v-6b830c06=""><p data-v-70a9c3f3="">CHECK OUT</p> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-70a9c3f3=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-70a9c3f3=""></path></svg></div></div></div> <!----></div> <!----> <!----> <!----> <div class="vue-portal-target"></div> <span class="app__vertical-line app__vertical-line--left"></span> <span class="app__vertical-line app__vertical-line--right"></span> <div class="cursor-container" data-v-6dd7bbb0=""><div class="cursor" data-v-6dd7bbb0="" style="transform: translateX(-15px) translateY(-15px) translateZ(0px);"><span class="cursor__img" data-v-6dd7bbb0=""></span></div></div> <div class="app__cover" style="pointer-events: none; transform: translate(0%, -100.2%);"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1366 768" preserveAspectRatio="none" aria-hidden="true"><path d="M1366 0 C1366 256 1366 512 1366 768 910.66 768 455.33 768 0 768 0 512 0 256 0 0 0 0 0 0 0 0 683 0 683 0 1366 0 1366 0 1366 0 1366 0 " class="cover__bg" data-original="M0 0L0 0c683 0 683 0 1366 0l0 0v768H0V0z"></path> <path d="M1366,768L1366,768C1040.2,660.1,348.6,657.8,0,768l0,0V0h1366V768z" class="cover__morph-leave"></path> <path d="M0.5,82.1L0.5,82.1c353-103.9,1015-114.8,1366,0l0,0l0,685.9H0.5L0.5,82.1z" class="cover__morph-enter"></path></svg> <!----></div></div></div></div>
  
  

<div style="display: none; visibility: hidden;">



</div>
<div style="display: none; visibility: hidden;"></div><div id="onetrust-consent-sdk" data-nosnippet="true"><div class="onetrust-pc-dark-filter ot-fade-in" style="z-index:2147483645;"></div><div id="onetrust-banner-sdk" class="otCenterRounded default ot-close-btn-link vertical-align-content" tabindex="0"><div class="ot-sdk-container" role="dialog" aria-modal="true" aria-label="Nous utilisons des cookies"><div class="ot-sdk-row"><div id="onetrust-group-container" class="ot-sdk-twelve ot-sdk-columns"><div id="onetrust-policy"><div class="banner-header"><div class="banner_logo"></div></div><h2 id="onetrust-policy-title">Nous utilisons des cookies</h2><div id="onetrust-policy-text">En plus des cookies qui sont strictement nécessaires au fonctionnement de ce site web, GUCCI utilise des cookies et d'autres outils de suivi pour en mesurer et en améliorer les performances. <br>
<br>
Vous pouvez cliquer sur "Autoriser tous les cookies" pour consentir aux utilisations mentionnées ci-dessus, cliquer sur "Paramètres des cookies" pour configurer vos choix, ou cliquer sur "Continuer sans accepter" pour refuser tous les cookies facultatifs. Vous pouvez modifier vos préférences, et en particulier retirer votre consentement, à tout moment, sur notre site web.<br>
<br>
Pour plus d'informations sur ces technologies et leur utilisation sur ce site web, veuillez consulter notre <a class="custom-one-trust-cookie-policy-link" href="https://www.gucciosteria.com/en/florence/cookies/" data-one-trust-cookie-policy-link-fixed="">Politique en matière de cookies</a>.</div></div></div><div id="onetrust-button-group-parent" class="ot-sdk-twelve ot-sdk-columns"><div id="onetrust-button-group"><button id="onetrust-pc-btn-handler" aria-label="PARAMÈTRES DES COOKIES, Ouvre la boîte de dialogue du centre de préférences" class="cookie-setting-link">PARAMÈTRES DES COOKIES</button><div class="banner-actions-container"> <button id="onetrust-accept-btn-handler">ACCEPTER TOUS LES COOKIES</button></div></div></div><!-- Close Button --><div id="onetrust-close-btn-container"><button class="onetrust-close-btn-handler banner-close-button ot-close-link">Continuer sans accepter</button></div><!-- Close Button END--></div></div></div><div id="onetrust-pc-sdk" class="otPcCenter ot-hide ot-fade-in ot-addtl-vendors" lang="fr"><div role="dialog" aria-modal="true" style="height: 100%;" aria-label="Centre de préférences de la confidentialité"><!-- Close Button --><div class="ot-pc-header"><!-- Logo Tag --><div class="ot-pc-logo"><img alt="GUCCI" src="https://cdn.cookielaw.org/logos/72e2ae3c-b320-4c9d-b3cd-ef7c6019f984/751f4e9d-a656-475e-b59f-3d04bda48543/76da5e01-1010-48a8-a4ec-b76d593e9dc4/gucci_logo.png"></div><button id="close-pc-btn-handler" class="ot-close-icon" aria-label="Fermer le centre de préférences" style="background-image: url(&quot;https://cdn.cookielaw.org/logos/static/ot_close.svg&quot;);"></button></div><!-- Close Button --><div id="ot-pc-content" class="ot-pc-scrollbar"><div class="ot-optout-signal ot-hide"><div class="ot-optout-icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path class="ot-floating-button__svg-fill" d="M14.588 0l.445.328c1.807 1.303 3.961 2.533 6.461 3.688 2.015.93 4.576 1.746 7.682 2.446 0 14.178-4.73 24.133-14.19 29.864l-.398.236C4.863 30.87 0 20.837 0 6.462c3.107-.7 5.668-1.516 7.682-2.446 2.709-1.251 5.01-2.59 6.906-4.016zm5.87 13.88a.75.75 0 00-.974.159l-5.475 6.625-3.005-2.997-.077-.067a.75.75 0 00-.983 1.13l4.172 4.16 6.525-7.895.06-.083a.75.75 0 00-.16-.973z" fill="#FFF" fill-rule="evenodd"></path></svg></div><span id="ot-pc-gpc-txt"></span></div><h2 id="ot-pc-title">Centre de préférences de la confidentialité</h2><div id="ot-pc-desc">Lorsque vous consultez un site Web, des données peuvent être stockées dans votre navigateur ou récupérées à partir de celui-ci, généralement sous la forme de cookies. Ces informations peuvent porter sur vous, sur vos préférences ou sur votre appareil et sont principalement utilisées pour s'assurer que le site Web fonctionne correctement. Les informations ne permettent généralement pas de vous identifier directement, mais peuvent vous permettre de bénéficier d'une expérience Web personnalisée. Parce que nous respectons votre droit à la vie privée, nous vous donnons la possibilité de ne pas autoriser certains types de cookies. Cliquez sur les différentes catégories pour obtenir plus de détails sur chacune d'entre elles, et modifier les paramètres par défaut. Toutefois, si vous bloquez certains types de cookies, votre expérience de navigation et les services que nous sommes en mesure de vous offrir peuvent être impactés.<br>
<a class="privacy-notice-link custom-one-trust-cookie-policy-link" href="https://www.gucciosteria.com/en/florence/cookies/" aria-label="Pour en savoir plus sur la protection de votre vie privée" data-one-trust-cookie-policy-link-fixed="">Plus d’informations</a></div><button id="accept-recommended-btn-handler" ot-button-order="0">Tout autoriser</button><section class="ot-sdk-row ot-cat-grp"><h3 id="ot-category-title">Gérer les préférences de consentement</h3><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0001"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0001" aria-labelledby="ot-header-id-C0001 ot-status-id-C0001"></button><!-- Accordion header --><div class="ot-acc-hdr ot-always-active-group"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0001">Cookies strictement nécessaires</h4><div id="ot-status-id-C0001" class="ot-always-active">Toujours actif</div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0001">Ces cookies sont nécessaires au fonctionnement du site Web et ne peuvent pas être désactivés dans nos systèmes. Ils sont généralement établis en tant que réponse à des actions que vous avez effectuées et qui constituent une demande de services, telles que la définition de vos préférences en matière de confidentialité, la connexion ou le remplissage de formulaires. Vous pouvez configurer votre navigateur afin de bloquer ou être informé de l'existence de ces cookies, mais certaines parties du site Web peuvent être affectées. Ces cookies ne stockent aucune information d’identification personnelle.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies strictement nécessaires - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0001">Détails du fournisseur</button></div></div></div><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0002"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0002" aria-labelledby="ot-header-id-C0002"></button><!-- Accordion header --><div class="ot-acc-hdr"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0002">Cookies de performance</h4><div class="ot-tgl"><input type="checkbox" name="ot-group-id-C0002" id="ot-group-id-C0002" class="category-switch-handler" data-optanongroupid="C0002" aria-labelledby="ot-header-id-C0002"> <label class="ot-switch" for="ot-group-id-C0002"><span class="ot-switch-nob"></span> <span class="ot-label-txt">Cookies de performance</span></label> </div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0002">Ces cookies nous permettent de déterminer le nombre de visites et les sources du trafic, afin de mesurer et d’améliorer les performances de notre site Web. Ils nous aident également à identifier les pages les plus / moins visitées et d’évaluer comment les visiteurs naviguent sur le site Web. Toutes les informations collectées par ces cookies sont agrégées et donc anonymisées. Si vous n'acceptez pas ces cookies, nous ne serons pas informé de votre visite sur notre site. Afin d'obtenir des analyses précises tout en vous permettant de faire votre choix concernant l'utilisation des cookies et autres outils de suivi, nous avons mis en place une solution dédiée nous permettant d'enregistrer et de compter vos préférences. Si vous préférez ne pas être suivi, ce système nous aidera à compléter nos analyses et rapports en examinant d'autres utilisateurs similaires à vous. Ces informations ne nous permettent pas de savoir qui vous êtes ou de continuer à suivre votre navigation sur notre site Web.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies de performance - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0002">Détails du fournisseur</button></div></div></div><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0003"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0003" aria-labelledby="ot-header-id-C0003"></button><!-- Accordion header --><div class="ot-acc-hdr"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0003">Cookies de fonctionnalité</h4><div class="ot-tgl"><input type="checkbox" name="ot-group-id-C0003" id="ot-group-id-C0003" class="category-switch-handler" data-optanongroupid="C0003" aria-labelledby="ot-header-id-C0003"> <label class="ot-switch" for="ot-group-id-C0003"><span class="ot-switch-nob"></span> <span class="ot-label-txt">Cookies de fonctionnalité</span></label> </div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0003">Ces cookies permettent d’améliorer et de personnaliser les fonctionnalités du site Web. Ils peuvent être activés par nos équipes, ou par des tiers dont les services sont utilisés sur les pages de notre site Web. Si vous n'acceptez pas ces cookies, une partie ou la totalité de ces services risquent de ne pas fonctionner correctement.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies de fonctionnalité - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0003">Détails du fournisseur</button></div></div></div><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0004"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0004" aria-labelledby="ot-header-id-C0004"></button><!-- Accordion header --><div class="ot-acc-hdr"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0004">Cookies pour une publicité ciblée</h4><div class="ot-tgl"><input type="checkbox" name="ot-group-id-C0004" id="ot-group-id-C0004" class="category-switch-handler" data-optanongroupid="C0004" aria-labelledby="ot-header-id-C0004"> <label class="ot-switch" for="ot-group-id-C0004"><span class="ot-switch-nob"></span> <span class="ot-label-txt">Cookies pour une publicité ciblée</span></label> </div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0004">Ces cookies peuvent être mis en place au sein de notre site Web par nos partenaires publicitaires. Ils peuvent être utilisés par ces sociétés pour établir un profil de vos intérêts et vous proposer des publicités pertinentes sur d'autres sites Web. Ils ne stockent pas directement des données personnelles, mais sont basés sur l'identification unique de votre navigateur et de votre appareil Internet. Si vous n'autorisez pas ces cookies, votre publicité sera moins ciblée.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies pour une publicité ciblée - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0004">Détails du fournisseur</button></div></div></div><!-- Groups sections starts --><!-- Group section ends --><!-- Accordion Group section starts --><!-- Accordion Group section ends --></section></div><section id="ot-pc-lst" class="ot-hide ot-hosts-ui ot-pc-scrollbar"><div id="ot-pc-hdr"><div id="ot-lst-title"><button class="ot-link-btn back-btn-handler" aria-label="Back"><svg id="ot-back-arw" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 444.531 444.531" xml:space="preserve"><title>Back Button</title><g><path fill="#656565" d="M213.13,222.409L351.88,83.653c7.05-7.043,10.567-15.657,10.567-25.841c0-10.183-3.518-18.793-10.567-25.835
                    l-21.409-21.416C323.432,3.521,314.817,0,304.637,0s-18.791,3.521-25.841,10.561L92.649,196.425
                    c-7.044,7.043-10.566,15.656-10.566,25.841s3.521,18.791,10.566,25.837l186.146,185.864c7.05,7.043,15.66,10.564,25.841,10.564
                    s18.795-3.521,25.834-10.564l21.409-21.412c7.05-7.039,10.567-15.604,10.567-25.697c0-10.085-3.518-18.746-10.567-25.978
                    L
```

### Route analysee : /florence/shop/experiences
```html
<div id="usntA42Toggle" data-nosnippet="" style="display:none;" class="usntA42bottom-right"><button id="usntA42Link"><div id="usntA42Txt">Enable accessibility</div><i style="background-image:url('https://a42cdn.usablenet.com/a42/lib/img/toggleOffL.svg')" id="usntA42Icon"></i></button></div>
    <div id="__nuxt"><div id="__layout"><div class="app"><a href="#main-content" class="skip-to-main-content">Skip to Content</a> <header class="app-header header" data-v-a9854894=""><!----> <div class="header__wrapper" data-v-a9854894=""><div class="header__route" data-v-a9854894=""><span role="button" aria-haspopup="dialog" aria-controls="app-location" aria-label="Select Language or Location" tabindex="0" class="route__container .route__container--location" data-v-a9854894=""><img src="/assets/svg/pin.svg" aria-hidden="true" data-v-a9854894=""> <span data-v-a9854894="">&nbsp;</span> <p data-v-a9854894="">It</p></span> <span role="button" aria-haspopup="dialog" aria-controls="app-cart" aria-label="Toggle Cart" tabindex="0" class="route__container route__container--cart" data-v-a9854894=""><img src="/assets/svg/cart.svg" alt="Open Cart" data-v-a9854894=""> <!----></span></div> <nav class="header__navigator" data-v-a9854894=""><ul mode="out-in" class="navigator__list navigator__list--left" data-v-a9854894=""><li data-index="0" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><div tabindex="0" to="/en/florence/shop/" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 221.106; stroke-dashoffset: 221.106;"></path></svg>

    Shop
  </div> <div class="c-app-header-submenu header-submenu" data-v-05719f0a="" data-v-6ee46f9c=""><div class="header-submenu__content" data-v-05719f0a=""><ul class="header-submenu__list" data-v-05719f0a=""><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/shop/" class="header-submenu-item__link nuxt-link-active" data-v-5fce2a26="">
    View All
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/shop/food-and-spirits/" class="header-submenu-item__link" data-v-5fce2a26="">
    Food&amp;Spirits
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/shop/experiences/" aria-current="page" class="header-submenu-item__link nuxt-link-exact-active nuxt-link-active" data-v-5fce2a26="">
    Experiences
  </a></li></ul></div></div></li><li data-index="1" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/gift-cards/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 340.387; stroke-dashoffset: 340.387;"></path></svg>

    Gift Cards
  </a> <!----></li><li data-index="2" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/menu/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 226.925; stroke-dashoffset: 226.925;"></path></svg>

    Menu
  </a> <!----></li><li data-index="3" class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/reservation/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 381.117; stroke-dashoffset: 381.117;"></path></svg>

    Reservation
  </a> <!----></li></ul> <div class="navigator__logo" data-v-a9854894=""><a href="/en/florence/" aria-label="Gucci Osteria da Massimo Bottura - florence" class="nuxt-link-active" data-v-a9854894=""><img src="/assets/svg/logo.svg" aria-label="Gucci Osteria da Massimo Bottura - florence" data-v-a9854894=""></a></div> <ul mode="out-in" class="navigator__list navigator__list--right" data-v-a9854894=""><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/about/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 244.38; stroke-dashoffset: 244.38;"></path></svg>

    About
  </a> <!----></li><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/chef/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 218.197; stroke-dashoffset: 218.197;"></path></svg>

    Chef
  </a> <!----></li><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><div tabindex="0" to="/en/florence/giardino/" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 311.294; stroke-dashoffset: 311.294;"></path></svg>

    Giardino
  </div> <div class="c-app-header-submenu header-submenu" data-v-05719f0a="" data-v-6ee46f9c=""><div class="header-submenu__content" data-v-05719f0a=""><ul class="header-submenu__list" data-v-05719f0a=""><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/" class="header-submenu-item__link" data-v-5fce2a26="">
    About
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/menu/" class="header-submenu-item__link" data-v-5fce2a26="">
    Menu
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/gift-cards/" class="header-submenu-item__link" data-v-5fce2a26="">
    Gift Cards
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/experiences/" class="header-submenu-item__link" data-v-5fce2a26="">
    Experiences
  </a></li><li class="header-submenu-item" data-v-5fce2a26="" data-v-05719f0a=""><a href="/en/florence/giardino/contact-giardino/" class="header-submenu-item__link" data-v-5fce2a26="">
    Contact
  </a></li></ul></div></div></li><li class="navigator-item navigator__item" data-v-6ee46f9c="" data-v-a9854894="" style=""><a href="/en/florence/contact/" tabindex="0" class="navigator-item__link" data-v-6ee46f9c=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-6ee46f9c=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-6ee46f9c="" style="stroke-dasharray: 293.838; stroke-dashoffset: 293.838;"></path></svg>

    Contact
  </a> <!----></li></ul></nav> <button aria-label="Toggle Mobile Menu" class="header__burger burger" style="pointer-events:auto;" data-v-a9854894=""><span data-v-a9854894=""></span> <span data-v-a9854894=""></span></button> <div role="button" aria-haspopup="dialog" aria-controls="app-cart" aria-label="Toggle Cart" tabindex="0" class="header__lang header__lang--cart" data-v-a9854894=""><img width="15" height="15" src="/assets/svg/cart.svg" alt="Open Cart" data-v-a9854894=""> <!----></div></div></header> <div id="main-content" aria-live="polite" class="view-container" style="backface-visibility: hidden;"><div class="page app-view" data-v-2ac53365=""><section data-enter="ProductList" data-fetch-key="0" class="c-product-list product-list page-section page-section--padding page-section--line in-view" data-v-4eca055f="" data-v-2ac53365=""><ul class="product-list__wrapper" data-v-4eca055f=""><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/experiences/new-years-eve-dinner/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="New Year's Eve Dinner" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/12/PIO9379_chef_taka_DEVLOPED_HIGH_IG_1080x1350.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/experiences/new-years-eve-dinner/" aria-label="New Year's Eve Dinner" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">New Year's Eve Dinner</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-disabled="true" data-v-5daee1ea=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-5daee1ea=""></path></svg> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">Sold Out</div></div> <a href="/en/florence/shop/experiences/new-years-eve-dinner/" aria-label="New Year's Eve Dinner" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/experiences/echoes-of-heritage/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Echoes of Heritage" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/11/Maksut-Aşkar_1-scaled.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/experiences/echoes-of-heritage/" aria-label="Echoes of Heritage" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Echoes of Heritage</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-disabled="true" data-v-5daee1ea=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-5daee1ea=""></path></svg> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">Sold Out</div></div> <a href="/en/florence/shop/experiences/echoes-of-heritage/" aria-label="Echoes of Heritage" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/experiences/tradition-reinvented-heritage-poured/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Tradition Reinvented, Heritage Poured" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/11/Hero_Image-Trippa_Experience.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/experiences/tradition-reinvented-heritage-poured/" aria-label="Tradition Reinvented, Heritage Poured" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">Tradition Reinvented, Heritage Poured</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><!----> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea=""> 350 €</div></div> <a href="/en/florence/shop/experiences/tradition-reinvented-heritage-poured/" aria-label="Tradition Reinvented, Heritage Poured" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/giardino/experiences/from-bogota-to-florence/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="From Bogotá to Florence" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2025/02/hero-scaled.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/giardino/experiences/from-bogota-to-florence/" aria-label="From Bogotá to Florence" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">From Bogotá to Florence</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-disabled="true" data-v-5daee1ea=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-5daee1ea=""></path></svg> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">Sold Out</div></div> <a href="/en/florence/giardino/experiences/from-bogota-to-florence/" aria-label="From Bogotá to Florence" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/experiences/from-dubai-to-florence/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="From Dubai to Florence" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2024/12/Gucci_Osteria_Florence-Website-Experience-From_Dubai_to_Florence-Hero.jpg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/experiences/from-dubai-to-florence/" aria-label="From Dubai to Florence" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">From Dubai to Florence</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-disabled="true" data-v-5daee1ea=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-5daee1ea=""></path></svg> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">Sold Out</div></div> <a href="/en/florence/shop/experiences/from-dubai-to-florence/" aria-label="From Dubai to Florence" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li><li class="product-list__item" data-v-4eca055f=""><article class="app-wall-block wall-block product-list__item-content wall-block--has-price" data-v-5daee1ea="" data-v-4eca055f=""><a href="/en/florence/shop/experiences/a-journey-from-north-to-south/" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="A Journey from North to South" class="app-picture picture wall-block__picture wall-block__picture--upper_arch_tall" data-v-6b511077="" data-v-5daee1ea=""><picture class="picture__container" data-v-6b511077=""> <img src="https://backend.gucciosteria.com/wp-content/uploads/2024/03/Gucci_Osteria_Florence-Website-Culinary_Carousel_Calendar-Gaja-Hero-2.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure></a> <a href="/en/florence/shop/experiences/a-journey-from-north-to-south/" aria-label="A Journey from North to South" tabindex="-1" aria-disabled="true" data-v-5daee1ea="" class=""><div data-animation="fadeFromRight" class="wall-block__eyelet" data-v-5daee1ea="">
      Gucci Osteria Florence
    </div> <div data-animation="fadeFromRight" class="wall-block__title" data-v-5daee1ea="">A Journey from North to South</div></a> <!----> <div data-animation="translate" class="wall-block__paragraph-container" data-v-5daee1ea=""><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-disabled="true" data-v-5daee1ea=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-5daee1ea=""></path></svg> <div class="app-paragraph paragraph wall-block__paragraph" data-v-053249c6="" data-v-5daee1ea="">Sold Out</div></div> <a href="/en/florence/shop/experiences/a-journey-from-north-to-south/" aria-label="A Journey from North to South" data-v-5daee1ea="" class=""><div data-animation="translate" class="wall-block__button" data-v-5daee1ea=""><span data-v-5daee1ea="">DISCOVER</span> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 119.9 51.4" data-animation="arrow" aria-hidden="true" data-v-5daee1ea=""><g data-v-5daee1ea=""><path d="M94.2,51.4c0-14.2,11.5-25.7,25.7-25.7l0,0c-14.2,0-25.7-11.5-25.7-25.7l0,0" data-v-5daee1ea=""></path> <line x1="119.9" y1="25.7" x2="-0.1" y2="25.7" data-v-5daee1ea=""></line></g></svg></div></a></article> <div class="app-line-separator line-separator product-list__item-separator" data-v-72a5eb7c="" data-v-4eca055f=""><span data-animation="line" data-v-72a5eb7c=""></span> <span data-animation="line" data-v-72a5eb7c=""></span></div></li></ul></section><footer data="[object Object]" class="app-footer footer" data-v-51d047e1="" data-v-2ac53365=""><section class="footer__section" data-v-51d047e1=""><div class="footer-section__item footer-section__item--business-info" data-v-51d047e1=""><div class="footer-item__title" data-v-51d047e1="">
        Gucci Osteria
        <span data-v-51d047e1=""><img src="/assets/svg/MichelinStar.svg" alt="Michelin Star" height="15px" data-v-51d047e1=""></span></div> <div class="business-info__container" data-v-51d047e1=""><a href="https://www.google.com/maps/place/Gucci+Osteria+da+Massimo+Bottura/@43.7698097,11.2545547,17z/data=!3m1!4b1!4m5!3m4!1s0x132a5400dfa5685d:0x56f8c8a3dc20d908!8m2!3d43.7698097!4d11.2567434" target="_blank" rel="noopener noreferrer" aria-label="Open address in a new window on Google Maps" data-v-51d047e1=""><p>Piazza Della Signoria, 10<br>
50122 . Firenze . Italy</p>
</a> <ul data-v-51d047e1=""><li data-v-51d047e1="">
            T. <a target="_blank" href="tel:+39 055 0621744" aria-label="Start a phone call in a new window" data-v-51d047e1="">+39 055 0621744</a></li> <li data-v-51d047e1="">
            M. <a target="_blank" href="mailto:gucciosteria.mb@gucci.com" aria-label="Write an email opening email client" data-v-51d047e1="">gucciosteria.mb@gucci.com</a></li></ul></div></div> <span class="footer__vertical-line" data-v-51d047e1=""></span> <div class="footer-section__item footer-section__item--places footer-section__accordion" data-v-51d047e1=""><div class="footer-item__title" data-v-51d047e1="">
        Places
        <img src="/assets/svg/footer-arrow.svg" alt="Accordion expand/close icon" aria-disabled="true" class="accordion__arrow" data-v-51d047e1=""></div> <ul class="footer-item__content accordion__content" data-v-51d047e1=""><li data-v-51d047e1=""><a href="/florence" data-v-51d047e1="">
            Florence – Italy
          </a></li><li data-v-51d047e1=""><a href="/tokyo" data-v-51d047e1="">
            Tokyo – Japan
          </a></li><li data-v-51d047e1=""><a href="/seoul" data-v-51d047e1="">
            Seoul - South Korea
          </a></li></ul></div> <button class="footer-section__item footer-section__item--social" data-v-51d047e1=""><div class="footer-item__title" data-v-51d047e1="">
        Follow us
      </div> <ul class="footer-item__content" data-v-51d047e1=""><li data-v-51d047e1=""><a href="https://www.instagram.com/gucciosteria/" target="_blank" rel="noopener noreferrer" aria-label="Open Instagram page in a new window" data-v-51d047e1="">Instagram</a></li> <li data-v-51d047e1=""><a href="https://www.facebook.com/Gucci-Osteria-da-Massimo-Bottura-587232975104567/" target="_blank" rel="noopener noreferrer" aria-label="Open Facebook page in a new window" data-v-51d047e1="">Facebook</a></li></ul></button> <div class="footer-section__item footer-section__item--lang footer-section__accordion" data-v-51d047e1=""><button class="footer-item__title" data-v-51d047e1="">
        Languages
        <img src="/assets/svg/footer-arrow.svg" alt="Accordion expand/close icon" aria-disabled="true" class="accordion__arrow" data-v-51d047e1=""></button> <ul class="footer-item__content accordion__content" data-v-51d047e1=""><li class="accordion__current" style="pointer-events:auto;" data-v-51d047e1="">
          English
          <img src="/assets/svg/footer-arrow.svg" alt="Accordion expand/close icon" class="accordion__arrow" data-v-51d047e1=""></li> <li data-v-51d047e1=""><div class="accordion__submenu" data-v-51d047e1=""><div data-v-51d047e1=""><a href="/it/florence" data-v-51d047e1="">
                Italian
              </a></div></div></li></ul></div></section> <section class="footer__section footer__section--bottom" data-v-51d047e1=""><span class="footer__horizontal-line" data-v-51d047e1=""></span> <span class="footer__horizontal-line" data-v-51d047e1=""></span> <p class="footer-section__item footer-section__item--credit" data-v-51d047e1="">© Gucci Osteria 2023 . <span>IT02339430486</span></p> <img src="/assets/img/pine-cone.png" alt="" class="footer__pine-cone" data-v-51d047e1=""> <ul class="footer-section__item footer-section__item--privacy" data-v-51d047e1=""><li data-v-51d047e1=""><a href="/en/florence/terms-conditions/" rel="noopener noreferrer" data-v-51d047e1="" class="">
          Terms
        </a></li> <span data-v-51d047e1="">&nbsp;.&nbsp;</span> <li data-v-51d047e1=""><a href="/en/florence/accessibility/" rel="noopener" data-v-51d047e1="" class="">
          Accessibility Statement
        </a></li> <span data-v-51d047e1="">&nbsp;.&nbsp;</span> <li data-v-51d047e1=""><a href="/en/florence/privacy-policy/" rel="noopener noreferrer" data-v-51d047e1="" class="">
          Privacy
        </a></li> <span data-v-51d047e1="">&nbsp;.&nbsp;</span> <li data-v-51d047e1=""><a href="/en/florence/cookies/" rel="noopener" data-v-51d047e1="" class="">
          Cookies
        </a></li></ul></section></footer></div></div> <div class="header-banner" data-v-667cbfce=""><!----></div> <!----> <div><div role="dialog" aria-modal="true" class="header-languages" data-v-45fc2e1e=""><!----></div> <ul id="app-location" data-enter="ChoicesPage" data-items="3" role="dialog" aria-modal="true" class="location" style="display:none;" data-v-1e6af1ee=""><div data-v-1e6af1ee=""><span class="location__bg" data-v-1e6af1ee=""></span></div> <li class="location__item" data-v-1e6af1ee=""><a href="/en/florence" class="location__link nuxt-link-active" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Florence&lt;br&gt;Italy" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee=""><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_florence.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure> <p data-v-1e6af1ee="">Florence<br>Italy</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li><li class="location__item" data-v-1e6af1ee=""><a href="/en/tokyo" class="location__link" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Tokyo&lt;br&gt;Japan" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee=""><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_tokyo.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure> <p data-v-1e6af1ee="">Tokyo<br>Japan</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li><li class="location__item" data-v-1e6af1ee=""><a href="/en/seoul" class="location__link" data-v-1e6af1ee=""><figure data-shape="upper_arch_tall" data-animation="picture" alt="Seoul&lt;br&gt;Korea" class="app-picture picture" data-v-6b511077="" data-v-1e6af1ee=""><picture class="picture__container" data-v-6b511077=""> <img src="/assets/img/landing_seoul.jpeg" alt="" class="picture__image" style="object-fit:cover;" data-v-6b511077=""></picture> <span class="picture__border-overlay" data-v-6b511077=""></span> <!----></figure> <p data-v-1e6af1ee="">Seoul<br>Korea</p> <div class="location__button" data-v-1e6af1ee="">Discover more</div> <!----></a></li></ul></div> <div id="app-cart" role="dialog" aria-modal="true" aria-label="Cart" class="cart" style="display:none;" data-v-6b830c06=""><div class="cart__background" data-v-6b830c06=""></div> <div class="cart__content" data-v-6b830c06=""><div class="cart__header" data-v-6b830c06=""><span class="cart__cart" data-v-6b830c06="">CART <span data-v-6b830c06="">(00)</span></span> <div aria-label="Close cart" class="cart__close" data-v-6b830c06=""><button name="Close Cart" class="close" data-v-6b830c06=""><span class="close__line" data-v-6b830c06=""></span> <span class="close__line" data-v-6b830c06=""></span></button></div></div> <div class="cart__body" data-v-6b830c06=""><div class="cart-empty" data-v-1124f840="" data-v-6b830c06=""><div data-v-1124f840="">There are no delicacies and exclusive experiences in your basket.<br></div> <br data-v-1124f840=""> <br data-v-1124f840=""> <a href="/en/florence/shop" class="nuxt-link-active" data-v-1124f840=""><span data-v-1124f840="">Discover it in our e-Shop!</span></a></div> <!----></div> <div class="cart__checkout" data-v-6b830c06=""><div class="cart__checkout-disclaimer" data-v-6b830c06="">
          Shipping fees calculated at check out.
        </div> <div tabindex="0" role="button" class="circular-button" data-v-70a9c3f3="" data-v-6b830c06=""><p data-v-70a9c3f3="">CHECK OUT</p> <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" data-v-70a9c3f3=""><path vector-effect="non-scaling-stroke" d="M16.7,13.4C26.8,6.9,42.7,2.7,60,2.7c29.7,0,55,12.2,55,27.3S90.4,57.3,60,57.3S5,44.9,5,30C5,23.8,9.4,18,16.7,13.4" data-v-70a9c3f3=""></path></svg></div></div></div> <!----></div> <!----> <!----> <!----> <div class="vue-portal-target"></div> <span class="app__vertical-line app__vertical-line--left"></span> <span class="app__vertical-line app__vertical-line--right"></span> <div class="cursor-container" data-v-6dd7bbb0=""><div class="cursor" data-v-6dd7bbb0="" style="transform: translateX(-15px) translateY(-15px) translateZ(0px);"><span class="cursor__img" data-v-6dd7bbb0=""></span></div></div> <div class="app__cover" style="pointer-events: none; transform: translate(0%, -100.2%);"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1366 768" preserveAspectRatio="none" aria-hidden="true"><path d="M1366 0 C1366 256 1366 512 1366 768 910.66 768 455.33 768 0 768 0 512 0 256 0 0 0 0 0 0 0 0 683 0 683 0 1366 0 1366 0 1366 0 1366 0 " class="cover__bg" data-original="M0 0L0 0c683 0 683 0 1366 0l0 0v768H0V0z"></path> <path d="M1366,768L1366,768C1040.2,660.1,348.6,657.8,0,768l0,0V0h1366V768z" class="cover__morph-leave"></path> <path d="M0.5,82.1L0.5,82.1c353-103.9,1015-114.8,1366,0l0,0l0,685.9H0.5L0.5,82.1z" class="cover__morph-enter"></path></svg> <!----></div></div></div></div>
  
  

<div style="display: none; visibility: hidden;">



</div>
<div style="display: none; visibility: hidden;"></div><div id="onetrust-consent-sdk" data-nosnippet="true"><div class="onetrust-pc-dark-filter ot-fade-in" style="z-index:2147483645;"></div><div id="onetrust-banner-sdk" class="otCenterRounded default ot-close-btn-link vertical-align-content" tabindex="0"><div class="ot-sdk-container" role="dialog" aria-modal="true" aria-label="Nous utilisons des cookies"><div class="ot-sdk-row"><div id="onetrust-group-container" class="ot-sdk-twelve ot-sdk-columns"><div id="onetrust-policy"><div class="banner-header"><div class="banner_logo"></div></div><h2 id="onetrust-policy-title">Nous utilisons des cookies</h2><div id="onetrust-policy-text">En plus des cookies qui sont strictement nécessaires au fonctionnement de ce site web, GUCCI utilise des cookies et d'autres outils de suivi pour en mesurer et en améliorer les performances. <br>
<br>
Vous pouvez cliquer sur "Autoriser tous les cookies" pour consentir aux utilisations mentionnées ci-dessus, cliquer sur "Paramètres des cookies" pour configurer vos choix, ou cliquer sur "Continuer sans accepter" pour refuser tous les cookies facultatifs. Vous pouvez modifier vos préférences, et en particulier retirer votre consentement, à tout moment, sur notre site web.<br>
<br>
Pour plus d'informations sur ces technologies et leur utilisation sur ce site web, veuillez consulter notre <a class="custom-one-trust-cookie-policy-link" href="https://www.gucciosteria.com/en/florence/cookies/" data-one-trust-cookie-policy-link-fixed="">Politique en matière de cookies</a>.</div></div></div><div id="onetrust-button-group-parent" class="ot-sdk-twelve ot-sdk-columns"><div id="onetrust-button-group"><button id="onetrust-pc-btn-handler" aria-label="PARAMÈTRES DES COOKIES, Ouvre la boîte de dialogue du centre de préférences" class="cookie-setting-link">PARAMÈTRES DES COOKIES</button><div class="banner-actions-container"> <button id="onetrust-accept-btn-handler">ACCEPTER TOUS LES COOKIES</button></div></div></div><!-- Close Button --><div id="onetrust-close-btn-container"><button class="onetrust-close-btn-handler banner-close-button ot-close-link">Continuer sans accepter</button></div><!-- Close Button END--></div></div></div><div id="onetrust-pc-sdk" class="otPcCenter ot-hide ot-fade-in ot-addtl-vendors" lang="fr"><div role="dialog" aria-modal="true" style="height: 100%;" aria-label="Centre de préférences de la confidentialité"><!-- Close Button --><div class="ot-pc-header"><!-- Logo Tag --><div class="ot-pc-logo"><img alt="GUCCI" src="https://cdn.cookielaw.org/logos/72e2ae3c-b320-4c9d-b3cd-ef7c6019f984/751f4e9d-a656-475e-b59f-3d04bda48543/76da5e01-1010-48a8-a4ec-b76d593e9dc4/gucci_logo.png"></div><button id="close-pc-btn-handler" class="ot-close-icon" aria-label="Fermer le centre de préférences" style="background-image: url(&quot;https://cdn.cookielaw.org/logos/static/ot_close.svg&quot;);"></button></div><!-- Close Button --><div id="ot-pc-content" class="ot-pc-scrollbar"><div class="ot-optout-signal ot-hide"><div class="ot-optout-icon" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path class="ot-floating-button__svg-fill" d="M14.588 0l.445.328c1.807 1.303 3.961 2.533 6.461 3.688 2.015.93 4.576 1.746 7.682 2.446 0 14.178-4.73 24.133-14.19 29.864l-.398.236C4.863 30.87 0 20.837 0 6.462c3.107-.7 5.668-1.516 7.682-2.446 2.709-1.251 5.01-2.59 6.906-4.016zm5.87 13.88a.75.75 0 00-.974.159l-5.475 6.625-3.005-2.997-.077-.067a.75.75 0 00-.983 1.13l4.172 4.16 6.525-7.895.06-.083a.75.75 0 00-.16-.973z" fill="#FFF" fill-rule="evenodd"></path></svg></div><span id="ot-pc-gpc-txt"></span></div><h2 id="ot-pc-title">Centre de préférences de la confidentialité</h2><div id="ot-pc-desc">Lorsque vous consultez un site Web, des données peuvent être stockées dans votre navigateur ou récupérées à partir de celui-ci, généralement sous la forme de cookies. Ces informations peuvent porter sur vous, sur vos préférences ou sur votre appareil et sont principalement utilisées pour s'assurer que le site Web fonctionne correctement. Les informations ne permettent généralement pas de vous identifier directement, mais peuvent vous permettre de bénéficier d'une expérience Web personnalisée. Parce que nous respectons votre droit à la vie privée, nous vous donnons la possibilité de ne pas autoriser certains types de cookies. Cliquez sur les différentes catégories pour obtenir plus de détails sur chacune d'entre elles, et modifier les paramètres par défaut. Toutefois, si vous bloquez certains types de cookies, votre expérience de navigation et les services que nous sommes en mesure de vous offrir peuvent être impactés.<br>
<a class="privacy-notice-link custom-one-trust-cookie-policy-link" href="https://www.gucciosteria.com/en/florence/cookies/" aria-label="Pour en savoir plus sur la protection de votre vie privée" data-one-trust-cookie-policy-link-fixed="">Plus d’informations</a></div><button id="accept-recommended-btn-handler" ot-button-order="0">Tout autoriser</button><section class="ot-sdk-row ot-cat-grp"><h3 id="ot-category-title">Gérer les préférences de consentement</h3><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0001"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0001" aria-labelledby="ot-header-id-C0001 ot-status-id-C0001"></button><!-- Accordion header --><div class="ot-acc-hdr ot-always-active-group"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0001">Cookies strictement nécessaires</h4><div id="ot-status-id-C0001" class="ot-always-active">Toujours actif</div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0001">Ces cookies sont nécessaires au fonctionnement du site Web et ne peuvent pas être désactivés dans nos systèmes. Ils sont généralement établis en tant que réponse à des actions que vous avez effectuées et qui constituent une demande de services, telles que la définition de vos préférences en matière de confidentialité, la connexion ou le remplissage de formulaires. Vous pouvez configurer votre navigateur afin de bloquer ou être informé de l'existence de ces cookies, mais certaines parties du site Web peuvent être affectées. Ces cookies ne stockent aucune information d’identification personnelle.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies strictement nécessaires - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0001">Détails du fournisseur</button></div></div></div><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0002"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0002" aria-labelledby="ot-header-id-C0002"></button><!-- Accordion header --><div class="ot-acc-hdr"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0002">Cookies de performance</h4><div class="ot-tgl"><input type="checkbox" name="ot-group-id-C0002" id="ot-group-id-C0002" class="category-switch-handler" data-optanongroupid="C0002" aria-labelledby="ot-header-id-C0002"> <label class="ot-switch" for="ot-group-id-C0002"><span class="ot-switch-nob"></span> <span class="ot-label-txt">Cookies de performance</span></label> </div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0002">Ces cookies nous permettent de déterminer le nombre de visites et les sources du trafic, afin de mesurer et d’améliorer les performances de notre site Web. Ils nous aident également à identifier les pages les plus / moins visitées et d’évaluer comment les visiteurs naviguent sur le site Web. Toutes les informations collectées par ces cookies sont agrégées et donc anonymisées. Si vous n'acceptez pas ces cookies, nous ne serons pas informé de votre visite sur notre site. Afin d'obtenir des analyses précises tout en vous permettant de faire votre choix concernant l'utilisation des cookies et autres outils de suivi, nous avons mis en place une solution dédiée nous permettant d'enregistrer et de compter vos préférences. Si vous préférez ne pas être suivi, ce système nous aidera à compléter nos analyses et rapports en examinant d'autres utilisateurs similaires à vous. Ces informations ne nous permettent pas de savoir qui vous êtes ou de continuer à suivre votre navigation sur notre site Web.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies de performance - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0002">Détails du fournisseur</button></div></div></div><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0003"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0003" aria-labelledby="ot-header-id-C0003"></button><!-- Accordion header --><div class="ot-acc-hdr"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0003">Cookies de fonctionnalité</h4><div class="ot-tgl"><input type="checkbox" name="ot-group-id-C0003" id="ot-group-id-C0003" class="category-switch-handler" data-optanongroupid="C0003" aria-labelledby="ot-header-id-C0003"> <label class="ot-switch" for="ot-group-id-C0003"><span class="ot-switch-nob"></span> <span class="ot-label-txt">Cookies de fonctionnalité</span></label> </div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0003">Ces cookies permettent d’améliorer et de personnaliser les fonctionnalités du site Web. Ils peuvent être activés par nos équipes, ou par des tiers dont les services sont utilisés sur les pages de notre site Web. Si vous n'acceptez pas ces cookies, une partie ou la totalité de ces services risquent de ne pas fonctionner correctement.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies de fonctionnalité - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0003">Détails du fournisseur</button></div></div></div><div class="ot-accordion-layout ot-cat-item ot-vs-config" data-optanongroupid="C0004"><button aria-expanded="false" ot-accordion="true" aria-controls="ot-desc-id-C0004" aria-labelledby="ot-header-id-C0004"></button><!-- Accordion header --><div class="ot-acc-hdr"><div class="ot-plus-minus"><span></span><span></span></div><h4 class="ot-cat-header" id="ot-header-id-C0004">Cookies pour une publicité ciblée</h4><div class="ot-tgl"><input type="checkbox" name="ot-group-id-C0004" id="ot-group-id-C0004" class="category-switch-handler" data-optanongroupid="C0004" aria-labelledby="ot-header-id-C0004"> <label class="ot-switch" for="ot-group-id-C0004"><span class="ot-switch-nob"></span> <span class="ot-label-txt">Cookies pour une publicité ciblée</span></label> </div></div><!-- accordion detail --><div class="ot-acc-grpcntr ot-acc-txt"><p class="ot-acc-grpdesc ot-category-desc" id="ot-desc-id-C0004">Ces cookies peuvent être mis en place au sein de notre site Web par nos partenaires publicitaires. Ils peuvent être utilisés par ces sociétés pour établir un profil de vos intérêts et vous proposer des publicités pertinentes sur d'autres sites Web. Ils ne stockent pas directement des données personnelles, mais sont basés sur l'identification unique de votre navigateur et de votre appareil Internet. Si vous n'autorisez pas ces cookies, votre publicité sera moins ciblée.</p><div class="ot-hlst-cntr"><button class="ot-link-btn category-host-list-handler" dir="ltr" aria-label="Cookies pour une publicité ciblée - Le bouton «&nbsp;Détails du fournisseur&nbsp;» ouvre le menu de la liste des fournisseurs." data-parent-id="C0004">Détails du fournisseur</button></div></div></div><!-- Groups sections starts --><!-- Group section ends --><!-- Accordion Group section starts --><!-- Accordion Group section ends --></section></div><section id="ot-pc-lst" class="ot-hide ot-hosts-ui ot-pc-scrollbar"><div id="ot-pc-hdr"><div id="ot-lst-title"><button class="ot-link-btn back-btn-handler" aria-label="Back"><svg id="ot-back-arw" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 444.531 444.531" xml:space="preserve"><title>Back Button</title><g><path fill="#656565" d="M213.13,222.409L351.88,83.653c7.05-7.043,10.567-15.657,10.567-25.841c0-10.183-3.518-18.793-10.567-25.835
                    l-21.409-21.416C323.432,3.521,314.817,0,304.637,0s-18.791,3.521-25.841,10.561L92.649,196.425
                    c-7.044,7.043-10.566,15.656-10.566,25.841s3.521,18.791,10.566,25.837l186.146,185.864c7.05,7.043,15.66,10.564,25.841,10.564
                    s18.795-3.521,25.834-10.564l21.409-21.412c7.05-7.039,10.567-15.604,10.567-25.697c0-10.085-3.518-18.746-10.567-25.978
                    L213.13,222.409z"></path></g></svg></button><h3>Liste des fournisseurs</h3></div><div class="ot-lst-subhdr"><div class="ot-search-cntr"><p role="status" class="ot-scrn-rdr"></p><input id="vendor-search-handler" type="text" name="vendor-search-handler" placeholder="Rechercher des fournisseurs" aria-label="Recherche dans la liste des fournisseurs"> <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 -30 110 110" aria-hidden="true"><title>Search Icon</title><path fill="#2e3644" d="M55.146,51.887L41.588,37.786c3.486-4.144,5.396-9.358,5.396-14.786c0-12.682-10.318-23-23-23s-23,10.318-23,23
            s10.318,23,23,23c4.761,0,9.298-1.436,13.177-4.162l13.661,14.208c0.571,0.593,1.339,0.92,2.162,0.92
            c0.779,0,1.518-0.297,2.079-0.837C56.255,54.982,56.293,53.08,55.146,51.887z M23.984,6c9.374,0,17,7.626,17,17s-7.626,17-17,17
            s-17-7.626-17-17S14.61,6,23.984,6z"></path></svg></div><div class="ot-fltr-cntr"><button id="filter-btn-handler" aria-label="Filtre Liste des fournisseurs" aria-haspopup="true" aria-expanded="false"><svg role="presentation" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 402.577 402.577" xml:space="preserve"><title>Filter Icon</title><g><path fill="#fff" d="M400.858,11.427c-3.241-7.421-8.85-11.132-16.854-11.136H18.564c-7.993,0-13.61,3.715-16.846,11.136
      c-3.234,7.801-1.903,14.467,3.999,19.985l140.757,140.753v138.755c0,4.955,1.809,9.232,5.424,12.854l73.085,73.083
      c3.429,3.614,7.71,5.428,12.851,5.428c2.282,0,4.66-0.479,7.135-1.43c7.426-3.238,11.14-8.851,11.14-16.845V172.166L396.861,31.413
      C402.765,25.895,404.093,19.231,400.858,11.427z"></path></g></svg></button></div><div id="ot-anchor"></div><section id="ot-fltr-modal"><div id="ot-fltr-cnt"><button id="clear-filters-handler">Clear</button><fieldset class="ot-fltr-scrlcnt ot-pc-scrollbar"><legend id="ot-filter-list-header"></legend><ul class="ot-fltr-opts"><li class="ot-fltr-opt"><div class="ot-chkbox"><input id="chkbox-id" type="checkbox" class="category-filter-handler"> <label for="chkbox-id"><span class="ot-label-txt">checkbox label</span></label> <span class="ot-label-status">label</span></div></li></ul><div class="ot-fltr-btns"><button id="filter-apply-handler">Apply</button> <button id="filter-cancel-handler">Cancel</button></div></fieldset></div></section></div></div><section id="ot-lst-cnt" class="ot-host-cnt ot-pc-scrollbar"><div id="ot-sel-blk"><div class="ot-sel-all"><div class="ot-sel-all-hdr"><span class="ot-consent-hdr">Consent</span> <span class="ot-li-hdr">Leg.Interest</span></div><div class="ot-sel-all-chkbox"><div class="ot-chkbox" id="ot-selall-hostcntr"><input id="select-all-hosts-groups-handler" type="checkbox"> <label for="select-all-hosts-groups-handler"><span class="ot-label-txt">checkbox label</span></label> <span class="ot-label-status">label</span></div><div class="ot-chkbox" id="ot-selall-vencntr"><input id="select-all-vendor-groups-handler" type="checkbox"> <label for="select-all-vendor-groups-handler"><span class="ot-label-txt">checkbox label</span></label> <span class="ot-label-status">label</span></div><div class="ot-chkbox" id="ot-selall-licntr"><input id="select-all-vendor-leg-handler" type="checkbox"> <label for="select-all-vendor-leg-handler"><span class="ot-label-txt">checkbox label</span></label> <span class="ot-label-status">label</span></div></div></div></div><div class="ot-sdk-row"><div class="ot-sdk-column"><ul id="ot-host-lst"></ul></div></div></section></section><div class="ot-pc-footer ot-pc-scrollbar"><div class="ot-btn-container"><button class="ot-pc-refuse-all-handler" ot-button-order="1">Refuser tous les cookies</button> <button class="save-preference-btn-handler onetrust-close-btn-handler" ot-button-order="2">Confirmer la sélection</button></div><!-- Footer logo --><div class="ot-pc-footer-logo"><a href="https://www.onetrust.com/solutions/consent-and-preferences/?utm_source=cmp&amp;utm_medium=cmpbanner" target="_blank" rel="noopener noreferrer" aria-label="Powered by OneTrust S'ouvre dans un nouvel onglet"><img alt="Powered by Onetrust" src="https://cdn.cookielaw.org/logos/static/powered_by_logo.svg" title="Powered by OneTrust S'ouvre dans un nouvel onglet"></a></div></div><!-- Cookie subgroup container --><!-- Vendor list link --><!-- Cookie lost link --><!-- Toggle HTML element --><!-- Checkbox HTML --><!-- plus minus--><!-- Arrow SVG element --><!-- Accordion basic element --><span class="ot-scrn-rdr" aria-atomic="true" aria-live="polite"></span><!-- Vendor Service container and item template --></div></div></div>
```

