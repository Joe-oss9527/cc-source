var xT1 = E((Rc2) => {
    Object.defineProperty(Rc2, "__esModule", {
        value: !0
    });
    Rc2.createDenyListAttributesProcessor = Rc2.createAllowListAttributesProcessor = Rc2.createMultiAttributesProcessor = Rc2.createNoopAttributesProcessor = void 0;
    class qc2 {
        process(A, B) {
            return A
        }
    }
    class Nc2 {
        _processors;
        constructor(A) {
            this._processors = A
        }
        process(A, B) {
            let Q = A;
            for (let Z of this._processors) Q = Z.process(Q, B);
            return Q
        }
    }
    class Lc2 {
        _allowedAttributeNames;
        constructor(A) {
            this._allowedAttributeNames = A
        }
        process(A, B) {
            let Q = {};
            return Object.keys(A).filter((Z) => this._allowedAttributeNames.includes(Z)).forEach((Z) => Q[Z] = A[Z]), Q
        }
    }
    class Mc2 {
        _deniedAttributeNames;
        constructor(A) {
            this._deniedAttributeNames = A
        }
        process(A, B) {
            let Q = {};
            return Object.keys(A).filter((Z) => !this._deniedAttributeNames.includes(Z)).forEach((Z) => Q[Z] = A[Z]), Q
        }
    }

    function WF6() {
        return KF6
    }
    Rc2.createNoopAttributesProcessor = WF6;

    function JF6(A) {
        return new Nc2(A)
    }
    Rc2.createMultiAttributesProcessor = JF6;

    function XF6(A) {
        return new Lc2(A)
    }
    Rc2.createAllowListAttributesProcessor = XF6;

    function VF6(A) {
        return new Mc2(A)
    }
    Rc2.createDenyListAttributesProcessor = VF6;
    var KF6 = new qc2
});