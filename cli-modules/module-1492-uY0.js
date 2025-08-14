var uY0 = E((Dm2) => {
    Object.defineProperty(Dm2, "__esModule", {
        value: !0
    });
    Dm2.defaultResource = Dm2.emptyResource = Dm2.resourceFromDetectedResource = Dm2.resourceFromAttributes = void 0;
    var fY0 = JQ(),
        hY0 = b3(),
        su = wP(),
        ND6 = bY0(),
        TT1 = Zm2();
    class R31 {
        _rawAttributes;
        _asyncAttributesPending = !1;
        _memoizedAttributes;
        static FromAttributeList(A) {
            let B = new R31({});
            return B._rawAttributes = A, B._asyncAttributesPending = A.filter(([Q, Z]) => TT1.isPromiseLike(Z)).length > 0, B
        }
        constructor(A) {
            let B = A.attributes ?? {};
            this._rawAttributes = Object.entries(B).map(([Q, Z]) => {
                if (TT1.isPromiseLike(Z)) this._asyncAttributesPending = !0;
                return [Q, Z]
            })
        }
        get asyncAttributesPending() {
            return this._asyncAttributesPending
        }
        async waitForAsyncAttributes() {
            if (!this.asyncAttributesPending) return;
            for (let A = 0; A < this._rawAttributes.length; A++) {
                let [B, Q] = this._rawAttributes[A];
                try {
                    this._rawAttributes[A] = [B, TT1.isPromiseLike(Q) ? await Q : Q]
                } catch (Z) {
                    fY0.diag.debug("a resource's async attributes promise rejected: %s", Z), this._rawAttributes[A] = [B, void 0]
                }
            }
            this._asyncAttributesPending = !1
        }
        get attributes() {
            if (this.asyncAttributesPending) fY0.diag.error("Accessing resource attributes before async attributes settled");
            if (this._memoizedAttributes) return this._memoizedAttributes;
            let A = {};
            for (let [B, Q] of this._rawAttributes) {
                if (TT1.isPromiseLike(Q)) {
                    fY0.diag.debug(`Unsettled resource attribute ${B} skipped`);
                    continue
                }
                if (Q != null) A[B] ??= Q
            }
            if (!this._asyncAttributesPending) this._memoizedAttributes = A;
            return A
        }
        getRawAttributes() {
            return this._rawAttributes
        }
        merge(A) {
            if (A == null) return this;
            return R31.FromAttributeList([...A.getRawAttributes(), ...this.getRawAttributes()])
        }
    }

    function gY0(A) {
        return R31.FromAttributeList(Object.entries(A))
    }
    Dm2.resourceFromAttributes = gY0;

    function LD6(A) {
        return new R31(A)
    }
    Dm2.resourceFromDetectedResource = LD6;

    function MD6() {
        return gY0({})
    }
    Dm2.emptyResource = MD6;

    function RD6() {
        return gY0({
            [su.ATTR_SERVICE_NAME]: ND6.defaultServiceName(),
            [su.ATTR_TELEMETRY_SDK_LANGUAGE]: hY0.SDK_INFO[su.ATTR_TELEMETRY_SDK_LANGUAGE],
            [su.ATTR_TELEMETRY_SDK_NAME]: hY0.SDK_INFO[su.ATTR_TELEMETRY_SDK_NAME],
            [su.ATTR_TELEMETRY_SDK_VERSION]: hY0.SDK_INFO[su.ATTR_TELEMETRY_SDK_VERSION]
        })
    }
    Dm2.defaultResource = RD6
});