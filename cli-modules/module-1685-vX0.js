var vX0 = E((Xe2) => {
    Object.defineProperty(Xe2, "__esModule", {
        value: !0
    });
    Xe2.InternalChannel = Xe2.SUBCHANNEL_ARGS_EXCLUDE_KEY_PREFIX = void 0;
    var KU6 = u31(),
        CU6 = _a2(),
        HU6 = $t2(),
        xX0 = Yx(),
        zU6 = GJ(),
        Ex = b6(),
        EU6 = OX0(),
        UU6 = ft2(),
        Fe2 = DM(),
        BS1 = G7(),
        wU6 = UX0(),
        QS1 = uV(),
        PE = NE(),
        H71 = Vm(),
        $U6 = pt2(),
        qU6 = K71(),
        NU6 = rt2(),
        kX0 = qX0(),
        LU6 = rP1(),
        _X0 = Qe2(),
        MU6 = AS1(),
        RU6 = 2147483647,
        OU6 = 1000,
        TU6 = 1800000,
        ZS1 = new Map,
        PU6 = 16777216,
        SU6 = 1048576;
    class Ie2 extends MU6.BaseSubchannelWrapper {
        constructor(A, B) {
            super(A);
            this.channel = B, this.refCount = 0, this.subchannelStateListener = (Q, Z, D, G) => {
                B.throttleKeepalive(G)
            }
        }
        ref() {
            if (this.refCount === 0) this.child.addConnectivityStateListener(this.subchannelStateListener), this.channel.addWrappedSubchannel(this);
            this.child.ref(), this.refCount += 1
        }
        unref() {
            if (this.child.unref(), this.refCount -= 1, this.refCount <= 0) this.child.removeConnectivityStateListener(this.subchannelStateListener), this.channel.removeWrappedSubchannel(this)
        }
    }
    class Ye2 {
        pick(A) {
            return {
                pickResultType: xX0.PickResultType.DROP,
                status: {
                    code: Ex.Status.UNAVAILABLE,
                    details: "Channel closed before call started",
                    metadata: new zU6.Metadata
                },
                subchannel: null,
                onCallStarted: null,
                onCallEnded: null
            }
        }
    }
    Xe2.SUBCHANNEL_ARGS_EXCLUDE_KEY_PREFIX = "grpc.internal.no_subchannel";
    class We2 {
        constructor(A) {
            this.target = A, this.trace = new H71.ChannelzTrace, this.callTracker = new H71.ChannelzCallTracker, this.childrenTracker = new H71.ChannelzChildrenTracker, this.state = PE.ConnectivityState.IDLE
        }
        getChannelzInfoCallback() {
            return () => {
                return {
                    target: this.target,
                    state: this.state,
                    trace: this.trace,
                    callTracker: this.callTracker,
                    children: this.childrenTracker.getChildLists()
                }
            }
        }
    }
    class Je2 {
        constructor(A, B, Q) {
            var Z, D, G, F, I, Y;
            if (this.credentials = B, this.options = Q, this.connectivityState = PE.ConnectivityState.IDLE, this.currentPicker = new xX0.UnavailablePicker, this.configSelectionQueue = [], this.pickQueue = [], this.connectivityStateWatchers = [], this.callRefTimer = null, this.configSelector = null, this.currentResolutionError = null, this.wrappedSubchannels = new Set, this.callCount = 0, this.idleTimer = null, this.channelzEnabled = !0, this.randomChannelId = Math.floor(Math.random() * Number.MAX_SAFE_INTEGER), typeof A !== "string") throw new TypeError("Channel target must be a string");
            if (!(B instanceof KU6.ChannelCredentials)) throw new TypeError("Channel credentials must be a ChannelCredentials object");
            if (Q) {
                if (typeof Q !== "object") throw new TypeError("Channel options must be an object")
            }
            this.channelzInfoTracker = new We2(A);
            let W = QS1.parseUri(A);
            if (W === null) throw new Error(`Could not parse target name "${A}"`);
            let J = Fe2.mapUriDefaultScheme(W);
            if (J === null) throw new Error(`Could not find a default scheme for target name "${A}"`);
            if (this.options["grpc.enable_channelz"] === 0) this.channelzEnabled = !1;
            if (this.channelzRef = H71.registerChannelzChannel(A, this.channelzInfoTracker.getChannelzInfoCallback(), this.channelzEnabled), this.channelzEnabled) this.channelzInfoTracker.trace.addTrace("CT_INFO", "Channel created");
            if (this.options["grpc.default_authority"]) this.defaultAuthority = this.options["grpc.default_authority"];
            else this.defaultAuthority = Fe2.getDefaultAuthority(J);
            let X = wU6.mapProxyName(J, Q);
            this.target = X.target, this.options = Object.assign({}, this.options, X.extraOptions), this.subchannelPool = HU6.getSubchannelPool(((Z = Q["grpc.use_local_subchannel_pool"]) !== null && Z !== void 0 ? Z : 0) === 0), this.retryBufferTracker = new _X0.MessageBufferTracker((D = Q["grpc.retry_buffer_size"]) !== null && D !== void 0 ? D : PU6, (G = Q["grpc.per_rpc_retry_buffer_size"]) !== null && G !== void 0 ? G : SU6), this.keepaliveTime = (F = Q["grpc.keepalive_time_ms"]) !== null && F !== void 0 ? F : -1, this.idleTimeoutMs = Math.max((I = Q["grpc.client_idle_timeout_ms"]) !== null && I !== void 0 ? I : TU6, OU6);
            let V = {
                createSubchannel: (C, H) => {
                    let z = {};
                    for (let [N, R] of Object.entries(H))
                        if (!N.startsWith(Xe2.SUBCHANNEL_ARGS_EXCLUDE_KEY_PREFIX)) z[N] = R;
                    let $ = this.subchannelPool.getOrCreateSubchannel(this.target, C, z, this.credentials);
                    if ($.throttleKeepalive(this.keepaliveTime), this.channelzEnabled) this.channelzInfoTracker.trace.addTrace("CT_INFO", "Created subchannel or used existing subchannel", $.getChannelzRef());
                    return new Ie2($, this)
                },
                updateState: (C, H) => {
                    this.currentPicker = H;
                    let z = this.pickQueue.slice();
                    if (this.pickQueue = [], z.length > 0) this.callRefTimerUnref();
                    for (let $ of z) $.doPick();
                    this.updateState(C)
                },
                requestReresolution: () => {
                    throw new Error("Resolving load balancer should never call requestReresolution")
                },
                addChannelzChild: (C) => {
                    if (this.channelzEnabled) this.channelzInfoTracker.childrenTracker.refChild(C)
                },
                removeChannelzChild: (C) => {
                    if (this.channelzEnabled) this.channelzInfoTracker.childrenTracker.unrefChild(C)
                }
            };
            this.resolvingLoadBalancer = new CU6.ResolvingLoadBalancer(this.target, V, Q, (C, H) => {
                var z;
                if (C.retryThrottling) ZS1.set(this.getTarget(), new _X0.RetryThrottler(C.retryThrottling.maxTokens, C.retryThrottling.tokenRatio, ZS1.get(this.getTarget())));
                else ZS1.delete(this.getTarget());
                if (this.channelzEnabled) this.channelzInfoTracker.trace.addTrace("CT_INFO", "Address resolution succeeded");
                (z = this.configSelector) === null || z === void 0 || z.unref(), this.configSelector = H, this.currentResolutionError = null, process.nextTick(() => {
                    let $ = this.configSelectionQueue;
                    if (this.configSelectionQueue = [], $.length > 0) this.callRefTimerUnref();
                    for (let L of $) L.getConfig()
                })
            }, (C) => {
                if (this.channelzEnabled) this.channelzInfoTracker.trace.addTrace("CT_WARNING", "Address resolution failed with code " + C.code + ' and details "' + C.details + '"');
                if (this.configSelectionQueue.length > 0) this.trace("Name resolution failed with calls queued for config selection");
                if (this.configSelector === null) this.currentResolutionError = Object.assign(Object.assign({}, LU6.restrictControlPlaneStatusCode(C.code, C.details)), {
                    metadata: C.metadata
                });
                let H = this.configSelectionQueue;
                if (this.configSelectionQueue = [], H.length > 0) this.callRefTimerUnref();
                for (let z of H) z.reportResolverError(C)
            }), this.filterStackFactory = new EU6.FilterStackFactory([new UU6.CompressionFilterFactory(this, this.options)]), this.trace("Channel constructed with options " + JSON.stringify(Q, void 0, 2));
            let K = new Error;
            if (BS1.isTracerEnabled("channel_stacktrace")) BS1.trace(Ex.LogVerbosity.DEBUG, "channel_stacktrace", "(" + this.channelzRef.id + `) Channel constructed 
` + ((Y = K.stack) === null || Y === void 0 ? void 0 : Y.substring(K.stack.indexOf(`
`) + 1)));
            this.lastActivityTimestamp = new Date
        }
        trace(A, B) {
            BS1.trace(B !== null && B !== void 0 ? B : Ex.LogVerbosity.DEBUG, "channel", "(" + this.channelzRef.id + ") " + QS1.uriToString(this.target) + " " + A)
        }
        callRefTimerRef() {
            var A, B, Q, Z;
            if (!this.callRefTimer) this.callRefTimer = setInterval(() => {}, RU6);
            if (!((B = (A = this.callRefTimer).hasRef) === null || B === void 0 ? void 0 : B.call(A))) this.trace("callRefTimer.ref | configSelectionQueue.length=" + this.configSelectionQueue.length + " pickQueue.length=" + this.pickQueue.length), (Z = (Q = this.callRefTimer).ref) === null || Z === void 0 || Z.call(Q)
        }
        callRefTimerUnref() {
            var A, B, Q;
            if (!((A = this.callRefTimer) === null || A === void 0 ? void 0 : A.hasRef) || this.callRefTimer.hasRef()) this.trace("callRefTimer.unref | configSelectionQueue.length=" + this.configSelectionQueue.length + " pickQueue.length=" + this.pickQueue.length), (Q = (B = this.callRefTimer) === null || B === void 0 ? void 0 : B.unref) === null || Q === void 0 || Q.call(B)
        }
        removeConnectivityStateWatcher(A) {
            let B = this.connectivityStateWatchers.findIndex((Q) => Q === A);
            if (B >= 0) this.connectivityStateWatchers.splice(B, 1)
        }
        updateState(A) {
            if (BS1.trace(Ex.LogVerbosity.DEBUG, "connectivity_state", "(" + this.channelzRef.id + ") " + QS1.uriToString(this.target) + " " + PE.ConnectivityState[this.connectivityState] + " -> " + PE.ConnectivityState[A]), this.channelzEnabled) this.channelzInfoTracker.trace.addTrace("CT_INFO", "Connectivity state change to " + PE.ConnectivityState[A]);
            this.connectivityState = A, this.channelzInfoTracker.state = A;
            let B = this.connectivityStateWatchers.slice();
            for (let Q of B)
                if (A !== Q.currentState) {
                    if (Q.timer) clearTimeout(Q.timer);
                    this.removeConnectivityStateWatcher(Q), Q.callback()
                } if (A !== PE.ConnectivityState.TRANSIENT_FAILURE) this.currentResolutionError = null
        }
        throttleKeepalive(A) {
            if (A > this.keepaliveTime) {
                this.keepaliveTime = A;
                for (let B of this.wrappedSubchannels) B.throttleKeepalive(A)
            }
        }
        addWrappedSubchannel(A) {
            this.wrappedSubchannels.add(A)
        }
        removeWrappedSubchannel(A) {
            this.wrappedSubchannels.delete(A)
        }
        doPick(A, B) {
            return this.currentPicker.pick({
                metadata: A,
                extraPickInfo: B
            })
        }
        queueCallForPick(A) {
            this.pickQueue.push(A), this.callRefTimerRef()
        }
        getConfig(A, B) {
            if (this.connectivityState !== PE.ConnectivityState.SHUTDOWN) this.resolvingLoadBalancer.exitIdle();
            if (this.configSelector) return {
                type: "SUCCESS",
                config: this.configSelector.invoke(A, B, this.randomChannelId)
            };
            else if (this.currentResolutionError) return {
                type: "ERROR",
                error: this.currentResolutionError
            };
            else return {
                type: "NONE"
            }
        }
        queueCallForConfig(A) {
            this.configSelectionQueue.push(A), this.callRefTimerRef()
        }
        enterIdle() {
            if (this.resolvingLoadBalancer.destroy(), this.updateState(PE.ConnectivityState.IDLE), this.currentPicker = new xX0.QueuePicker(this.resolvingLoadBalancer), this.idleTimer) clearTimeout(this.idleTimer), this.idleTimer = null;
            if (this.callRefTimer) clearInterval(this.callRefTimer), this.callRefTimer = null
        }
        startIdleTimeout(A) {
            var B, Q;
            this.idleTimer = setTimeout(() => {
                if (this.callCount > 0) {
                    this.startIdleTimeout(this.idleTimeoutMs);
                    return
                }
                let D = new Date().valueOf() - this.lastActivityTimestamp.valueOf();
                if (D >= this.idleTimeoutMs) this.trace("Idle timer triggered after " + this.idleTimeoutMs + "ms of inactivity"), this.enterIdle();
                else this.startIdleTimeout(this.idleTimeoutMs - D)
            }, A), (Q = (B = this.idleTimer).unref) === null || Q === void 0 || Q.call(B)
        }
        maybeStartIdleTimer() {
            if (this.connectivityState !== PE.ConnectivityState.SHUTDOWN && !this.idleTimer) this.startIdleTimeout(this.idleTimeoutMs)
        }
        onCallStart() {
            if (this.channelzEnabled) this.channelzInfoTracker.callTracker.addCallStarted();
            this.callCount += 1
        }
        onCallEnd(A) {
            if (this.channelzEnabled)
                if (A.code === Ex.Status.OK) this.channelzInfoTracker.callTracker.addCallSucceeded();
                else this.channelzInfoTracker.callTracker.addCallFailed();
            this.callCount -= 1, this.lastActivityTimestamp = new Date, this.maybeStartIdleTimer()
        }
        createLoadBalancingCall(A, B, Q, Z, D) {
            let G = kX0.getNextCallNumber();
            return this.trace("createLoadBalancingCall [" + G + '] method="' + B + '"'), new $U6.LoadBalancingCall(this, A, B, Q, Z, D, G)
        }
        createRetryingCall(A, B, Q, Z, D) {
            let G = kX0.getNextCallNumber();
            return this.trace("createRetryingCall [" + G + '] method="' + B + '"'), new _X0.RetryingCall(this, A, B, Q, Z, D, G, this.retryBufferTracker, ZS1.get(this.getTarget()))
        }
        createResolvingCall(A, B, Q, Z, D) {
            let G = kX0.getNextCallNumber();
            this.trace("createResolvingCall [" + G + '] method="' + A + '", deadline=' + qU6.deadlineToString(B));
            let F = {
                    deadline: B,
                    flags: D !== null && D !== void 0 ? D : Ex.Propagate.DEFAULTS,
                    host: Q !== null && Q !== void 0 ? Q : this.defaultAuthority,
                    parentCall: Z
                },
                I = new NU6.ResolvingCall(this, A, F, this.filterStackFactory.clone(), G);
            return this.onCallStart(), I.addStatusWatcher((Y) => {
                this.onCallEnd(Y)
            }), I
        }
        close() {
            var A;
            this.resolvingLoadBalancer.destroy(), this.updateState(PE.ConnectivityState.SHUTDOWN), this.currentPicker = new Ye2;
            for (let B of this.configSelectionQueue) B.cancelWithStatus(Ex.Status.UNAVAILABLE, "Channel closed before call started");
            this.configSelectionQueue = [];
            for (let B of this.pickQueue) B.cancelWithStatus(Ex.Status.UNAVAILABLE, "Channel closed before call started");
            if (this.pickQueue = [], this.callRefTimer) clearInterval(this.callRefTimer);
            if (this.idleTimer) clearTimeout(this.idleTimer);
            if (this.channelzEnabled) H71.unregisterChannelzRef(this.channelzRef);
            this.subchannelPool.unrefUnusedSubchannels(), (A = this.configSelector) === null || A === void 0 || A.unref(), this.configSelector = null
        }
        getTarget() {
            return QS1.uriToString(this.target)
        }
        getConnectivityState(A) {
            let B = this.connectivityState;
            if (A) this.resolvingLoadBalancer.exitIdle(), this.lastActivityTimestamp = new Date, this.maybeStartIdleTimer();
            return B
        }
        watchConnectivityState(A, B, Q) {
            if (this.connectivityState === PE.ConnectivityState.SHUTDOWN) throw new Error("Channel has been shut down");
            let Z = null;
            if (B !== 1 / 0) {
                let G = B instanceof Date ? B : new Date(B),
                    F = new Date;
                if (B === -1 / 0 || G <= F) {
                    process.nextTick(Q, new Error("Deadline passed without connectivity state change"));
                    return
                }
                Z = setTimeout(() => {
                    this.removeConnectivityStateWatcher(D), Q(new Error("Deadline passed without connectivity state change"))
                }, G.getTime() - F.getTime())
            }
            let D = {
                currentState: A,
                callback: Q,
                timer: Z
            };
            this.connectivityStateWatchers.push(D)
        }
        getChannelzRef() {
            return this.channelzRef
        }
        createCall(A, B, Q, Z, D) {
            if (typeof A !== "string") throw new TypeError("Channel#createCall: method must be a string");
            if (!(typeof B === "number" || B instanceof Date)) throw new TypeError("Channel#createCall: deadline must be a number or Date");
            if (this.connectivityState === PE.ConnectivityState.SHUTDOWN) throw new Error("Channel has been shut down");
            return this.createResolvingCall(A, B, Q, Z, D)
        }
        getOptions() {
            return this.options
        }
    }
    Xe2.InternalChannel = Je2
});