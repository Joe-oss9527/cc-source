var UP2 = E((zP2) => {
    Object.defineProperty(zP2, "__esModule", {
        value: !0
    });
    zP2.deleteBaggage = zP2.setBaggage = zP2.getActiveBaggage = zP2.getBaggage = void 0;
    var et4 = V31(),
        Ae4 = J31(),
        fI0 = Ae4.createContextKey("OpenTelemetry Baggage Key");

    function HP2(A) {
        return A.getValue(fI0) || void 0
    }
    zP2.getBaggage = HP2;

    function Be4() {
        return HP2(et4.ContextAPI.getInstance().active())
    }
    zP2.getActiveBaggage = Be4;

    function Qe4(A, B) {
        return A.setValue(fI0, B)
    }
    zP2.setBaggage = Qe4;

    function Ze4(A) {
        return A.deleteValue(fI0)
    }
    zP2.deleteBaggage = Ze4
});