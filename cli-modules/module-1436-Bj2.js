var Bj2 = E((eS2) => {
    Object.defineProperty(eS2, "__esModule", {
        value: !0
    });
    eS2.getMapping = void 0;
    var v16 = lS2(),
        b16 = rS2(),
        f16 = JT1(),
        oS2 = -10,
        tS2 = 20,
        h16 = Array.from({
            length: 31
        }, (A, B) => {
            if (B > 10) return new b16.LogarithmMapping(B - 10);
            return new v16.ExponentMapping(B - 10)
        });

    function g16(A) {
        if (A > tS2 || A < oS2) throw new f16.MappingError(`expected scale >= ${oS2} && <= ${tS2}, got: ${A}`);
        return h16[A + 10]
    }
    eS2.getMapping = g16
});