var _a2 = E((ya2) => {
    Object.defineProperty(ya2, "__esModule", {
        value: !0
    });
    ya2.ResolvingLoadBalancer = void 0;
    var VV6 = Fm(),
        KV6 = YJ0(),
        mV = NE(),
        CV6 = DM(),
        c31 = Yx(),
        HV6 = d31(),
        WJ0 = b6(),
        zV6 = GJ(),
        EV6 = G7(),
        UV6 = b6(),
        wV6 = uV(),
        $V6 = XP1(),
        qV6 = "resolving_load_balancer";

    function Sa2(A) {
        EV6.trace(UV6.LogVerbosity.DEBUG, qV6, A)
    }
    var NV6 = ["SERVICE_AND_METHOD", "SERVICE", "EMPTY"];

    function LV6(A, B, Q, Z) {
        for (let D of Q.name) switch (Z) {
            case "EMPTY":
                if (!D.service && !D.method) return !0;
                break;
            case "SERVICE":
                if (D.service === A && !D.method) return !0;
                break;
            case "SERVICE_AND_METHOD":
                if (D.service === A && D.method === B) return !0
        }
        return !1
    }

    function MV6(A, B, Q, Z) {
        for (let D of Q)
            if (LV6(A, B, D, Z)) return D;
        return null
    }

    function RV6(A) {
        return {
            invoke(B, Q) {
                var Z, D;
                let G = B.split("/").filter((Y) => Y.length > 0),
                    F = (Z = G[0]) !== null && Z !== void 0 ? Z : "",
                    I = (D = G[1]) !== null && D !== void 0 ? D : "";
                if (A && A.methodConfig)
                    for (let Y of NV6) {
                        let W = MV6(F, I, A.methodConfig, Y);
                        if (W) return {
                            methodConfig: W,
                            pickInformation: {},
                            status: WJ0.Status.OK,
                            dynamicFilterFactories: []
                        }
                    }
                return {
                    methodConfig: {
                        name: []
                    },
                    pickInformation: {},
                    status: WJ0.Status.OK,
                    dynamicFilterFactories: []
                }
            },
            unref() {}
        }
    }
    class ja2 {
        constructor(A, B, Q, Z, D) {
            if (this.target = A, this.channelControlHelper = B, this.channelOptions = Q, this.onSuccessfulResolution = Z, this.onFailedResolution = D, this.latestChildState = mV.ConnectivityState.IDLE, this.latestChildPicker = new c31.QueuePicker(this), this.latestChildErrorMessage = null, this.currentState = mV.ConnectivityState.IDLE, this.previousServiceConfig = null, this.continueResolving = !1, Q["grpc.service_config"]) this.defaultServiceConfig = KV6.validateServiceConfig(JSON.parse(Q["grpc.service_config"]));
            else this.defaultServiceConfig = {
                loadBalancingConfig: [],
                methodConfig: []
            };
            this.updateState(mV.ConnectivityState.IDLE, new c31.QueuePicker(this), null), this.childLoadBalancer = new $V6.ChildLoadBalancerHandler({
                createSubchannel: B.createSubchannel.bind(B),
                requestReresolution: () => {
                    if (this.backoffTimeout.isRunning()) Sa2("requestReresolution delayed by backoff timer until " + this.backoffTimeout.getEndTime().toISOString()), this.continueResolving = !0;
                    else this.updateResolution()
                },
                updateState: (F, I, Y) => {
                    this.latestChildState = F, this.latestChildPicker = I, this.latestChildErrorMessage = Y, this.updateState(F, I, Y)
                },
                addChannelzChild: B.addChannelzChild.bind(B),
                removeChannelzChild: B.removeChannelzChild.bind(B)
            }), this.innerResolver = CV6.createResolver(A, {
                onSuccessfulResolution: (F, I, Y, W, J) => {
                    var X;
                    this.backoffTimeout.stop(), this.backoffTimeout.reset();
                    let V = null;
                    if (I === null)
                        if (Y === null) this.previousServiceConfig = null, V = this.defaultServiceConfig;
                        else if (this.previousServiceConfig === null) this.handleResolutionFailure(Y);
                    else V = this.previousServiceConfig;
                    else V = I, this.previousServiceConfig = I;
                    let K = (X = V === null || V === void 0 ? void 0 : V.loadBalancingConfig) !== null && X !== void 0 ? X : [],
                        C = VV6.selectLbConfigFromList(K, !0);
                    if (C === null) {
                        this.handleResolutionFailure({
                            code: WJ0.Status.UNAVAILABLE,
                            details: "All load balancer options in service config are not compatible",
                            metadata: new zV6.Metadata
                        }), W === null || W === void 0 || W.unref();
                        return
                    }
                    this.childLoadBalancer.updateAddressList(F, C, Object.assign(Object.assign({}, this.channelOptions), J));
                    let H = V !== null && V !== void 0 ? V : this.defaultServiceConfig;
                    this.onSuccessfulResolution(H, W !== null && W !== void 0 ? W : RV6(H))
                },
                onError: (F) => {
                    this.handleResolutionFailure(F)
                }
            }, Q);
            let G = {
                initialDelay: Q["grpc.initial_reconnect_backoff_ms"],
                maxDelay: Q["grpc.max_reconnect_backoff_ms"]
            };
            this.backoffTimeout = new HV6.BackoffTimeout(() => {
                if (this.continueResolving) this.updateResolution(), this.continueResolving = !1;
                else this.updateState(this.latestChildState, this.latestChildPicker, this.latestChildErrorMessage)
            }, G), this.backoffTimeout.unref()
        }
        updateResolution() {
            if (this.innerResolver.updateResolution(), this.currentState === mV.ConnectivityState.IDLE) this.updateState(mV.ConnectivityState.CONNECTING, this.latestChildPicker, this.latestChildErrorMessage);
            this.backoffTimeout.runOnce()
        }
        updateState(A, B, Q) {
            if (Sa2(wV6.uriToString(this.target) + " " + mV.ConnectivityState[this.currentState] + " -> " + mV.ConnectivityState[A]), A === mV.ConnectivityState.IDLE) B = new c31.QueuePicker(this, B);
            this.currentState = A, this.channelControlHelper.updateState(A, B, Q)
        }
        handleResolutionFailure(A) {
            if (this.latestChildState === mV.ConnectivityState.IDLE) this.updateState(mV.ConnectivityState.TRANSIENT_FAILURE, new c31.UnavailablePicker(A), A.details), this.onFailedResolution(A)
        }
        exitIdle() {
            if (this.currentState === mV.ConnectivityState.IDLE || this.currentState === mV.ConnectivityState.TRANSIENT_FAILURE)
                if (this.backoffTimeout.isRunning()) this.continueResolving = !0;
                else this.updateResolution();
            this.childLoadBalancer.exitIdle()
        }
        updateAddressList(A, B) {
            throw new Error("updateAddressList not supported on ResolvingLoadBalancer")
        }
        resetBackoff() {
            this.backoffTimeout.reset(), this.childLoadBalancer.resetBackoff()
        }
        destroy() {
            this.childLoadBalancer.destroy(), this.innerResolver.destroy(), this.backoffTimeout.reset(), this.backoffTimeout.stop(), this.latestChildState = mV.ConnectivityState.IDLE, this.latestChildPicker = new c31.QueuePicker(this), this.currentState = mV.ConnectivityState.IDLE, this.previousServiceConfig = null, this.continueResolving = !1
        }
        getTypeName() {
            return "resolving_load_balancer"
        }
    }
    ya2.ResolvingLoadBalancer = ja2
});