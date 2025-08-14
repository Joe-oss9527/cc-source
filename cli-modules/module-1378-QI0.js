var QI0 = E((RO2) => {
    Object.defineProperty(RO2, "__esModule", {
        value: !0
    });
    RO2.baggageEntryMetadataFromString = RO2.createBaggage = void 0;
    var jo4 = hu(),
        yo4 = qO2(),
        ko4 = MO2(),
        _o4 = jo4.DiagAPI.instance();

    function xo4(A = {}) {
        return new yo4.BaggageImpl(new Map(Object.entries(A)))
    }
    RO2.createBaggage = xo4;

    function vo4(A) {
        if (typeof A !== "string") _o4.error(`Cannot create baggage metadata from unknown type: ${typeof A}`), A = "";
        return {
            __TYPE__: ko4.baggageEntryMetadataSymbol,
            toString() {
                return A
            }
        }
    }
    RO2.baggageEntryMetadataFromString = vo4
});