var zl0 = E((Hl0) => {
    Object.defineProperty(Hl0, "__esModule", {
        value: !0
    });
    var WN = EA(),
        Mq9 = Cl0(),
        sf = KB1(),
        Qy = WN.GLOBAL_OBJ;
    class CB1 {
        static __initStatic() {
            this.id = "Offline"
        }
        constructor(A = {}) {
            this.name = CB1.id, this.maxStoredEvents = A.maxStoredEvents || 30, this.offlineEventStore = Mq9.createInstance({
                name: "sentry/offlineEventStore"
            })
        }
        setupOnce(A, B) {
            if (this.hub = B(), "addEventListener" in Qy) Qy.addEventListener("online", () => {
                this._sendEvents().catch(() => {
                    sf.DEBUG_BUILD && WN.logger.warn("could not send cached events")
                })
            });
            let Q = (Z) => {
                if (this.hub && this.hub.getIntegration(CB1)) {
                    if ("navigator" in Qy && "onLine" in Qy.navigator && !Qy.navigator.onLine) return sf.DEBUG_BUILD && WN.logger.log("Event dropped due to being a offline - caching instead"), this._cacheEvent(Z).then((D) => this._enforceMaxEvents()).catch((D) => {
                        sf.DEBUG_BUILD && WN.logger.warn("could not cache event while offline")
                    }), null
                }
                return Z
            };
            if (Q.id = this.name, A(Q), "navigator" in Qy && "onLine" in Qy.navigator && Qy.navigator.onLine) this._sendEvents().catch(() => {
                sf.DEBUG_BUILD && WN.logger.warn("could not send cached events")
            })
        }
        async _cacheEvent(A) {
            return this.offlineEventStore.setItem(WN.uuid4(), WN.normalize(A))
        }
        async _enforceMaxEvents() {
            let A = [];
            return this.offlineEventStore.iterate((B, Q, Z) => {
                A.push({
                    cacheKey: Q,
                    event: B
                })
            }).then(() => this._purgeEvents(A.sort((B, Q) => (Q.event.timestamp || 0) - (B.event.timestamp || 0)).slice(this.maxStoredEvents < A.length ? this.maxStoredEvents : A.length).map((B) => B.cacheKey))).catch((B) => {
                sf.DEBUG_BUILD && WN.logger.warn("could not enforce max events")
            })
        }
        async _purgeEvent(A) {
            return this.offlineEventStore.removeItem(A)
        }
        async _purgeEvents(A) {
            return Promise.all(A.map((B) => this._purgeEvent(B))).then()
        }
        async _sendEvents() {
            return this.offlineEventStore.iterate((A, B, Q) => {
                if (this.hub) this.hub.captureEvent(A), this._purgeEvent(B).catch((Z) => {
                    sf.DEBUG_BUILD && WN.logger.warn("could not purge event from cache")
                });
                else sf.DEBUG_BUILD && WN.logger.warn("no hub found - could not send cached event")
            })
        }
    }
    CB1.__initStatic();
    Hl0.Offline = CB1
});