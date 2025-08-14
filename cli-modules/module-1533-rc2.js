var rc2 = E((ac2) => {
    Object.defineProperty(ac2, "__esModule", {
        value: !0
    });
    ac2.MeterSelector = void 0;
    var AW0 = vT1();
    class nc2 {
        _nameFilter;
        _versionFilter;
        _schemaUrlFilter;
        constructor(A) {
            this._nameFilter = new AW0.ExactPredicate(A?.name), this._versionFilter = new AW0.ExactPredicate(A?.version), this._schemaUrlFilter = new AW0.ExactPredicate(A?.schemaUrl)
        }
        getNameFilter() {
            return this._nameFilter
        }
        getVersionFilter() {
            return this._versionFilter
        }
        getSchemaUrlFilter() {
            return this._schemaUrlFilter
        }
    }
    ac2.MeterSelector = nc2
});