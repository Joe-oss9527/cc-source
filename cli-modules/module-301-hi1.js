var hi1 = E((Ur0) => {
    Object.defineProperty(Ur0, "__esModule", {
        value: !0
    });
    Ur0._typedJsonParse = void 0;
    var Lk9 = hW();

    function Mk9(A, B, Q) {
        try {
            let Z = JSON.parse(A);
            if (Z && typeof Z === "object" && B in Z) return Z
        } catch (Z) {}
        return Lk9.Log.error(`Failed to parse ${Q}`), null
    }
    Ur0._typedJsonParse = Mk9
});