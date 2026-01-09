$: setCpm(140/4)

$melod: n("<0 _ 4 _ 0 _ 2 _>*16".add("<2 _ _ 4 _ _ 5 _ _>*2")).scale("G:minor").trans(-12)
  .o(4).s("sawtooth")
  .delay(.4).pan(rand)
  ._pianoroll()

$drum: s("bd:4!4")
  .gain("0.45 0.3")
  ._scope()

$hit: s("hh:4!8")
  .gain("1 0.8")

$clap: s("<cp>*2")
  .gain(0.4)
  .pan(rand)
  .nudge(0.01)

$bass: n("<2 _ _ 4 _ _ 5 _ _ >*2")
  .scale("g:minor").trans(-24)
  .s("triangle")
  .gain(1)

$sax: n("<8 _ _>*1")
  .scale("g:minor").trans(1)
  .s("gm_alto_sax:2").lpf("<800 1000>")
  .gain(0.2)
  .vib(0.2)
  .delay(0.3)

$pad: n("<4 _ _ 2 _ _ 8 _ _>*1")
  .scale("g:minor")
  .o(3).s("gm_pad_halo")
  .gain(0.6)
  .delay(0.4).pan(sine.range(-0.2,0.2))

_$melodbreak: n("<0 _ 4 _ 0 _ 2 _>*16".add("<2 _ _ 4 _ _ 5 _ _>*2"))
  .scale("G:minor").trans(0)          
  .o(4).s("supersaw").lpf("<500>")
  .gain(0.6)
  .delay(0.6).pan(sine.range(-0.4,0.4))
  ._pianoroll()

_$clapbreak: s("cp")
  .gain(0.2)
  .pan(rand)

_$hitbreak: s("hh:4!8")
  .gain("0.1")