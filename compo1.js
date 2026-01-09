$: setCpm(140/4)

$: n("<0 4 0 9 7>*16".add("<7 _ _ 6 5 _ _ 6>*2")).scale("g:minor").trans(-12)
.o(3).s("sawtooth")
.delay(.4).pan(rand)
._pianoroll()

$: s("bd:2!4")
  .gain(1.5)
  ._scope()

$: n("<7 _ _ 6 5 _ <5 3> <6 4>>*2").scale("g:minor").trans(-24)
.detune(rand)
.o(4).s("supersaw")
._pianoroll()

$: s("hh:4!8")
  .gain("1 0.8")

$: s("<cp>*2")
  .gain(0.4)
  .pan(rand)
  .nudge(0.01)

$: n("<0 _ _ _ ~ 4 _ _ 6 _ >*2").seg(8)
  .scale("G:minor")
  .o(2).s("gm_choir_aahs")
  .gain(1)

$: s("<r8_sh _ r8_sh _ [lm2_sh lm2_sh]*6 _>*4")
  .gain(.20)
  .pan(rand)
  .nudge("0 0.01 -0.005")