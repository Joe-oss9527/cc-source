var ic2 = E((lc2) => {
    Object.defineProperty(lc2, "__esModule", {
        value: !0
    });
    lc2.InstrumentSelector = void 0;
    var dc2 = vT1();
    class cc2 {
        _nameFilter;
        _type;
        _unitFilter;
        constructor(A) {
            this._nameFilter = new dc2.PatternPredicate(A?.name ?? "*"), this._type = A?.type, this._unitFilter = new dc2.ExactPredicate(A?.unit)
        }
        getType() {
            return this._type
        }
        getNameFilter() {
            return this._nameFilter
        }
        getUnitFilter() {
            return this._unitFilter
        }
    }
    lc2.InstrumentSelector = cc2
});