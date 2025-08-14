var ZP2 = E((BP2) => {
    Object.defineProperty(BP2, "__esModule", {
        value: !0
    });
    BP2.NOOP_METER_PROVIDER = BP2.NoopMeterProvider = void 0;
    var st4 = VI0();
    class _I0 {
        getMeter(A, B, Q) {
            return st4.NOOP_METER
        }
    }
    BP2.NoopMeterProvider = _I0;
    BP2.NOOP_METER_PROVIDER = new _I0
});