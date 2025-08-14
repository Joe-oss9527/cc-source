var LY0 = E((Yg2) => {
    Object.defineProperty(Yg2, "__esModule", {
        value: !0
    });
    Yg2.TraceState = void 0;
    var Dg2 = Zg2(),
        Gg2 = 32,
        n76 = 512,
        Fg2 = ",",
        Ig2 = "=";
    class NY0 {
        _internalState = new Map;
        constructor(A) {
            if (A) this._parse(A)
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
                return A.push(B + Ig2 + this.get(B)), A
            }, []).join(Fg2)
        }
        _parse(A) {
            if (A.length > n76) return;
            if (this._internalState = A.split(Fg2).reverse().reduce((B, Q) => {
                    let Z = Q.trim(),
                        D = Z.indexOf(Ig2);
                    if (D !== -1) {
                        let G = Z.slice(0, D),
                            F = Z.slice(D + 1, Q.length);
                        if (Dg2.validateKey(G) && Dg2.validateValue(F)) B.set(G, F)
                    }
                    return B
                }, new Map), this._internalState.size > Gg2) this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, Gg2))
        }
        _keys() {
            return Array.from(this._internalState.keys()).reverse()
        }
        _clone() {
            let A = new NY0;
            return A._internalState = new Map(this._internalState), A
        }
    }
    Yg2.TraceState = NY0
});