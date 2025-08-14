var Ac2 = E((td2) => {
    Object.defineProperty(td2, "__esModule", {
        value: !0
    });
    td2.MetricStorageRegistry = void 0;
    var QF6 = T31(),
        od2 = JQ(),
        _T1 = rd2();
    class tY0 {
        _sharedRegistry = new Map;
        _perCollectorRegistry = new Map;
        static create() {
            return new tY0
        }
        getStorages(A) {
            let B = [];
            for (let Z of this._sharedRegistry.values()) B = B.concat(Z);
            let Q = this._perCollectorRegistry.get(A);
            if (Q != null)
                for (let Z of Q.values()) B = B.concat(Z);
            return B
        }
        register(A) {
            this._registerStorage(A, this._sharedRegistry)
        }
        registerForCollector(A, B) {
            let Q = this._perCollectorRegistry.get(A);
            if (Q == null) Q = new Map, this._perCollectorRegistry.set(A, Q);
            this._registerStorage(B, Q)
        }
        findOrUpdateCompatibleStorage(A) {
            let B = this._sharedRegistry.get(A.name);
            if (B === void 0) return null;
            return this._findOrUpdateCompatibleStorage(A, B)
        }
        findOrUpdateCompatibleCollectorStorage(A, B) {
            let Q = this._perCollectorRegistry.get(A);
            if (Q === void 0) return null;
            let Z = Q.get(B.name);
            if (Z === void 0) return null;
            return this._findOrUpdateCompatibleStorage(B, Z)
        }
        _registerStorage(A, B) {
            let Q = A.getInstrumentDescriptor(),
                Z = B.get(Q.name);
            if (Z === void 0) {
                B.set(Q.name, [A]);
                return
            }
            Z.push(A)
        }
        _findOrUpdateCompatibleStorage(A, B) {
            let Q = null;
            for (let Z of B) {
                let D = Z.getInstrumentDescriptor();
                if (QF6.isDescriptorCompatibleWith(D, A)) {
                    if (D.description !== A.description) {
                        if (A.description.length > D.description.length) Z.updateDescription(A.description);
                        od2.diag.warn("A view or instrument with the name ", A.name, ` has already been registered, but has a different description and is incompatible with another registered view.
`, `Details:
`, _T1.getIncompatibilityDetails(D, A), `The longer description will be used.
To resolve the conflict:`, _T1.getConflictResolutionRecipe(D, A))
                    }
                    Q = Z
                } else od2.diag.warn("A view or instrument with the name ", A.name, ` has already been registered and is incompatible with another registered view.
`, `Details:
`, _T1.getIncompatibilityDetails(D, A), `To resolve the conflict:
`, _T1.getConflictResolutionRecipe(D, A))
            }
            return Q
        }
    }
    td2.MetricStorageRegistry = tY0
});