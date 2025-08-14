var Ff0 = E((Gf0) => {
    Object.defineProperty(Gf0, "__esModule", {
        value: !0
    });
    var lD9 = PJ1();

    function pD9(A, B, Q) {
        let Z = lD9.getActiveTransaction();
        if (Z) Z.setMeasurement(A, B, Q)
    }
    Gf0.setMeasurement = pD9
});