var k1B = E((j1B) => {
    Object.defineProperty(j1B, "__esModule", {
        value: !0
    });
    j1B.RoundRobinLoadBalancer = void 0;
    j1B.setup = F$6;
    var P1B = Fm(),
        QX = NE(),
        IV0 = Yx(),
        Q$6 = G7(),
        Z$6 = b6(),
        O1B = LE(),
        D$6 = YS1(),
        G$6 = "round_robin";

    function T1B(A) {
        Q$6.trace(Z$6.LogVerbosity.DEBUG, G$6, A)
    }
    var VS1 = "round_robin";
    class YV0 {
        getLoadBalancerName() {
            return VS1
        }
        constructor() {}
        toJsonObject() {
            return {
                [VS1]: {}
            }
        }
        static createFromJson(A) {
            return new YV0
        }
    }
    class S1B {
        constructor(A, B = 0) {
            this.children = A, this.nextIndex = B
        }
        pick(A) {
            let B = this.children[this.nextIndex].picker;
            return this.nextIndex = (this.nextIndex + 1) % this.children.length, B.pick(A)
        }
        peekNextEndpoint() {
            return this.children[this.nextIndex].endpoint
        }
    }
    class WV0 {
        constructor(A) {
            this.channelControlHelper = A, this.children = [], this.currentState = QX.ConnectivityState.IDLE, this.currentReadyPicker = null, this.updatesPaused = !1, this.lastError = null, this.childChannelControlHelper = P1B.createChildChannelControlHelper(A, {
                updateState: (B, Q, Z) => {
                    if (this.currentState === QX.ConnectivityState.READY && B !== QX.ConnectivityState.READY) this.channelControlHelper.requestReresolution();
                    if (Z) this.lastError = Z;
                    this.calculateAndUpdateState()
                }
            })
        }
        countChildrenWithState(A) {
            return this.children.filter((B) => B.getConnectivityState() === A).length
        }
        calculateAndUpdateState() {
            if (this.updatesPaused) return;
            if (this.countChildrenWithState(QX.ConnectivityState.READY) > 0) {
                let A = this.children.filter((Q) => Q.getConnectivityState() === QX.ConnectivityState.READY),
                    B = 0;
                if (this.currentReadyPicker !== null) {
                    let Q = this.currentReadyPicker.peekNextEndpoint();
                    if (B = A.findIndex((Z) => O1B.endpointEqual(Z.getEndpoint(), Q)), B < 0) B = 0
                }
                this.updateState(QX.ConnectivityState.READY, new S1B(A.map((Q) => ({
                    endpoint: Q.getEndpoint(),
                    picker: Q.getPicker()
                })), B), null)
            } else if (this.countChildrenWithState(QX.ConnectivityState.CONNECTING) > 0) this.updateState(QX.ConnectivityState.CONNECTING, new IV0.QueuePicker(this), null);
            else if (this.countChildrenWithState(QX.ConnectivityState.TRANSIENT_FAILURE) > 0) {
                let A = `round_robin: No connection established. Last error: ${this.lastError}`;
                this.updateState(QX.ConnectivityState.TRANSIENT_FAILURE, new IV0.UnavailablePicker({
                    details: A
                }), A)
            } else this.updateState(QX.ConnectivityState.IDLE, new IV0.QueuePicker(this), null);
            for (let A of this.children)
                if (A.getConnectivityState() === QX.ConnectivityState.IDLE) A.exitIdle()
        }
        updateState(A, B, Q) {
            if (T1B(QX.ConnectivityState[this.currentState] + " -> " + QX.ConnectivityState[A]), A === QX.ConnectivityState.READY) this.currentReadyPicker = B;
            else this.currentReadyPicker = null;
            this.currentState = A, this.channelControlHelper.updateState(A, B, Q)
        }
        resetSubchannelList() {
            for (let A of this.children) A.destroy()
        }
        updateAddressList(A, B, Q) {
            this.resetSubchannelList(), T1B("Connect to endpoint list " + A.map(O1B.endpointToString)), this.updatesPaused = !0, this.children = A.map((Z) => new D$6.LeafLoadBalancer(Z, this.childChannelControlHelper, Q));
            for (let Z of this.children) Z.startConnecting();
            this.updatesPaused = !1, this.calculateAndUpdateState()
        }
        exitIdle() {}
        resetBackoff() {}
        destroy() {
            this.resetSubchannelList()
        }
        getTypeName() {
            return VS1
        }
    }
    j1B.RoundRobinLoadBalancer = WV0;

    function F$6() {
        P1B.registerLoadBalancerType(VS1, WV0, YV0)
    }
});