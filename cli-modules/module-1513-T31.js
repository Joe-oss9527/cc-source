var T31 = E((Cd2) => {
    Object.defineProperty(Cd2, "__esModule", {
        value: !0
    });
    Cd2.isValidName = Cd2.isDescriptorCompatibleWith = Cd2.createInstrumentDescriptorWithView = Cd2.createInstrumentDescriptor = void 0;
    var Vd2 = JQ(),
        wG6 = A$();

    function $G6(A, B, Q) {
        if (!Kd2(A)) Vd2.diag.warn(`Invalid metric name: "${A}". The metric name should be a ASCII string with a length no greater than 255 characters.`);
        return {
            name: A,
            type: B,
            description: Q?.description ?? "",
            unit: Q?.unit ?? "",
            valueType: Q?.valueType ?? Vd2.ValueType.DOUBLE,
            advice: Q?.advice ?? {}
        }
    }
    Cd2.createInstrumentDescriptor = $G6;

    function qG6(A, B) {
        return {
            name: A.name ?? B.name,
            description: A.description ?? B.description,
            type: B.type,
            unit: B.unit,
            valueType: B.valueType,
            advice: B.advice
        }
    }
    Cd2.createInstrumentDescriptorWithView = qG6;

    function NG6(A, B) {
        return wG6.equalsCaseInsensitive(A.name, B.name) && A.unit === B.unit && A.type === B.type && A.valueType === B.valueType
    }
    Cd2.isDescriptorCompatibleWith = NG6;
    var LG6 = /^[a-z][a-z0-9_.\-/]{0,254}$/i;

    function Kd2(A) {
        return A.match(LG6) != null
    }
    Cd2.isValidName = Kd2
});