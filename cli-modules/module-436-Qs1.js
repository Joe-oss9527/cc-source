var Qs1 = E((A8A) => {
    Object.defineProperty(A8A, "__esModule", {
        value: !0
    });
    A8A.default = co9;
    var mo9 = do9(W1("crypto"));

    function do9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }
    var AH1 = new Uint8Array(256),
        eC1 = AH1.length;

    function co9() {
        if (eC1 > AH1.length - 16) mo9.default.randomFillSync(AH1), eC1 = 0;
        return AH1.slice(eC1, eC1 += 16)
    }
});