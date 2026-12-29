import { chair, DESKS, desk, monitor, net, pad, padStand, second, tower, webcam, mic, ringLight, camera, tripod, softbox, foam, onAir } from "./setup.js";

import { arcade, bowlAndBone, cabinet, comet, cup, dog, gym, posters, sofa, spa } from "./lux.js";
import { car, jet, sports, yacht } from "./vehicles.js";
import { box, cyl } from "./geo.js";
import { strip } from "./props.js";
import { BRANDS } from "./brands.js";
import { center, CENTERS } from "./center.js";

export const ART = {
  ...BRANDS,
  center(b, lv, cx) {
    const { w, d } = CENTERS[lv];
    b.in([-w / 2, 0, -d / 2], 0, () => center(b, lv, cx));
    return { az: 0.78, el: 0.5 };
  },
  controller(b, lv, cx) {
    if (lv >= 3) padStand(b, lv, cx, true);
    else b.in([0, 0, 0], [0.95, 0, 0], () => pad(b, lv, cx, true));
    return { az: 0.32, el: 0.34 };
  },
  monitor(b, lv, cx) {
    monitor(b, lv, cx, { light: false });
    return { az: 0.42, el: 0.16 };
  },
  pc(b, lv, cx) {
    tower(b, lv, cx);
    return { az: lv ? -0.98 : -0.62, el: 0.2 };
  },
  net(b, lv, cx) {
    net(b, lv, cx);
    return { az: 0.45, el: 0.42 };
  },
  screen2(b, lv, cx) {
    second(b, lv, cx);
    return { az: 0.35, el: 0.16 };
  },
  chair(b, lv, cx) {
    desk(b, lv, cx);
    b.in([-DESKS[lv].w * 0.16, 0, DESKS[lv].d + 0.42], 0.55, () => chair(b, lv, cx));
    return { az: 0.5, el: 0.34 };
  },
  studio(b, lv, cx) {
    if (lv === 1) {
      b.in([-0.16, 0, 0], 0.3, () => {
        b.add(cyl(0.05, 0.012, 0.045, 0.004), "satin", "#22252e");
        b.add(cyl(0.007, 0.16), "metal", "#5a5f6b", [0, 0.01, -0.01]);
        b.in([0, 0.16, 0], 0, () => webcam(b, cx), 1.75);
      });
      b.in([0.09, 0, 0], 0.2, () => {
        b.add(cyl(0.062, 0.014, 0.056, 0.005), "satin", "#22252e");
        b.add(cyl(0.007, 0.08), "metal", "#5a5f6b", [0, 0.01, 0]);
        b.in([0, 0.075, 0], 0, () => mic(b, cx), 1.15);
      });
      return { az: 0.3, el: 0.2 };
    }
    if (lv === 2) {
      ringLight(b, 0.86);
      b.in([0, 0.8, 0.05], 0, () => camera(b, cx), 1.15);
      b.in([0.56, 0, 0.0], -0.75, () => softbox(b, 0.9, 0.4));
      return { az: 0.25, el: 0.12 };
    }
    b.in([0, 0.62, -0.2], 0, () => foam(b, 4, 3, cx));
    b.in([0.34, 1.2, -0.17], 0, () => onAir(b), 1.2);
    b.in([-0.1, 0, 0.6], 0.4, () => (tripod(b, 0.62), b.in([0, 0.55, 0], 0, () => camera(b, cx, true), 2.1)));
    b.in([0.72, 0, 0.3], -0.85, () => softbox(b, 0.88, 0.42));
    return { az: 0.28, el: 0.1 };
  },
  poster(b, _, cx) {
    posters(b, cx);
    return { az: 0.35, el: 0.1 };
  },
  lights(b, _, cx) {
    b.add(box(1.7, 1.15, 0.05, 0.012), "plaster", "#28315c", [-0.1, -0.55, -0.026]);
    comet(b, cx);
    b.in([-0.1, 0.52, 0.01], 0, () => strip(b, 1.6, cx.accent, { wash: 0.6 }));
    return { az: 0.32, el: 0.12, mood: { exposure: 0.6, bloom: 0.8 } };
  },
  sofa(b, _, cx) {
    sofa(b, 1.75, cx);
    return { az: 0.5, el: 0.34 };
  },
  dog(b, _, cx) {
    b.in([0, 0, 0], 0.25, () => dog(b, cx, { cell: 0.005 }));
    b.in([0.42, 0, 0.36], 0, () => bowlAndBone(b, cx), 0.9);
    return { az: 0.45, el: 0.3 };
  },
  arcade(b, _, cx) {
    arcade(b, cx);
    return { az: 0.62, el: 0.22 };
  },
  gym(b, _, cx) {
    gym(b, cx);
    return { az: 0.6, el: 0.38 };
  },
  car(b, _, cx) {
    car(b, cx, 0.022);
    return { az: 0.78, el: 0.24 };
  },
  sports(b, _, cx) {
    sports(b, cx, 0.022);
    return { az: 0.78, el: 0.26 };
  },
  trophies(b, _, cx) {
    cabinet(b, cx, { worlds: 2, majors: 3, regionals: 4, others: 3 });
    return { az: 0.42, el: 0.12 };
  },
  spa(b, _, cx) {
    spa(b, cx);
    return { az: 0.4, el: 0.46 };
  },
  jet(b, _, cx) {
    jet(b, cx);
    return { az: 0.8, el: 0.32 };
  },
  yacht(b, _, cx) {
    b.add(box(8.6, 0.3, 3.4, 0.08, 3), "water", "#1d6fae", [0, -0.3, 0]);
    yacht(b, cx);
    return { az: 0.5, el: 0.3 };
  },
  cup(b, lv, cx) {
    cup(b, ["others", "regionals", "majors", "worlds"][lv], cx, true);
    return { az: 0.35, el: 0.16 };
  },
};
