var YS1 = E((F1B) => {
    Object.defineProperty(F1B, "__esModule", {
        value: !0
    });
    F1B.LeafLoadBalancer = F1B.PickFirstLoadBalancer = F1B.PickFirstLoadBalancingConfig = void 0;
    F1B.shuffled = Z1B;
    F1B.setup = Tw6;
    var eX0 = Fm(),
        ZF = NE(),
        zm = Yx(),
        ee2 = LE(),
        qw6 = G7(),
        Nw6 = b6(),
        A1B = LE(),
        B1B = W1("net"),
        Lw6 = "pick_first";

    function z71(A) {
        qw6.trace(Nw6.LogVerbosity.DEBUG, Lw6, A)
    }
    var E71 = "pick_first",
        Mw6 = 250;
    class ct {
        constructor(A) {
            this.shuffleAddressList = A
        }
        getLoadBalancerName() {
            return E71
        }
        toJsonObject() {
            return {
                [E71]: {
                    shuffleAddressList: this.shuffleAddressList
                }
            }
        }
        getShuffleAddressList() {
            return this.shuffleAddressList
        }
        static createFromJson(A) {
            if ("shuffleAddressList" in A && typeof A.shuffleAddressList !== "boolean") throw new Error("pick_first config field shuffleAddressList must be a boolean if provided");
            return new ct(A.shuffleAddressList === !0)
        }
    }
    F1B.PickFirstLoadBalancingConfig = ct;
    class Q1B {
        constructor(A) {
            this.subchannel = A
        }
        pick(A) {
            return {
                pickResultType: zm.PickResultType.COMPLETE,
                subchannel: this.subchannel,
                status: null,
                onCallStarted: null,
                onCallEnded: null
            }
        }
    }

    function Z1B(A) {
        let B = A.slice();
        for (let Q = B.length - 1; Q > 1; Q--) {
            let Z = Math.floor(Math.random() * (Q + 1)),
                D = B[Q];
            B[Q] = B[Z], B[Z] = D
        }
        return B
    }

    function Rw6(A) {
        if (A.length === 0) return [];
        let B = [],
            Q = [],
            Z = [],
            D = A1B.isTcpSubchannelAddress(A[0]) && B1B.isIPv6(A[0].host);
        for (let I of A)
            if (A1B.isTcpSubchannelAddress(I) && B1B.isIPv6(I.host)) Q.push(I);
            else Z.push(I);
        let G = D ? Q : Z,
            F = D ? Z : Q;
        for (let I = 0; I < Math.max(G.length, F.length); I++) {
            if (I < G.length) B.push(G[I]);
            if (I < F.length) B.push(F[I])
        }
        return B
    }
    var D1B = "grpc-node.internal.pick-first.report_health_status";
    class IS1 {
        constructor(A) {
            this.channelControlHelper = A, this.children = [], this.currentState = ZF.ConnectivityState.IDLE, this.currentSubchannelIndex = 0, this.currentPick = null, this.subchannelStateListener = (B, Q, Z, D, G) => {
                this.onSubchannelStateUpdate(B, Q, Z, G)
            }, this.pickedSubchannelHealthListener = () => this.calculateAndReportNewState(), this.stickyTransientFailureMode = !1, this.reportHealthStatus = !1, this.lastError = null, this.latestAddressList = null, this.latestOptions = {}, this.connectionDelayTimeout = setTimeout(() => {}, 0), clearTimeout(this.connectionDelayTimeout)
        }
        allChildrenHaveReportedTF() {
            return this.children.every((A) => A.hasReportedTransientFailure)
        }
        resetChildrenReportedTF() {
            this.children.every((A) => A.hasReportedTransientFailure = !1)
        }
        calculateAndReportNewState() {
            var A;
            if (this.currentPick)
                if (this.reportHealthStatus && !this.currentPick.isHealthy()) {
                    let B = `Picked subchannel ${this.currentPick.getAddress()} is unhealthy`;
                    this.updateState(ZF.ConnectivityState.TRANSIENT_FAILURE, new zm.UnavailablePicker({
                        details: B
                    }), B)
                } else this.updateState(ZF.ConnectivityState.READY, new Q1B(this.currentPick), null);
            else if (((A = this.latestAddressList) === null || A === void 0 ? void 0 : A.length) === 0) {
                let B = `No connection established. Last error: ${this.lastError}`;
                this.updateState(ZF.ConnectivityState.TRANSIENT_FAILURE, new zm.UnavailablePicker({
                    details: B
                }), B)
            } else if (this.children.length === 0) this.updateState(ZF.ConnectivityState.IDLE, new zm.QueuePicker(this), null);
            else if (this.stickyTransientFailureMode) {
                let B = `No connection established. Last error: ${this.lastError}`;
                this.updateState(ZF.ConnectivityState.TRANSIENT_FAILURE, new zm.UnavailablePicker({
                    details: B
                }), B)
            } else this.updateState(ZF.ConnectivityState.CONNECTING, new zm.QueuePicker(this), null)
        }
        requestReresolution() {
            this.channelControlHelper.requestReresolution()
        }
        maybeEnterStickyTransientFailureMode() {
            if (!this.allChildrenHaveReportedTF()) return;
            if (this.requestReresolution(), this.resetChildrenReportedTF(), this.stickyTransientFailureMode) {
                this.calculateAndReportNewState();
                return
            }
            this.stickyTransientFailureMode = !0;
            for (let {
                    subchannel: A
                }
                of this.children) A.startConnecting();
            this.calculateAndReportNewState()
        }
        removeCurrentPick() {
            if (this.currentPick !== null) this.currentPick.removeConnectivityStateListener(this.subchannelStateListener), this.channelControlHelper.removeChannelzChild(this.currentPick.getChannelzRef()), this.currentPick.removeHealthStateWatcher(this.pickedSubchannelHealthListener), this.currentPick.unref(), this.currentPick = null
        }
        onSubchannelStateUpdate(A, B, Q, Z) {
            var D;
            if ((D = this.currentPick) === null || D === void 0 ? void 0 : D.realSubchannelEquals(A)) {
                if (Q !== ZF.ConnectivityState.READY) this.removeCurrentPick(), this.calculateAndReportNewState();
                return
            }
            for (let [G, F] of this.children.entries())
                if (A.realSubchannelEquals(F.subchannel)) {
                    if (Q === ZF.ConnectivityState.READY) this.pickSubchannel(F.subchannel);
                    if (Q === ZF.ConnectivityState.TRANSIENT_FAILURE) {
                        if (F.hasReportedTransientFailure = !0, Z) this.lastError = Z;
                        if (this.maybeEnterStickyTransientFailureMode(), G === this.currentSubchannelIndex) this.startNextSubchannelConnecting(G + 1)
                    }
                    F.subchannel.startConnecting();
                    return
                }
        }
        startNextSubchannelConnecting(A) {
            clearTimeout(this.connectionDelayTimeout);
            for (let [B, Q] of this.children.entries())
                if (B >= A) {
                    let Z = Q.subchannel.getConnectivityState();
                    if (Z === ZF.ConnectivityState.IDLE || Z === ZF.ConnectivityState.CONNECTING) {
                        this.startConnecting(B);
                        return
                    }
                } this.maybeEnterStickyTransientFailureMode()
        }
        startConnecting(A) {
            var B, Q;
            if (clearTimeout(this.connectionDelayTimeout), this.currentSubchannelIndex = A, this.children[A].subchannel.getConnectivityState() === ZF.ConnectivityState.IDLE) z71("Start connecting to subchannel with address " + this.children[A].subchannel.getAddress()), process.nextTick(() => {
                var Z;
                (Z = this.children[A]) === null || Z === void 0 || Z.subchannel.startConnecting()
            });
            this.connectionDelayTimeout = setTimeout(() => {
                this.startNextSubchannelConnecting(A + 1)
            }, Mw6), (Q = (B = this.connectionDelayTimeout).unref) === null || Q === void 0 || Q.call(B)
        }
        pickSubchannel(A) {
            z71("Pick subchannel with address " + A.getAddress()), this.stickyTransientFailureMode = !1, A.ref(), this.channelControlHelper.addChannelzChild(A.getChannelzRef()), this.removeCurrentPick(), this.resetSubchannelList(), A.addConnectivityStateListener(this.subchannelStateListener), A.addHealthStateWatcher(this.pickedSubchannelHealthListener), this.currentPick = A, clearTimeout(this.connectionDelayTimeout), this.calculateAndReportNewState()
        }
        updateState(A, B, Q) {
            z71(ZF.ConnectivityState[this.currentState] + " -> " + ZF.ConnectivityState[A]), this.currentState = A, this.channelControlHelper.updateState(A, B, Q)
        }
        resetSubchannelList() {
            for (let A of this.children) A.subchannel.removeConnectivityStateListener(this.subchannelStateListener), A.subchannel.unref(), this.channelControlHelper.removeChannelzChild(A.subchannel.getChannelzRef());
            this.currentSubchannelIndex = 0, this.children = []
        }
        connectToAddressList(A, B) {
            z71("connectToAddressList([" + A.map((Z) => ee2.subchannelAddressToString(Z)) + "])");
            let Q = A.map((Z) => ({
                subchannel: this.channelControlHelper.createSubchannel(Z, B),
                hasReportedTransientFailure: !1
            }));
            for (let {
                    subchannel: Z
                }
                of Q)
                if (Z.getConnectivityState() === ZF.ConnectivityState.READY) {
                    this.pickSubchannel(Z);
                    return
                } for (let {
                    subchannel: Z
                }
                of Q) Z.ref(), this.channelControlHelper.addChannelzChild(Z.getChannelzRef());
            this.resetSubchannelList(), this.children = Q;
            for (let {
                    subchannel: Z
                }
                of this.children) Z.addConnectivityStateListener(this.subchannelStateListener);
            for (let Z of this.children)
                if (Z.subchannel.getConnectivityState() === ZF.ConnectivityState.TRANSIENT_FAILURE) Z.hasReportedTransientFailure = !0;
            this.startNextSubchannelConnecting(0), this.calculateAndReportNewState()
        }
        updateAddressList(A, B, Q) {
            if (!(B instanceof ct)) return;
            if (this.reportHealthStatus = Q[D1B], B.getShuffleAddressList()) A = Z1B(A);
            let Z = [].concat(...A.map((G) => G.addresses));
            if (z71("updateAddressList([" + Z.map((G) => ee2.subchannelAddressToString(G)) + "])"), Z.length === 0) this.lastError = "No addresses resolved";
            let D = Rw6(Z);
            this.latestAddressList = D, this.latestOptions = Q, this.connectToAddressList(D, Q)
        }
        exitIdle() {
            if (this.currentState === ZF.ConnectivityState.IDLE && this.latestAddressList) this.connectToAddressList(this.latestAddressList, this.latestOptions)
        }
        resetBackoff() {}
        destroy() {
            this.resetSubchannelList(), this.removeCurrentPick()
        }
        getTypeName() {
            return E71
        }
    }
    F1B.PickFirstLoadBalancer = IS1;
    var Ow6 = new ct(!1);
    class G1B {
        constructor(A, B, Q) {
            this.endpoint = A, this.options = Q, this.latestState = ZF.ConnectivityState.IDLE;
            let Z = eX0.createChildChannelControlHelper(B, {
                updateState: (D, G, F) => {
                    this.latestState = D, this.latestPicker = G, B.updateState(D, G, F)
                }
            });
            this.pickFirstBalancer = new IS1(Z), this.latestPicker = new zm.QueuePicker(this.pickFirstBalancer)
        }
        startConnecting() {
            this.pickFirstBalancer.updateAddressList([this.endpoint], Ow6, Object.assign(Object.assign({}, this.options), {
                [D1B]: !0
            }))
        }
        updateEndpoint(A, B) {
            if (this.options = B, this.endpoint = A, this.latestState !== ZF.ConnectivityState.IDLE) this.startConnecting()
        }
        getConnectivityState() {
            return this.latestState
        }
        getPicker() {
            return this.latestPicker
        }
        getEndpoint() {
            return this.endpoint
        }
        exitIdle() {
            this.pickFirstBalancer.exitIdle()
        }
        destroy() {
            this.pickFirstBalancer.destroy()
        }
    }
    F1B.LeafLoadBalancer = G1B;

    function Tw6() {
        eX0.registerLoadBalancerType(E71, IS1, ct), eX0.registerDefaultLoadBalancerType(E71)
    }
});