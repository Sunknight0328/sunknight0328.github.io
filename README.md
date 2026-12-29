# Shuyang Lei · Portfolio

A static English and Chinese portfolio for robotics, computer vision and applied ML. Open [the website](https://sunknight0328.github.io/) or [the Chinese view](https://sunknight0328.github.io/?lang=zh).

The arm in the header uses analytic two-link inverse kinematics. Drag the target, or focus the drawing and use the arrow keys. Home resets it. The interaction illustrates the joint geometry. The [MotorBrain repository](https://github.com/Sunknight0328/motorbrain) contains a separate MuJoCo experiment.

## Local preview

Run `python -m http.server 8080 --bind 127.0.0.1` from the project folder and open http://127.0.0.1:8080/. No build, analytics or third-party scripts are required.

The project descriptions distinguish the original work from new, AI-assisted public illustrations. This portfolio was developed with AI assistance. Project summaries and repository destinations are kept in `projects.js`, with site navigation in `site.js` and the arm drawing in `arm.js`.

## Interactive examples

Six projects include interactive comparisons and direct links to the evidence for each claim. Select a different obstacle layout, inspect a bilingual classification error, explore a later sensor offset or change the background texture. The allocation histogram shows the fraction of matched selections at or below a chosen violation count. The arena panel compares opponent styles.

Run `python evidence.py` with `motorbrain`, `heating-fault-lab`, `vision-shortcuts`, `edit-strength` and `arena-lab` checked out beside this folder to rebuild the static summaries from public CSV and JSON results. [FreshGuard](https://github.com/Sunknight0328/FreshGuard_v22/blob/master/tests/category-check.mjs) supplies the hand-picked text examples. The browser does not contact a recognition service or run the simulations.

- [MotorBrain](https://github.com/Sunknight0328/motorbrain) shows four specific decisions from seed 123. Both grids use the same 25 candidate commands. The highlighted cells show where the controller computes a path score.
- [Heating Fault Lab](https://github.com/Sunknight0328/heating-fault-lab) shows six synthetic events at three calibration percentiles. Both sensors use the same time splits and persistence rule.
- The FreshGuard panel is an in-browser receipt reconciliation exercise with invented prices.

The static website needs no Python runtime. To regenerate `samples.js`, clone the MotorBrain and Heating Fault Lab repositories beside this checkout, install NumPy, then run `python samples.py`. The other figures come from the linked project's anonymous or synthetic examples.
