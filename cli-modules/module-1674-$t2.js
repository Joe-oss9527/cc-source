var $t2 = E((Ut2) => {
    Object.defineProperty(Ut2, "__esModule", {
        value: !0
    });
    Ut2.SubchannelPool = void 0;
    Ut2.getSubchannelPool = jE6;
    var LE6 = ba2(),
        ME6 = po2(),
        RE6 = LE(),
        OE6 = uV(),
        TE6 = Et2(),
        PE6 = 1e4;
    class aP1 {
        constructor() {
            this.pool = Object.create(null), this.cleanupTimer = null
        }
        unrefUnusedSubchannels() {
            let A = !0;
            for (let B in this.pool) {
                let Z = this.pool[B].filter((D) => !D.subchannel.unrefIfOneRef());
                if (Z.length > 0) A = !1;
                this.pool[B] = Z
            }
            if (A && this.cleanupTimer !== null) clearInterval(this.cleanupTimer), this.cleanupTimer = null
        }
        ensureCleanupTask() {
            var A, B;
            if (this.cleanupTimer === null) this.cleanupTimer = setInterval(() => {
                this.unrefUnusedSubchannels()
            }, PE6), (B = (A = this.cleanupTimer).unref) === null || B === void 0 || B.call(A)
        }
        getOrCreateSubchannel(A, B, Q, Z) {
            this.ensureCleanupTask();
            let D = OE6.uriToString(A);
            if (D in this.pool) {
                let F = this.pool[D];
                for (let I of F)
                    if (RE6.subchannelAddressEqual(B, I.subchannelAddress) && LE6.channelOptionsEqual(Q, I.channelArguments) && Z._equals(I.channelCredentials)) return I.subchannel
            }
            let G = new ME6.Subchannel(A, B, Q, Z, new TE6.Http2SubchannelConnector(A));
            if (!(D in this.pool)) this.pool[D] = [];
            return this.pool[D].push({
                subchannelAddress: B,
                channelArguments: Q,
                channelCredentials: Z,
                subchannel: G
            }), G.ref(), G
        }
    }
    Ut2.SubchannelPool = aP1;
    var SE6 = new aP1;

    function jE6(A) {
        if (A) return SE6;
        else return new aP1
    }
});