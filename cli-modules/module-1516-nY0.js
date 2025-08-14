var nY0 = E((jd2) => {
    Object.defineProperty(jd2, "__esModule", {
        value: !0
    });
    jd2.MetricStorage = void 0;
    var hG6 = T31();
    class Sd2 {
        _instrumentDescriptor;
        constructor(A) {
            this._instrumentDescriptor = A
        }
        getInstrumentDescriptor() {
            return this._instrumentDescriptor
        }
        updateDescription(A) {
            this._instrumentDescriptor = hG6.createInstrumentDescriptor(this._instrumentDescriptor.name, this._instrumentDescriptor.type, {
                description: A,
                valueType: this._instrumentDescriptor.valueType,
                unit: this._instrumentDescriptor.unit,
                advice: this._instrumentDescriptor.advice
            })
        }
    }
    jd2.MetricStorage = Sd2
});