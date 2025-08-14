var Xd2 = E((Wd2) => {
    Object.defineProperty(Wd2, "__esModule", {
        value: !0
    });
    Wd2.ViewRegistry = void 0;
    class Yd2 {
        _registeredViews = [];
        addView(A) {
            this._registeredViews.push(A)
        }
        findViews(A, B) {
            return this._registeredViews.filter((Z) => {
                return this._matchInstrument(Z.instrumentSelector, A) && this._matchMeter(Z.meterSelector, B)
            })
        }
        _matchInstrument(A, B) {
            return (A.getType() === void 0 || B.type === A.getType()) && A.getNameFilter().match(B.name) && A.getUnitFilter().match(B.unit)
        }
        _matchMeter(A, B) {
            return A.getNameFilter().match(B.name) && (B.version === void 0 || A.getVersionFilter().match(B.version)) && (B.schemaUrl === void 0 || A.getSchemaUrlFilter().match(B.schemaUrl))
        }
    }
    Wd2.ViewRegistry = Yd2
});