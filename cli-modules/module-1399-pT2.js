var pT2 = E((cT2) => {
    Object.defineProperty(cT2, "__esModule", {
        value: !0
    });
    cT2.TraceStateImpl = void 0;
    var gT2 = hT2(),
        uT2 = 32,
        lt4 = 512,
        mT2 = ",",
        dT2 = "=";
    class kI0 {
        constructor(A) {
            if (this._internalState = new Map, A) this._parse(A)
        }
        set(A, B) {
            let Q = this._clone();
            if (Q._internalState.has(A)) Q._internalState.delete(A);
            return Q._internalState.set(A, B), Q
        }
        unset(A) {
            let B = this._clone();
            return B._internalState.delete(A), B
        }
        get(A) {
            return this._internalState.get(A)
        }
        serialize() {
            return this._keys().reduce((A, B) => {
                return A.push(B + dT2 + this.get(B)), A
            }, []).join(mT2)
        }
        _parse(A) {
            if (A.length > lt4) return;
            if (this._internalState = A.split(mT2).reverse().reduce((B, Q) => {
                    let Z = Q.trim(),
                        D = Z.indexOf(dT2);
                    if (D !== -1) {
                        let G = Z.slice(0, D),
                            F = Z.slice(D + 1, Q.length);
                        if (gT2.validateKey(G) && gT2.validateValue(F)) B.set(G, F)
                    }
                    return B
                }, new Map), this._internalState.size > uT2) this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, uT2))
        }
        _keys() {
            return Array.from(this._internalState.keys()).reverse()
        }
        _clone() {
            let A = new kI0;
            return A._internalState = new Map(this._internalState), A
        }
    }
    cT2.TraceStateImpl = kI0
});