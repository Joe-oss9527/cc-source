var RW0 = E((jp2) => {
    var gV = jp2;
    gV.build = "minimal";
    gV.Writer = dT1();
    gV.BufferWriter = Hp2();
    gV.Reader = lT1();
    gV.BufferReader = Mp2();
    gV.util = QM();
    gV.rpc = LW0();
    gV.roots = MW0();
    gV.configure = Sp2;

    function Sp2() {
        gV.util._configure(), gV.Writer._configure(gV.BufferWriter), gV.Reader._configure(gV.BufferReader)
    }
    Sp2()
});