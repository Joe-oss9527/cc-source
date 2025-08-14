var Ag2 = E((th2) => {
    Object.defineProperty(th2, "__esModule", {
        value: !0
    });
    th2.CompositePropagator = void 0;
    var rh2 = JQ();
    class oh2 {
        _propagators;
        _fields;
        constructor(A = {}) {
            this._propagators = A.propagators ?? [], this._fields = Array.from(new Set(this._propagators.map((B) => typeof B.fields === "function" ? B.fields() : []).reduce((B, Q) => B.concat(Q), [])))
        }
        inject(A, B, Q) {
            for (let Z of this._propagators) try {
                Z.inject(A, B, Q)
            } catch (D) {
                rh2.diag.warn(`Failed to inject with ${Z.constructor.name}. Err: ${D.message}`)
            }
        }
        extract(A, B, Q) {
            return this._propagators.reduce((Z, D) => {
                try {
                    return D.extract(Z, B, Q)
                } catch (G) {
                    rh2.diag.warn(`Failed to extract with ${D.constructor.name}. Err: ${G.message}`)
                }
                return Z
            }, A)
        }
        fields() {
            return this._fields.slice()
        }
    }
    th2.CompositePropagator = oh2
});