var LP2 = E((qP2) => {
    Object.defineProperty(qP2, "__esModule", {
        value: !0
    });
    qP2.PropagationAPI = void 0;
    var hI0 = fu(),
        Ie4 = CP2(),
        wP2 = CI0(),
        DT1 = UP2(),
        Ye4 = QI0(),
        $P2 = hu(),
        gI0 = "propagation",
        We4 = new Ie4.NoopTextMapPropagator;
    class uI0 {
        constructor() {
            this.createBaggage = Ye4.createBaggage, this.getBaggage = DT1.getBaggage, this.getActiveBaggage = DT1.getActiveBaggage, this.setBaggage = DT1.setBaggage, this.deleteBaggage = DT1.deleteBaggage
        }
        static getInstance() {
            if (!this._instance) this._instance = new uI0;
            return this._instance
        }
        setGlobalPropagator(A) {
            return hI0.registerGlobal(gI0, A, $P2.DiagAPI.instance())
        }
        inject(A, B, Q = wP2.defaultTextMapSetter) {
            return this._getGlobalPropagator().inject(A, B, Q)
        }
        extract(A, B, Q = wP2.defaultTextMapGetter) {
            return this._getGlobalPropagator().extract(A, B, Q)
        }
        fields() {
            return this._getGlobalPropagator().fields()
        }
        disable() {
            hI0.unregisterGlobal(gI0, $P2.DiagAPI.instance())
        }
        _getGlobalPropagator() {
            return hI0.getGlobal(gI0) || We4
        }
    }
    qP2.PropagationAPI = uI0
});