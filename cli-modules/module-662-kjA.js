var kjA = E((p45, yjA) => {
    var {
        webidl: DC
    } = LY(), iU1 = Symbol("ProgressEvent state");
    class E41 extends Event {
        constructor(A, B = {}) {
            A = DC.converters.DOMString(A, "ProgressEvent constructor", "type"), B = DC.converters.ProgressEventInit(B ?? {});
            super(A, B);
            this[iU1] = {
                lengthComputable: B.lengthComputable,
                loaded: B.loaded,
                total: B.total
            }
        }
        get lengthComputable() {
            return DC.brandCheck(this, E41), this[iU1].lengthComputable
        }
        get loaded() {
            return DC.brandCheck(this, E41), this[iU1].loaded
        }
        get total() {
            return DC.brandCheck(this, E41), this[iU1].total
        }
    }
    DC.converters.ProgressEventInit = DC.dictionaryConverter([{
        key: "lengthComputable",
        converter: DC.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "loaded",
        converter: DC.converters["unsigned long long"],
        defaultValue: () => 0
    }, {
        key: "total",
        converter: DC.converters["unsigned long long"],
        defaultValue: () => 0
    }, {
        key: "bubbles",
        converter: DC.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "cancelable",
        converter: DC.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "composed",
        converter: DC.converters.boolean,
        defaultValue: () => !1
    }]);
    yjA.exports = {
        ProgressEvent: E41
    }
});